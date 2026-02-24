import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface ClinicalSummary {
  summary: string;
  riskFactors: string[];
  suggestedNextSteps: string[];
}

export async function getClinicalInsights(patientData: any): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `Analyze the following patient medical record and provide clinical insights, potential risks, and suggested next steps. 
      
      Patient Data:
      ${JSON.stringify(patientData, null, 2)}`,
      config: {
        systemInstruction: "You are an expert clinical assistant. Provide concise, professional medical insights based on patient data. Always include a disclaimer that this is AI-generated and not a substitute for professional medical advice.",
      },
    });

    return response.text || "No insights available.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate clinical insights.";
  }
}

export async function checkDrugInteractions(medications: string[]): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Check for potential drug-drug interactions among these medications: ${medications.join(", ")}.`,
      config: {
        systemInstruction: "You are a clinical pharmacist assistant. Identify major interactions and provide brief explanations.",
      },
    });

    return response.text || "No interactions found.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to check interactions.";
  }
}
