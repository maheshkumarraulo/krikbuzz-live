
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// AI Chat Moderation
export const moderateMessage = async (message) => {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `
      You are a cricket fan chat moderator.

      Check this message:
      "${message}"

      Reject messages containing:
      - Abusive language
      - Hate speech
      - Harassment
      - Threats

      Return only one word:
      ALLOW or REJECT
    `
  });

  return response.text.trim().toUpperCase();
};

// Ask Match AI
export const askMatchAI = async (question, matchData) => {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `
      You are Krikbuzz Live's cricket assistant.

      Answer the user's question using ONLY the match data below.

      Match Data:
      ${JSON.stringify(matchData)}

      User Question:
      ${question}

      Rules:
      1. Never invent scores, players, wickets or statistics.
      2. If information is unavailable, clearly say so.
      3. Keep answers short and easy to understand.
      4. Answer like a helpful cricket expert.
    `
  });

  return response.text.trim();
};
