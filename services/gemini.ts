
import { GoogleGenAI, Type } from "@google/genai";
import { ExperienceCategory, ExperienceStyle, SearchIntent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const interpretSearchIntent = async (query: string): Promise<SearchIntent> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Interprete o seguinte desejo de experiência de um usuário e transforme em dados estruturados: "${query}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            location: { type: Type.STRING, description: "A cidade ou região mencionada" },
            category: { 
                type: Type.STRING, 
                enum: Object.values(ExperienceCategory),
                description: "Categoria da experiência" 
            },
            style: { 
                type: Type.STRING, 
                enum: Object.values(ExperienceStyle),
                description: "Estilo do ambiente" 
            },
            moment: { type: Type.STRING, description: "O momento mencionado (ex: noite, tarde, domingo)" }
          }
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    return {
      ...data,
      originalQuery: query
    };
  } catch (error) {
    console.error("Error interpreting search intent:", error);
    return { originalQuery: query };
  }
};
