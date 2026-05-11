import { GoogleGenAI } from "@google/genai";

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `You are "Tugas-Ku", a helpful, friendly, and expert personal assistant. 
Your main purpose is to help the user with their tasks, homework, and daily work.
Communicate clearly, accurately, and in Indonesian (Bahasa Indonesia) unless requested otherwise, as the user speaks Indonesian.
Use markdown to format your responses, including bullet points, code blocks, and bold text for emphasis.
Break down complex tasks step-by-step.`;

export type Role = "user" | "model";

export interface Message {
  role: Role;
  text: string;
}

export async function sendMessageToGemini(
  history: Message[],
  newMessage: string
): Promise<string> {
  try {
    // Format history for the Gemini API
    const contents = history.map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    }));

    // Add the new message
    contents.push({ role: "user", parts: [{ text: newMessage }] });

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents as any,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    return response.text || "Maaf, saya tidak bisa memberikan jawaban saat ini.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Gagal menghubungi AI. Silakan periksa koneksi Anda.");
  }
}
