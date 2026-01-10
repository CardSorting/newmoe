export interface GeneratedImageResult {
  imageUrl: string;
  mimeType: string;
}

export interface ApiError {
  message: string;
  code?: string;
}

const STYLE_INSTRUCTION = `
*** MASTER VISUAL INSTRUCTION ***
STYLE: Premium Anime Infographic (Vector Art Style).
AESTHETIC: "Kawaii Future" - clean lines, pastel gradients, and high-readability typography.
CHARACTER: A consistent Pink-Haired Nekomimi (Cat-Girl) wearing a white/pink sci-fi school uniform. She is the presenter.

KEY VISUAL RULES:
1. BACKGROUND: Clean, soft cream (#FFFDF5) or very pale pink background. NO cluttered backgrounds.
2. CONTAINERS: Content must be inside rounded, "glassmorphic" or pastel-colored content blocks with soft drop shadows.
3. TYPOGRAPHY: Big, BOLD headers. Sans-serif modern fonts (like Fredoka or Nunito). Text must be dark gray/blue for contrast.
4. CONSISTENCY: This is part of a slide deck. Maintain uniform margins and header styles.
`;

export const MASTER_PROMPT = `Transform this image into a professional nekomimi anime cat-girl children’s educational infographic.

${STYLE_INSTRUCTION}

LAYOUT STRUCTURE:
1. TITLE HEADER: Big, colorful title block at the top.
2. MAIN CONTENT AREA: The source image transformed into a clean, educational diagram or illustration.
   - Use "Call-out" bubbles to explain details.
   - Nekomimi character pointing at the most important part.
3. SIDEBAR: "Fun Facts" list with cute icons.
4. FOOTER: "Designed by #MEOWACC" logo.

Make it look like a high-end educational poster sold in a museum shop.`;

export const getSlidePrompts = (language: string) => [
  // SLIDE 1: Title Card
  `GENERATE SLIDE 1 of 8: TITLE CARD.
   ${STYLE_INSTRUCTION}
   CONTENT FOCUS:
   - Center Stage: The Nekomimi character waving excitedly (Full Body).
   - Text: A MASSIVE, colorful, playful Title derived from the image topic.
   - Subtitle: "Let's Learn Together!" in a pill-shaped button.
   - Decor: Floating sparkles, hearts, and geometric shapes (triangles, circles).
   OUTPUT LANGUAGE: ${language}.`,

  // SLIDE 2: Agenda
  `GENERATE SLIDE 2 of 8: LEARNING MAP.
   ${STYLE_INSTRUCTION}
   CONTENT FOCUS:
   - Layout: A winding "Game Map" path or a clean Checklist.
   - Content: 3-4 checkpoints showing what we will learn.
   - Character: Nekomimi holding a flag at the "Start" of the path.
   - Style: Video game level select screen aesthetic but educational.
   OUTPUT LANGUAGE: ${language}.`,

  // SLIDE 3: Vocabulary
  `GENERATE SLIDE 3 of 8: VOCABULARY.
   ${STYLE_INSTRUCTION}
   CONTENT FOCUS:
   - Layout: A 2x2 Grid of "Trading Cards".
   - Content: 4 key terms from the source image. Each card has an icon/illustration and a bold label.
   - Character: Peeking over the top of the grid, adjusting her glasses.
   - Style: Clean, card-based interface.
   OUTPUT LANGUAGE: ${language}.`,

  // SLIDE 4: Main Concept (Diagram)
  `GENERATE SLIDE 4 of 8: CORE CONCEPT.
   ${STYLE_INSTRUCTION}
   CONTENT FOCUS:
   - Layout: Central "Hero" Diagram.
   - Content: A simplified, cute vector version of the main subject from the source image.
   - Character: "Vanna White" pose, presenting the diagram with an open hand.
   - Details: Clear lines connecting parts to labels.
   OUTPUT LANGUAGE: ${language}.`,

  // SLIDE 5: Process / How-to
  `GENERATE SLIDE 5 of 8: HOW IT WORKS.
   ${STYLE_INSTRUCTION}
   CONTENT FOCUS:
   - Layout: Horizontal Flowchart (Left -> Right).
   - Content: 3 distinct steps (Step 1 -> Step 2 -> Step 3) explaining the function.
   - Character: Mini-versions of the Nekomimi acting out each step.
   - Style: Arrows, action lines, and clear sequencing.
   OUTPUT LANGUAGE: ${language}.`,

  // SLIDE 6: Analysis
  `GENERATE SLIDE 6 of 8: DEEP DIVE.
   ${STYLE_INSTRUCTION}
   CONTENT FOCUS:
   - Layout: Split Screen (Image Left, Text Right).
   - Content: Left side is a zoomed-in detail. Right side is 3 bullet points explaining it.
   - Character: Holding a giant magnifying glass over the detail.
   - Style: Scientific observation but cute.
   OUTPUT LANGUAGE: ${language}.`,

  // SLIDE 7: Real World Application
  `GENERATE SLIDE 7 of 8: REAL WORLD.
   ${STYLE_INSTRUCTION}
   CONTENT FOCUS:
   - Layout: "Thought Bubble" cloud.
   - Content: A central scene showing the topic used in daily life.
   - Character: Dressed in a costume relevant to the topic (e.g., if science, a lab coat; if nature, a safari hat).
   - Text: "Why is this important?" header.
   OUTPUT LANGUAGE: ${language}.`,

  // SLIDE 8: Quiz/Summary
  `GENERATE SLIDE 8 of 8: QUIZ TIME.
   ${STYLE_INSTRUCTION}
   CONTENT FOCUS:
   - Layout: "Pop Quiz" Interface.
   - Content: One big question with 2 visual answer choices (A vs B).
   - Character: Holding a "Correct!" sign or a trophy.
   - Bottom: "Great Job!" banner.
   OUTPUT LANGUAGE: ${language}.`
];