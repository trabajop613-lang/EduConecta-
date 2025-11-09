import { GoogleGenAI, Type } from "@google/genai";

// Assume API_KEY is set in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. Content moderation will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const checkContentSafety = async (text: string): Promise<{ isSafe: boolean; reason: string | null }> => {
  if (!API_KEY) {
    // If API key is not available, bypass the check and assume content is safe.
    return { isSafe: true, reason: 'API key not configured.' };
  }
  
  try {
    const prompt = `Analyze the following text for harmful content (e.g., hate speech, violence, harassment, explicit content). Respond with only a JSON object with two keys: "isSafe" (boolean) and "reason" (a brief string explaining why it's not safe, or null if it is safe). Text: "${text}"`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSafe: { type: Type.BOOLEAN },
            reason: { type: Type.STRING, nullable: true },
          }
        }
      },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);

    if (typeof result?.isSafe !== 'boolean') {
      console.warn("Gemini response did not contain a boolean 'isSafe' property.", result);
      return { isSafe: true, reason: "Could not verify content safety due to malformed API response." };
    }

    return {
      isSafe: result.isSafe,
      reason: result.reason ?? null,
    };
  } catch (error) {
    console.error("Error checking content safety with Gemini API:", error);
    // In case of an API error, fail safe and allow the content.
    // A more robust implementation might block content or queue for manual review.
    return { isSafe: true, reason: "Could not verify content safety due to an API error." };
  }
};