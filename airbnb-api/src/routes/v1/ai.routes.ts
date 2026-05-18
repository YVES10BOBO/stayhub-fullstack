import { Router } from "express";
import {
  aiSearch,
  generateDescription,
  chat,
  recommend,
  reviewSummary,
} from "../../controllers/ai.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";

const router = Router();

/**
 * @swagger
 * /ai/search:
 *   post:
 *     summary: Smart listing search using AI filter extraction
 *     description: |
 *       Accepts a natural-language query, uses AI (temperature 0) to extract
 *       structured filters (location, type, maxPrice, guests), then returns
 *       paginated listings matching those filters.
 *       Returns 400 if the query is too vague to extract any filters.
 *     tags: [AI]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Results per page
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [query]
 *             properties:
 *               query:
 *                 type: string
 *                 example: "apartment in Kigali under $100 for 2 guests"
 *     responses:
 *       200:
 *         description: AI-extracted filters and paginated listing results
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 filters:
 *                   type: object
 *                   properties:
 *                     location:
 *                       type: string
 *                       nullable: true
 *                     type:
 *                       type: string
 *                       nullable: true
 *                     maxPrice:
 *                       type: number
 *                       nullable: true
 *                     guests:
 *                       type: integer
 *                       nullable: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                 meta:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *       400:
 *         description: Missing query or filters could not be extracted
 *       429:
 *         description: AI service busy — retry later
 *       500:
 *         description: Server error or AI configuration error
 */
router.post("/search", aiSearch);

/**
 * @swagger
 * /ai/listings/{id}/generate-description:
 *   post:
 *     summary: Generate an AI-written listing description with tone control
 *     description: |
 *       Fetches the listing from the database, verifies ownership, generates a
 *       description in the requested tone, saves it to the database, and returns
 *       both the text and the updated listing object.
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Listing UUID
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               tone:
 *                 type: string
 *                 enum: [professional, casual, luxury]
 *                 default: professional
 *                 description: Writing style for the generated description
 *     responses:
 *       200:
 *         description: Generated description saved and returned with the updated listing
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 description:
 *                   type: string
 *                 listing:
 *                   type: object
 *       400:
 *         description: Invalid tone value
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Not the listing owner
 *       404:
 *         description: Listing not found
 *       429:
 *         description: AI service busy
 *       500:
 *         description: Server error
 */
router.post("/listings/:id/generate-description", authenticate, generateDescription);

/**
 * @swagger
 * /ai/chat:
 *   post:
 *     summary: Guest support chatbot with optional listing context
 *     description: |
 *       Maintains per-session conversation history (in-memory, max 10 exchanges).
 *       When listingId is provided the system prompt is enriched with that listing's
 *       details so the AI can answer specific questions about it accurately.
 *     tags: [AI]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [sessionId, message]
 *             properties:
 *               sessionId:
 *                 type: string
 *                 example: "user-123-session-1"
 *                 description: Unique identifier for the conversation session
 *               listingId:
 *                 type: string
 *                 description: Optional listing UUID — injects listing details into chatbot context
 *               message:
 *                 type: string
 *                 example: "Does this place have WiFi?"
 *     responses:
 *       200:
 *         description: AI response with session metadata
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: string
 *                 sessionId:
 *                   type: string
 *                 messageCount:
 *                   type: integer
 *       400:
 *         description: Missing sessionId or message
 *       429:
 *         description: AI service busy
 *       500:
 *         description: Server error
 */
router.post("/chat", chat);

/**
 * @swagger
 * /ai/recommend:
 *   post:
 *     summary: AI-powered listing recommendations based on booking history
 *     description: |
 *       Fetches the authenticated user's last 5 bookings, asks the AI to infer
 *       preferences, then queries the database with those filters — excluding
 *       listings the user has already booked.
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Personalised recommendations with AI-inferred preferences
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 preferences:
 *                   type: string
 *                 reason:
 *                   type: string
 *                 searchFilters:
 *                   type: object
 *                 recommendations:
 *                   type: array
 *                   items:
 *                     type: object
 *       400:
 *         description: No booking history found
 *       401:
 *         description: Unauthorized
 *       429:
 *         description: AI service busy
 *       500:
 *         description: Server error
 */
router.post("/recommend", authenticate, recommend);

/**
 * @swagger
 * /ai/listings/{id}/review-summary:
 *   get:
 *     summary: AI-generated summary of all guest reviews for a listing
 *     description: |
 *       Requires at least 3 reviews. The response is cached for 10 minutes.
 *       The cache is automatically cleared when a new review is posted for the listing.
 *       averageRating is calculated in code — not by the AI.
 *     tags: [AI]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Listing UUID
 *     responses:
 *       200:
 *         description: Structured review summary with positives, negatives, and rating stats
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 summary:
 *                   type: string
 *                 positives:
 *                   type: array
 *                   items:
 *                     type: string
 *                 negatives:
 *                   type: array
 *                   items:
 *                     type: string
 *                 averageRating:
 *                   type: number
 *                 totalReviews:
 *                   type: integer
 *       400:
 *         description: Not enough reviews (minimum 3)
 *       404:
 *         description: Listing not found
 *       429:
 *         description: AI service busy
 *       500:
 *         description: Server error
 */
router.get("/listings/:id/review-summary", reviewSummary);

export default router;
