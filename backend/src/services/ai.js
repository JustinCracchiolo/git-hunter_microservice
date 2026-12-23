import dotenv from "dotenv";
dotenv.config();

/* 
Prompt AI for analysis of Users account
*/

import { GoogleGenAI, Type } from "@google/genai";

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
    weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
    skill_summary: { type: Type.ARRAY, items: { type: Type.STRING } },
    recommended_roles: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ["strengths", "weaknesses", "skill_summary", "recommended_roles"],
  propertyOrdering: [
    "strengths",
    "weaknesses",
    "skill_summary",
    "recommended_roles",
  ],
};

export async function analyzeProfile(profileData) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing from environment");
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: JSON.stringify(profileData),
      config: {
        systemInstruction:
          "You are an AI that analyzes GitHub profiles. Return strict JSON matching the requested schema with no extra commentary.",
        temperature: 0.3,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const raw = response.text;
    if (!raw) {
      throw new Error("Empty response from Gemini");
    }

    return JSON.parse(raw);
  } catch (err) {
    console.error("Gemini error:", {
      status: err?.status,
      message: err?.message,
      cause: err?.cause,
    });
    throw new Error(err?.message || "AI analysis failed");
  }
}


