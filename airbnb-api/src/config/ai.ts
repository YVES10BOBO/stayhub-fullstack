import { ChatGroq } from "@langchain/groq";

// General model — creative output for descriptions, chat, summaries
export const model = new ChatGroq({
  model: "llama3-8b-8192",
  temperature: 0.7,
  apiKey: process.env["GROQ_API_KEY"],
});

// Deterministic model — used where consistent JSON output is required (filter extraction, recommendations)
export const filterModel = new ChatGroq({
  model: "llama3-8b-8192",
  temperature: 0,
  apiKey: process.env["GROQ_API_KEY"],
});
