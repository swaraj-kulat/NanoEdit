import { GoogleGenAI } from "@google/genai";

// Initialize the client strictly with process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Edits an image using Gemini 2.5 Flash Image (Nano Banana).
 * @param base64Image The source image in base64 format (with data URI prefix).
 * @param prompt The user's editing instruction.
 * @returns The edited image in base64 format.
 */
export const editImageWithGemini = async (base64Image: string, prompt: string): Promise<string> => {
  // Extract the raw base64 data and mime type
  const match = base64Image.match(/^data:(.+);base64,(.+)$/);
  if (!match) {
    throw new Error("Invalid image data format");
  }

  const mimeType = match[1];
  const rawBase64 = match[2];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: rawBase64,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      // Note: responseMimeType and responseSchema are NOT supported for this model per guidelines.
    });

    // Iterate through parts to find the image
    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No candidates returned from Gemini.");
    }

    const parts = candidates[0].content.parts;
    let editedImageBase64 = null;

    for (const part of parts) {
      if (part.inlineData) {
        editedImageBase64 = part.inlineData.data;
        break; // Found the image
      }
    }

    if (!editedImageBase64) {
      // Sometimes it might refuse and return text only
      const textPart = parts.find(p => p.text);
      if (textPart) {
        throw new Error(`Gemini refused to generate image: ${textPart.text}`);
      }
      throw new Error("No image data found in response.");
    }

    // Gemini returns raw base64, we need to prefix it for the browser
    return `data:image/png;base64,${editedImageBase64}`;

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    // Enhance error message for common quota or key issues
    if (error.message?.includes('429')) {
       throw new Error("Quota exceeded. Please try again later.");
    }
    throw new Error(error.message || "Failed to process image with Gemini.");
  }
};