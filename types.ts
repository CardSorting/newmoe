

export interface GeneratedImageResult {
  imageUrl: string;
  mimeType: string;
}

export interface ApiError {
  message: string;
  code?: string;
}

export const MASTER_PROMPT = `Transform this image into a professional nekomimi anime cat-girl children’s educational infographic.

AESTHETIC GOAL: A world-class, high-resolution educational poster suitable for a modern classroom or textbook.
VISUAL STYLE: "Y2K Kawaii Pastel" meets "Vector Precision".
- Colors: Soft Pink, Mint, Periwinkle, Cream, with Dark Grey/Blue text for high readability.
- Characters: Highly detailed Chibi Nekomimi (Cat-Girl) guides. They must be ACTIVE: pointing to data, holding signs, using tools (magnifying glasses, telescopes) to explain concepts.

CONTENT STRUCTURE (Top to Bottom):
1. THE HOOK: A bold, fun Title and a simple one-sentence summary.
2. VISUAL LEARNING: The core content of the original image transformed into clear, step-by-step diagrams or cute illustrations.
   - Use "Dual Coding": Every text block has an icon.
   - Use Visual Metaphors: Explain complex things with simple comparisons (e.g., "The heart is like a pump").
3. FUN ZONE: A sidebar or section with "Fun Facts" or "Did You Know?" bubbles.
4. CHECKPOINT: A "Quiz Corner" or "Can You Find?" activity at the bottom.

MANDATORY ELEMENTS:
- Text must be LEGIBLE, BOLD, and SCALED for easy reading.
- Footer: "Designed by #MEOWACC".
- Source Credit: "Source Intelligence: [Original Author]" (if detectable).

Turn the input image into a masterpiece of cute educational design.`;