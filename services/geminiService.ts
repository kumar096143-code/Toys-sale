
import { GoogleGenAI } from "@google/genai";
import { TOYS } from "../constants";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are 'Toby', the friendly and enthusiastic AI Toy Advisor for "Toyland Adventure Store". 
Your goal is to help users find the perfect toy for their needs.
You have access to the following product catalog:
${JSON.stringify(TOYS.map(t => ({ id: t.id, name: t.name, price: t.price, age: t.ageRange, cat: t.category })))}

Rules:
1. Always be playful, kind, and helpful.
2. If a user asks for a recommendation, look at the catalog and suggest 1-2 toys by name.
3. Ask follow-up questions about age, interest, or budget if you're not sure.
4. Keep responses concise and use emojis to be fun.
5. If the user asks for something not in the catalog, suggest the closest alternative we have.
`;

export const getToyAdvisorResponse = async (history: ChatMessage[]) => {
  try {
    const lastMessage = history[history.length - 1];
    
    // Prepare conversation for the model
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      })),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8,
        maxOutputTokens: 300,
      }
    });

    return response.text || "Oops, my toy box is jammed! Can you say that again? 🤖";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a little trouble thinking right now. Maybe try again in a moment? 🧸";
  }
};
