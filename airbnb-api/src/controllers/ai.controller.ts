import type { NextFunction, Response } from "express";
import { HumanMessage, SystemMessage, AIMessage } from "@langchain/core/messages";
import prisma from "../config/prisma.js";
import { model, filterModel } from "../config/ai.js";
import { getCache, setCache, deleteCache } from "../config/cache.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";

// ─── Chat session history (in-memory, keyed by sessionId) ────────────────────
type ChatRole = "human" | "ai";
type ChatEntry = { role: ChatRole; content: string };
const chatSessions = new Map<string, ChatEntry[]>();

// ─── Helpers ─────────────────────────────────────────────────────────────────

function parsePositiveInt(value: unknown): number | null {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const n = typeof value === "number" ? value : Number.parseInt(value, 10);
  if (!Number.isInteger(n) || n <= 0) return null;
  return n;
}

/**
 * Try to extract a JSON object or array from an AI response string.
 * Handles plain JSON, markdown code blocks, and JSON embedded in prose.
 */
function safeParseJson(text: string): unknown {
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    // Try markdown code block
    const blockMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (blockMatch?.[1]) {
      try {
        return JSON.parse(blockMatch[1].trim());
      } catch { /* fall through */ }
    }
    // Try bare JSON object/array embedded in prose
    const bareMatch = trimmed.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
    if (bareMatch?.[1]) {
      try {
        return JSON.parse(bareMatch[1].trim());
      } catch { /* fall through */ }
    }
    return null;
  }
}

/**
 * Maps Groq API errors to appropriate HTTP responses.
 * Re-throws for unknown errors so the global handler catches them.
 */
function handleAiError(error: unknown, res: Response): Response {
  const err = error as { status?: number; statusCode?: number; message?: string };
  const status = err.status ?? err.statusCode;
  if (status === 429) {
    return res.status(429).json({ message: "AI service is busy, please try again in a moment" });
  }
  if (status === 401) {
    return res.status(500).json({ message: "AI service configuration error" });
  }
  throw error;
}

type ListingType = "APARTMENT" | "HOUSE" | "VILLA" | "CABIN";
const VALID_TYPES: ListingType[] = ["APARTMENT", "HOUSE", "VILLA", "CABIN"];

function toValidType(value: string | null | undefined): ListingType | null {
  if (!value) return null;
  const upper = value.toUpperCase() as ListingType;
  return VALID_TYPES.includes(upper) ? upper : null;
}

// ─── Part 1: Smart Listing Search with Pagination ────────────────────────────

