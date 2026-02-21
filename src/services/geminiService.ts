import { GoogleGenAI } from "@google/genai";

const getAI = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

export async function generateProductSpecs(description: string): Promise<string> {
  const ai = getAI();
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Based on this product description: "${description}", create a detailed visual specification for image generation.
    Focus on:
    - Exact colors (hex or specific names)
    - Materials and textures
    - Unique design features
    - Logo placement and style
    - Lighting and mood
    
    The goal is to maintain 100% consistency across different scenes. 
    IMPORTANT: Explicitly state that NO PEOPLE should be present in any scene.
    Keep it concise but highly descriptive.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
  });

  return response.text || "";
}

export async function generateAdImage(specs: string, medium: string, aspectRatio: "1:1" | "3:4" | "4:3" | "9:16" | "16:9"): Promise<string> {
  const ai = getAI();
  const model = "gemini-2.5-flash-image";

  const mediumPrompts: Record<string, string> = {
    billboard: "A high-end outdoor billboard in a clean city environment at dusk. The billboard features the product prominently.",
    newspaper: "A full-page black and white or slightly sepia newspaper advertisement. High contrast, elegant typography.",
    social: "A sleek, modern social media product photography shot with a minimalist studio background."
  };

  const prompt = `
    Scene: ${mediumPrompts[medium] || medium}
    Product Details: ${specs}
    
    CRITICAL RULES:
    1. NO PEOPLE or human parts (hands, etc.) in the image.
    2. Maintain strict consistency with the product details provided.
    3. The product should be the sole focus.
    4. High quality, professional photography style.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio,
      },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image generated");
}
