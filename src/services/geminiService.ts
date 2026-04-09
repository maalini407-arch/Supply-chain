import { GoogleGenAI, Type } from "@google/genai";
import { SupplyChainData, AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeSupplyChain(data: SupplyChainData): Promise<AnalysisResult> {
  const prompt = `
    You are a Supply Chain Intelligence AI agent. Analyze the following supply chain data and provide actionable insights.
    
    Data:
    ${JSON.stringify(data, null, 2)}
    
    Tasks:
    1. Analyze for patterns, bottlenecks, and inefficiencies in the Indian supply chain context.
    2. Generate optimization strategies for Procurement, Inventory, Distribution, and Risk Mitigation, considering Indian market dynamics (e.g., GST, local logistics, regional demand).
    3. Provide scenario planning (Best-case, Worst-case, Likely-case) with cost analysis in Indian Rupee (INR).
    4. Highlight critical actions to take immediately.
    
    IMPORTANT: Use Indian Rupee (₹) for all currency values. All locations and suppliers should be within India.
    
    Return the result in JSON format matching the following schema:
    {
      "summary": "string",
      "bottlenecks": ["string"],
      "strategies": [
        {
          "category": "Procurement | Inventory | Distribution | Risk Mitigation",
          "suggestion": "string",
          "impact": "High | Medium | Low",
          "actionableSteps": ["string"]
        }
      ],
      "scenarios": [
        {
          "scenario": "Best-case | Worst-case | Likely-case",
          "outcome": "string",
          "estimatedCost": number,
          "riskLevel": "Low | Medium | High"
        }
      ],
      "criticalActions": ["string"]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            bottlenecks: { type: Type.ARRAY, items: { type: Type.STRING } },
            strategies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  suggestion: { type: Type.STRING },
                  impact: { type: Type.STRING },
                  actionableSteps: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["category", "suggestion", "impact", "actionableSteps"]
              }
            },
            scenarios: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  scenario: { type: Type.STRING },
                  outcome: { type: Type.STRING },
                  estimatedCost: { type: Type.NUMBER },
                  riskLevel: { type: Type.STRING }
                },
                required: ["scenario", "outcome", "estimatedCost", "riskLevel"]
              }
            },
            criticalActions: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["summary", "bottlenecks", "strategies", "scenarios", "criticalActions"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze supply chain data.");
  }
}
