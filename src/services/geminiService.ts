import { GoogleGenAI } from "@google/genai";
import { AnalysisSchema } from "../types";

const getAI = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

export async function analyzeDecision(decision: string) {
  const ai = getAI();
  const model = "gemini-3-flash-preview";

  const prompt = `
    Analyze the following decision or dilemma: "${decision}"
    
    Provide a comprehensive breakdown. Choose the most appropriate analysis format among:
    1. PROS_CONS: If it's a simple yes/no or single option decision.
    2. COMPARISON_TABLE: If the user is choosing between multiple specific options.
    3. SWOT: If it's a strategic or business-related decision.

    Return the result in the specified JSON format.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: AnalysisSchema as any,
    },
  });

  return JSON.parse(response.text);
}
