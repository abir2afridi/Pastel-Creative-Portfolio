import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

const getApiKey = () => {
  try {
    return (typeof process !== 'undefined' && process.env.API_KEY) ? process.env.API_KEY : '';
  } catch (e) {
    return '';
  }
};

const apiKey = getApiKey();

export const generateChatResponse = async (
  message: string, 
  history: { role: string; text: string }[]
): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, my AI brain is currently offline (API Key missing). You can reach Alsa directly at Alsa.yunita@gmail.com!";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }],
      })),
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I'm having a hard time processing that. Could you try asking in another way?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Something went wrong in my digital circuits! Please try again in a few moments.";
  }
};