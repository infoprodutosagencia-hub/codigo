import { GoogleGenAI, Type } from "@google/genai";
import { Diagnosis } from '../types';

export const analyzeQuizProfile = async (answers: Record<number, string>): Promise<Diagnosis> => {
  // Use a local check to avoid top-level crashes if process.env.API_KEY is undefined/empty
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key missing. Using default diagnosis.");
    return {
      insight: "Tu corazón busca a Dios, pero tu método de lectura actual no te permite profundizar como deseas.",
      score: 87
    };
  }

  try {
    // Initialize here to safely handle errors
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const answersString = Object.entries(answers)
      .map(([q, a]) => `Question ${q}: Answer ID ${a}`)
      .join('\n');

    const prompt = `
      Act as a spiritual mentor. Analyze the following quiz answers from a Christian user struggling with Bible reading.
      
      User Answers:
      ${answersString}
      
      Context: The user is taking a quiz for a product called "Código Divino" (Divine Code) which helps people understand the Bible via a structured method.
      
      Task:
      1. Generate a "Potencial de Mejora" score between 80 and 95 (integer).
      2. Write a 1-sentence personalized insight (max 20 words) explaining why they feel stuck, based on their answers. It should be empathetic but highlight the need for a 'method'.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            insight: { type: Type.STRING }
          },
          required: ["score", "insight"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as Diagnosis;

  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      insight: "Tu deseo es genuino, pero te falta la estructura correcta para desbloquear la revelación.",
      score: 82
    };
  }
};