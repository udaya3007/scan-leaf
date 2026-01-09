
import { GoogleGenAI, Type } from "@google/genai";
import { PlantIntelligence } from "../types";
import { LanguageCode, languages } from "../i18n";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const analyzePlant = async (base64Image: string, languageCode: LanguageCode): Promise<PlantIntelligence> => {
  const model = 'gemini-3-flash-preview';
  const languageName = languages[languageCode];
  
  const prompt = `Act as an expert Botanical Intelligence Scanner. 
  Your task is to provide a complete report in ${languageName}.
  
  CRITICAL: EVERY SINGLE FIELD IN THE JSON MUST BE IN ${languageName}.
  Do not use English for descriptions, benefits, cultivation steps, or defects.
  
  Provide intelligence for:
  1. Farmer: Detail "how it is grown" (soil/climate), "benefits" (yield), and "defects" (diseases).
  2. Doctor: Detail "medicinal benefits", "clinical use cases", and "defects" (toxicities).
  3. Common People: Detail "home use cases", "how to grow easily", and "defects" (safety).
  4. Security Forces: Detail "strategic threat assessment", "operational use cases" (unwanted/illegal check), and "defects".

  RULES:
  - ALL VALUES MUST BE IN ${languageName}.
  - ONLY SCIENTIFIC NAMES MAY REMAIN IN LATIN/ENGLISH.
  - RESPOND ONLY IN VALID JSON.`;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          scientificName: { type: Type.STRING },
          confidence: { type: Type.NUMBER },
          farmerIntel: {
            type: Type.OBJECT,
            properties: {
              benefits: { type: Type.STRING },
              cultivation: { type: Type.STRING },
              defects: { type: Type.STRING },
              agriculturalValue: { type: Type.STRING }
            },
            required: ["benefits", "cultivation", "defects", "agriculturalValue"]
          },
          doctorIntel: {
            type: Type.OBJECT,
            properties: {
              benefits: { type: Type.STRING },
              useCases: { type: Type.STRING },
              defects: { type: Type.STRING },
              contraindications: { type: Type.STRING }
            },
            required: ["benefits", "useCases", "defects", "contraindications"]
          },
          commonPeopleIntel: {
            type: Type.OBJECT,
            properties: {
              benefits: { type: Type.STRING },
              howToGrow: { type: Type.STRING },
              useCases: { type: Type.STRING },
              defects: { type: Type.STRING }
            },
            required: ["benefits", "howToGrow", "useCases", "defects"]
          },
          securityIntel: {
            type: Type.OBJECT,
            properties: {
              threatAssessment: { type: Type.STRING },
              operationalUse: { type: Type.STRING },
              defects: { type: Type.STRING },
              identificationMarkers: { type: Type.STRING }
            },
            required: ["threatAssessment", "operationalUse", "defects", "identificationMarkers"]
          }
        },
        required: ["name", "scientificName", "confidence", "farmerIntel", "doctorIntel", "commonPeopleIntel", "securityIntel"]
      }
    }
  });

  try {
    const text = response.text.trim();
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    throw new Error(`Failed to generate the report in ${languageName}. Please try scanning again.`);
  }
};
