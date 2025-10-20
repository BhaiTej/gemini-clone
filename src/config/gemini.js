import { GoogleGenAI } from "@google/genai";

const API_KEY = "AIzaSyBIL6nret7kHATHntcMUL52ED5ZGL0_rg4";
const MODEL_NAME = "gemini-2.0-flash";

export default async function runChat(prompt) {
  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const result = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    // console.log("Full API response:", JSON.stringify(result, null, 2)); // Debug log

    // Proper response handling for the new SDK
    let responseText;
    
    if (result.candidates && result.candidates[0]) {
      // New response format
      responseText = result.candidates[0].content?.parts?.[0]?.text;
    } else if (result.response?.text) {
      // Alternative format
      responseText = result.response.text();
    } else if (result.text) {
      // Direct text property
      responseText = result.text;
    }

    if (!responseText) {
      console.warn("No text content found in response:", result);
      return "Sorry, I couldn't generate a response. Please try again.";
    }

    console.log(responseText);
    return responseText;
  } catch (err) {
    console.error("Gemini API Error:", err);
    return "Error contacting Gemini.";
  }
}