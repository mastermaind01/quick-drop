import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface FareEstimate {
  minFare: number;
  maxFare: number;
  currency: string;
  explanation: string;
}

export const getFareEstimate = async (pickup: string, dropoff: string): Promise<FareEstimate> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Estimate the ride-sharing fare from "${pickup}" to "${dropoff}". 
    Consider typical distance, traffic, and time. 
    Provide a realistic range in USD.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          minFare: { type: Type.NUMBER, description: "Minimum estimated fare" },
          maxFare: { type: Type.NUMBER, description: "Maximum estimated fare" },
          currency: { type: Type.STRING, description: "Currency code (e.g., USD)" },
          explanation: { type: Type.STRING, description: "Brief explanation for the estimate" }
        },
        required: ["minFare", "maxFare", "currency", "explanation"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from Gemini");
  
  return JSON.parse(text.trim());
};
