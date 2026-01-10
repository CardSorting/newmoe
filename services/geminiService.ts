import { GoogleGenAI } from "@google/genai";
import { GeneratedImageResult } from "../types";

/**
 * Converts a File object to a Base64 encoded string.
 */
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Edits an image using Gemini 3 Pro Image Preview based on a text prompt.
 */
export const editImageWithGemini = async (
  imageFile: File,
  prompt: string
): Promise<GeneratedImageResult> => {
  try {
    // initialize here to ensure we pick up the latest API key if it was just selected
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const imagePart = await fileToGenerativePart(imageFile);
    
    // Using gemini-3-pro-image-preview for high quality generation
    const model = 'gemini-3-pro-image-preview';

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          imagePart,
          { text: prompt }
        ]
      },
      // Using 2K resolution for professional quality
      config: {
        imageConfig: {
          imageSize: '2K'
        }
      }
    });

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error("No candidates returned from Gemini API.");
    }

    const content = response.candidates[0].content;
    
    // Iterate through parts to find the image part
    let generatedImage: GeneratedImageResult | null = null;

    if (content.parts) {
      for (const part of content.parts) {
        if (part.inlineData && part.inlineData.data) {
          generatedImage = {
            imageUrl: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
            mimeType: part.inlineData.mimeType
          };
          break; // Found the image, stop looking
        }
      }
    }

    if (!generatedImage) {
      throw new Error("The model generated a response, but it did not contain an image. Try refining your prompt.");
    }

    return generatedImage;

  } catch (error: any) {
    console.error("Error generating image:", error);
    throw new Error(error.message || "An unexpected error occurred while generating the image.");
  }
};