export async function aiSearch(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { query } = req.body as { query?: unknown };
    if (!query || typeof query !== "string") {
      return res.status(400).json({ message: "query is required" });
    }

    const page = parsePositiveInt(req.query.page) ?? 1;
    const limit = parsePositiveInt(req.query.limit) ?? 10;
    const skip = (page - 1) * limit;

    let aiResponse;
    try {
      aiResponse = await filterModel.invoke([
        new SystemMessage(
          `You are a search filter extractor for an Airbnb-like platform.
Extract search filters from the user query and return ONLY a valid JSON object with no explanation.
Use this exact structure:
{
  "location": "city name or null",
  "type": "APARTMENT | HOUSE | VILLA | CABIN or null",
  "maxPrice": number or null,
  "guests": number or null
}
Rules:
- type must be exactly one of: APARTMENT, HOUSE, VILLA, CABIN (uppercase), or null
- maxPrice is the upper price limit as a number with no symbols
- guests is the number of people as an integer
- Use null when you cannot confidently determine a value
- Return ONLY the JSON object — no markdown, no explanation, no extra text`
        ),
        new HumanMessage(query),
      ]);
    } catch (error) {
      return handleAiError(error, res);
    }

    type ExtractedFilters = {
      location: string | null;
      type: string | null;
      maxPrice: number | null;
      guests: number | null;
    };

    const parsed = safeParseJson(aiResponse.content as string) as ExtractedFilters | null;
    if (!parsed) {
      return res.status(500).json({ message: "Failed to parse AI response" });
    }

    const filters = {
      location: parsed.location ?? null,
      type: toValidType(parsed.type),
      maxPrice: typeof parsed.maxPrice === "number" ? parsed.maxPrice : null,
      guests: typeof parsed.guests === "number" ? Math.round(parsed.guests) : null,
    };

    // Reject queries where nothing could be extracted
    if (!filters.location && !filters.type && filters.maxPrice === null && filters.guests === null) {
      return res.status(400).json({
        message: "Could not extract any filters from your query, please be more specific",
      });
    }

    const where = {
      ...(filters.location
        ? { location: { contains: filters.location, mode: "insensitive" as const } }
        : {}),
      ...(filters.type ? { type: filters.type } : {}),
      ...(filters.guests !== null ? { guests: { gte: filters.guests } } : {}),
      ...(filters.maxPrice !== null ? { pricePerNight: { lte: filters.maxPrice } } : {}),
    };

    const [total, data] = await Promise.all([
      prisma.listing.count({ where }),
      prisma.listing.findMany({
        where,
        include: { host: { select: { name: true, email: true } } },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
    ]);

    return res.json({
      filters,
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return next(error);
  }
}

// ─── Part 2: Listing Description Generator with Tone Control ─────────────────

export async function generateDescription(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;
    if (!id) return res.status(404).json({ message: "Listing not found" });
    if (!req.userId) return res.status(401).json({ message: "Missing or invalid token" });

    const listing = await prisma.listing.findUnique({ where: { id } });
    if (!listing) return res.status(404).json({ message: "Listing not found" });

    if (listing.hostId !== req.userId && req.role !== "ADMIN") {
      return res.status(403).json({ message: "You can only generate descriptions for your own listings" });
    }

    const { tone = "professional" } = req.body as { tone?: string };
    if (!["professional", "casual", "luxury"].includes(tone)) {
      return res.status(400).json({ message: "tone must be one of: professional, casual, luxury" });
    }

    const toneGuide = {
      professional: "formal, clear, and business-like. Focus on practicality, location advantages, and suitability for business travelers or discerning guests.",
      casual: "friendly, relaxed, and conversational. Make it feel warm and personal, like a friend recommending their favourite place to stay.",
      luxury: "elegant, premium, and aspirational. Use sophisticated language that conveys exclusivity, comfort, and an exceptional experience.",
    } as const;

    const prompt = `Write a compelling Airbnb listing description for this property.

Property details:
- Title: ${listing.title}
- Location: ${listing.location}
- Type: ${listing.type}
- Price per night: $${listing.pricePerNight}
- Max guests: ${listing.guests}
- Amenities: ${listing.amenities.join(", ")}

Tone: ${toneGuide[tone as keyof typeof toneGuide]}

Write 2-3 paragraphs (150–250 words total). Return ONLY the description text — no title, no labels, no markdown formatting.`;

    let aiResponse;
    try {
      aiResponse = await model.invoke([new HumanMessage(prompt)]);
    } catch (error) {
      return handleAiError(error, res);
    }

    const description = (aiResponse.content as string).trim();

    const updated = await prisma.listing.update({
      where: { id },
      data: { description },
    });

    return res.json({ description, listing: updated });
  } catch (error) {
    return next(error);
  }
}

// ─── Part 3: Guest Support Chatbot with Listing Context ──────────────────────

export async function chat(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { sessionId, listingId, message } = req.body as {
      sessionId?: unknown;
      listingId?: unknown;
      message?: unknown;
    };

    if (!sessionId || typeof sessionId !== "string") {
      return res.status(400).json({ message: "sessionId is required" });
    }
    if (!message || typeof message !== "string") {
      return res.status(400).json({ message: "message is required" });
    }

    // Build system prompt — inject listing context when provided
    let systemPrompt =
      "You are a helpful guest support assistant for an Airbnb-like platform. Answer questions about properties, bookings, and general travel assistance.";

    if (listingId && typeof listingId === "string") {
      const listing = await prisma.listing.findUnique({ where: { id: listingId } });
      if (listing) {
        systemPrompt = `You are a helpful guest support assistant for an Airbnb-like platform.
You are currently helping a guest with questions about this specific listing:

Title: ${listing.title}
Location: ${listing.location}
Price per night: $${listing.pricePerNight}
Max guests: ${listing.guests}
Type: ${listing.type}
Amenities: ${listing.amenities.join(", ")}
Description: ${listing.description}

Answer questions about this listing accurately based on the details above.
If asked something not covered by the listing details, say you don't have that information.`;
      }
    }

    // Retrieve or create session history
    let history = chatSessions.get(sessionId) ?? [];

    // Trim to last 10 exchanges (20 messages) before appending the new one
    if (history.length >= 20) {
      history = history.slice(history.length - 20);
    }

    history.push({ role: "human", content: message });

    const messages = [
      new SystemMessage(systemPrompt),
      ...history.map((h) =>
        h.role === "human" ? new HumanMessage(h.content) : new AIMessage(h.content)
      ),
    ];

    let aiResponse;
    try {
      aiResponse = await model.invoke(messages);
    } catch (error) {
      return handleAiError(error, res);
    }

    const responseText = (aiResponse.content as string).trim();

    history.push({ role: "ai", content: responseText });
    chatSessions.set(sessionId, history);

    return res.json({
      response: responseText,
      sessionId,
      messageCount: history.length,
    });
  } catch (error) {
    return next(error);
  }
}

// ─── Part 4: AI Booking Recommendation ───────────────────────────────────────

export async function recommend(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.userId) return res.status(401).json({ message: "Missing or invalid token" });

    const bookings = await prisma.booking.findMany({
      where: { userId: req.userId },
      include: {
        listing: {
          select: { id: true, title: true, location: true, type: true, pricePerNight: true, guests: true },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 5,
    });

    if (bookings.length === 0) {
      return res.status(400).json({
        message: "No booking history found. Make some bookings first to get recommendations.",
      });
    }

    type BookingWithListing = (typeof bookings)[number];

    const historySummary = bookings
      .map(
        (b: BookingWithListing, i: number) =>
          `Booking ${i + 1}: ${b.listing.type} in ${b.listing.location}, $${b.listing.pricePerNight}/night, for ${b.guests} guests (${b.status})`
      )
      .join("\n");

    const prompt = `You are a travel recommendation AI for an Airbnb-like platform.
Analyze the user's booking history and suggest filters to find new listings they would enjoy.

Booking history:
${historySummary}

Return ONLY a JSON object — no explanation, no markdown:
{
  "preferences": "string describing what the user likes",
  "searchFilters": {
    "location": "city name or null",
    "type": "APARTMENT | HOUSE | VILLA | CABIN or null",
    "maxPrice": number or null,
    "guests": number or null
  },
  "reason": "string explaining why these filters were chosen"
}`;

    let aiResponse;
    try {
      aiResponse = await filterModel.invoke([new HumanMessage(prompt)]);
    } catch (error) {
      return handleAiError(error, res);
    }

    type RecommendResult = {
      preferences: string;
      searchFilters: { location: string | null; type: string | null; maxPrice: number | null; guests: number | null };
      reason: string;
    };

    const parsed = safeParseJson(aiResponse.content as string) as RecommendResult | null;
    if (!parsed) {
      return res.status(500).json({ message: "Failed to parse AI recommendation response" });
    }

    const sf = parsed.searchFilters;
    const bookedIds = bookings.map((b: BookingWithListing) => b.listingId);

    const where = {
      id: { notIn: bookedIds },
      ...(sf.location ? { location: { contains: sf.location, mode: "insensitive" as const } } : {}),
      ...(toValidType(sf.type) ? { type: toValidType(sf.type)! } : {}),
      ...(sf.guests !== null ? { guests: { gte: sf.guests } } : {}),
      ...(sf.maxPrice !== null ? { pricePerNight: { lte: sf.maxPrice } } : {}),
    };

    const recommendations = await prisma.listing.findMany({
      where,
      orderBy: { rating: "desc" },
      take: 5,
    });

    return res.json({
      preferences: parsed.preferences,
      reason: parsed.reason,
      searchFilters: sf,
      recommendations,
    });
  } catch (error) {
    return next(error);
  }
}

// ─── Part 5: Listing Review Summarizer ───────────────────────────────────────

export async function reviewSummary(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;
    if (!id) return res.status(404).json({ message: "Listing not found" });

    // Return cached summary immediately if available
    const cacheKey = `ai:review-summary:${id}`;
    const cached = getCache<object>(cacheKey);
    if (cached) return res.json(cached);

    const listing = await prisma.listing.findUnique({
      where: { id },
      select: { id: true, title: true },
    });
    if (!listing) return res.status(404).json({ message: "Listing not found" });

    const reviews = await prisma.review.findMany({
      where: { listingId: id },
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
    });

    if (reviews.length < 3) {
      return res.status(400).json({
        message: "Not enough reviews to generate a summary (minimum 3 required)",
      });
    }

    type ReviewWithUser = (typeof reviews)[number];

    // Calculate average rating in code — never ask the AI to do arithmetic
    const averageRating =
      Math.round((reviews.reduce((sum: number, r: ReviewWithUser) => sum + r.rating, 0) / reviews.length) * 10) / 10;

    const reviewsText = reviews
      .map((r: ReviewWithUser) => `- ${r.user.name} rated ${r.rating}/5: "${r.comment}"`)
      .join("\n");

    const prompt = `You are a review analysis AI for an Airbnb-like platform.
Analyze these guest reviews and return a structured summary.

Listing: "${listing.title}"
Reviews:
${reviewsText}

Return ONLY a JSON object — no explanation, no markdown:
{
  "summary": "2-3 sentence overall summary of the guest experience",
  "positives": ["specific thing guests praised 1", "specific thing 2", "specific thing 3"],
  "negatives": ["specific complaint 1"]
}
Use an empty array for negatives if there are none.`;

    let aiResponse;
    try {
      aiResponse = await model.invoke([new HumanMessage(prompt)]);
    } catch (error) {
      return handleAiError(error, res);
    }

    type SummaryResult = { summary: string; positives: string[]; negatives: string[] };
    const parsed = safeParseJson(aiResponse.content as string) as SummaryResult | null;
    if (!parsed) {
      return res.status(500).json({ message: "Failed to parse AI summary response" });
    }

    const result = {
      summary: parsed.summary,
      positives: parsed.positives,
      negatives: parsed.negatives,
      averageRating,
      totalReviews: reviews.length,
    };

    setCache(cacheKey, result, 600); // 10-minute TTL

    return res.json(result);
  } catch (error) {
    return next(error);
  }
}

// Exported so reviews.controller.ts can call it when a new review is created
export function clearReviewSummaryCache(listingId: string): void {
  deleteCache(`ai:review-summary:${listingId}`);
}
