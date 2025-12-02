import { GoogleGenAI, Type } from "@google/genai";
import { Driver } from "../types";

// In a real scenario, we wouldn't hardcode the key here, but relying on process.env 
// as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartRecommendation = async (query: string, availableDrivers: Driver[]): Promise<string[]> => {
  if (!process.env.API_KEY) {
    console.warn("No API Key provided for Gemini.");
    return [];
  }

  try {
    const driversContext = JSON.stringify(availableDrivers.map(d => ({
      id: d.id,
      name: d.firstName + ' ' + d.lastName,
      bio: d.bio,
      location: d.location,
      rating: d.rating,
      isPro: d.isPro
    })));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `User Query: "${query}"
      
      Available Drivers (JSON): ${driversContext}
      
      Task: Select the IDs of the drivers that best match the user's query based on their bio, location, rating, and pro status.
      Return a JSON object with a single property "driverIds" which is an array of strings.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            driverIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const json = JSON.parse(response.text || '{"driverIds": []}');
    return json.driverIds || [];

  } catch (error) {
    console.error("Gemini AI matching failed:", error);
    return [];
  }
};