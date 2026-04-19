import { GoogleGenAI, Type } from "@google/genai";
import { ProjectConfig, Scene } from "../types";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export class GeminiService {
  /**
   * Refines a raw idea into a structured project configuration
   */
  static async refineIdea(rawIdea: string): Promise<Partial<ProjectConfig>> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Refine this video idea into a structured format: "${rawIdea}". Output JSON with: title, suggestedDuration (in seconds), styleRecommendation, Tone, KeyThemes.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            suggestedDuration: { type: Type.NUMBER },
            styleRecommendation: { type: Type.STRING },
            tone: { type: Type.STRING },
            keyThemes: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["title", "suggestedDuration", "tone"],
        },
      },
    });

    try {
      return JSON.parse(response.text);
    } catch (e) {
      console.error("Failed to parse Gemini response", e);
      return { title: "Untitled AI Project" };
    }
  }

  /**
   * Generates a full script and scene breakdown for a project
   */
  static async generateScriptAndStoryboards(config: ProjectConfig): Promise<{ script: string; scenes: Partial<Scene>[] }> {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `Create a full video script and scene-by-scene storyboard for a ${config.duration}s video. 
      Topic: ${config.idea}
      Title: ${config.title}
      Style: ${config.style}
      Tone: ${config.tone}
      
      Generate a JSON response with a 'fullScript' string and a 'scenes' array. 
      Each scene must have: timestamp, duration, scriptChunk (what is said), and visualPrompt (detailed description for AI video generation).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fullScript: { type: Type.STRING },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timestamp: { type: Type.NUMBER },
                  duration: { type: Type.NUMBER },
                  scriptChunk: { type: Type.STRING },
                  visualPrompt: { type: Type.STRING },
                },
                required: ["timestamp", "duration", "scriptChunk", "visualPrompt"],
              },
            },
          },
          required: ["fullScript", "scenes"],
        },
      },
    });

    try {
      return JSON.parse(response.text);
    } catch (e) {
      console.error("Failed to generate script", e);
      throw e;
    }
  }
}
