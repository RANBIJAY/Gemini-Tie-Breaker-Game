import { Type } from "@google/genai";

export enum AnalysisType {
  PROS_CONS = "PROS_CONS",
  COMPARISON_TABLE = "COMPARISON_TABLE",
  SWOT = "SWOT",
}

export interface AnalysisResult {
  title: string;
  summary: string;
  type: AnalysisType;
  data: any; // Structured based on type
}

export const AnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A concise title for the decision analysis." },
    summary: { type: Type.STRING, description: "A brief overview or recommendation based on the analysis." },
    type: { 
      type: Type.STRING, 
      enum: ["PROS_CONS", "COMPARISON_TABLE", "SWOT"],
      description: "The type of analysis performed." 
    },
    data: {
      type: Type.OBJECT,
      description: "The structured data for the analysis.",
      properties: {
        // For PROS_CONS
        pros: { type: Type.ARRAY, items: { type: Type.STRING } },
        cons: { type: Type.ARRAY, items: { type: Type.STRING } },
        
        // For COMPARISON_TABLE
        headers: { type: Type.ARRAY, items: { type: Type.STRING } },
        rows: { 
          type: Type.ARRAY, 
          items: { 
            type: Type.OBJECT,
            properties: {
              feature: { type: Type.STRING },
              values: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          } 
        },

        // For SWOT
        strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
        opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
        threats: { type: Type.ARRAY, items: { type: Type.STRING } }
      }
    }
  },
  required: ["title", "summary", "type", "data"]
};
