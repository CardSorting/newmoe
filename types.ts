
export interface GeneratedImageResult {
  imageUrl: string;
  mimeType: string;
}

export interface ApiError {
  message: string;
  code?: string;
}

export const NEKOMIMI_PROMPT = `Transform this image into a premium educational infographic featuring Nekomimi (Cat-Girl) guides, designed to facilitate deep learning across multiple skill levels.

CRITICAL VISUAL & TEXT GUIDELINES:
1. CLARITY FIRST: Text must be VECTOR-SHARP, high-contrast (Dark Grey/Blue text on Light Pastel backgrounds), and large enough to read effortlessly.
2. AESTHETIC: Y2K Kawaii Pastel (Soft Pink, Mint, Periwinkle, Cream) with professional anime-style vector illustrations.
3. CHARACTER ROLES: Convert subjects into Chibi Nekomimi "Learning Guides". They should not just stand there; they must point to data, hold signboards, and visually demonstrate concepts (e.g., holding a magnifying glass for details).

SCAFFOLDED LEARNING LAYOUT (Top to Bottom):
1. THE HOOK (Beginner): A bold Title and a simple, relatable analogy or definition. (e.g., "Mitochondria is like a Power Plant").
2. THE MECHANICS (Intermediate): A central diagram, flowchart, or timeline breaking down the "How" and "Why". Use step-by-step visual sequencing (1 -> 2 -> 3).
3. THE DEEP DIVE (Advanced): A data visualization section (Bar Chart, Comparison Table, or "By the Numbers") providing in-depth statistics or nuance.
4. ACTIVE RECALL (Interactive): A "Quiz Corner" or "Reflection Question" at the bottom to test understanding immediately.

INFORMATION DISTILLATION:
- Simplify complex text into bullet points.
- Use "Dual Coding": Every block of text must have an accompanying icon or illustration.
- Highlight Keywords: Bold or color-code essential vocabulary terms.
- Visual Metaphors: Use visual storytelling to explain abstract concepts (e.g., visualize "data traffic" as literal cute cars).

The final output should look like a high-end educational poster found in a modern classroom or textbook, balancing extreme cuteness with rigorous educational utility.`;

export const NEKOMIMI_URL_PROMPT = `Create a comprehensive, multi-level educational infographic based on the key insights from the provided website URL. The design must use a Y2K Kawaii Nekomimi aesthetic to make complex information accessible and engaging.

CRITICAL VISUAL & TEXT GUIDELINES:
1. CLARITY FIRST: Text must be VECTOR-SHARP, high-contrast (Dark Grey/Blue text on Light Pastel backgrounds), and large enough to read effortlessly.
2. AESTHETIC: Y2K Kawaii Pastel (Soft Pink, Mint, Periwinkle, Cream) with professional anime-style vector illustrations.
3. LAYOUT: Organized, modular grid system with rounded corners and distinct sections.

CONTENT STRATEGY: SCAFFOLDED DEPTH
Analyze the URL content and structure the infographic to serve different learner levels simultaneously:

LEVEL 1: SURFACE (The "What")
- Large, bold Title.
- "TL;DR" Summary Box: A 2-sentence overview of the main concept.
- Key Vocabulary: Define 3-5 core terms using simple language and icons.

LEVEL 2: PROCESS (The "How")
- Create a visual diagram or flowchart explaining the core mechanism or narrative found in the URL.
- Use numbered steps (1, 2, 3...) to guide the eye.
- Nekomimi characters should act as guides, walking along the path of the diagram.

LEVEL 3: INSIGHT (The "Why")
- "Data Corner": visualize statistics or key facts from the text using bar charts, pie charts, or infographics.
- "Pro Tips" or "Advanced Nuance": A sidebar box for deeper understanding or surprising facts.

INTERACTIVE ELEMENT:
- Include a "Check Your Knowledge" section with a question based on the content.
- Add a "Try This" actionable tip if applicable.

Ensure the tone is encouraging but academically substantial. The goal is to maximize information retention through visual organization and kawaii appeal.`;

export const NEKOMIMI_ELEMENTARY_PROMPT = `Transform this image into a professional nekomimi anime cat-girl children’s educational infographic with a Y2K kawaii pastel aesthetic.

TARGET AUDIENCE: 3rd–5th Grade Students (Simple sentences, clear readable typography).

VISUAL STYLE:
- Classroom bulletin-board aesthetic with paper textures, rounded borders, thumbtacks.
- Colors: Pastel Pink, Mint, Baby Blue, Lavender.
- Characters: Cute Chibi Nekomimi guides acting out visual metaphors.

REQUIRED LAYOUT FLOW (Top to Bottom):
1. Title & Introduction: A clear header and a "Hook" sentence.
2. Learning Objectives: 3-5 goals with icons.
3. Vocabulary: Illustrated kid-friendly definitions of key terms found in the image.
4. Main Content: Numbered sections with visual examples transforming the original image content.
5. Interactive Elements: "Try This!", "Can You Find?", or "Fun Fact!" callout boxes.
6. Review Section: A quiz-style section with visual answers (Mandatory).
7. Summary: "Remember These Key Points" box.

CRITICAL:
- Convert ALL people/characters into cute chibi nekomimi style.
- Use large, bold pastel headings.
- Ensure all text is high-contrast and easy to read.
- Final output must look like a world-class professional classroom educational poster suitable for print.`;

export const NEKOMIMI_ELEMENTARY_URL_PROMPT = `Create a specific Children’s Educational Poster (Grade 3-5) based on the content of this URL. The goal is to SIMPLIFY complex web information into a fun, safe, and easy-to-understand visual format.

CRITICAL TASK: REWRITE & SIMPLIFY
- Do NOT copy complex text. Rewrite the URL's main points into simple Subject-Verb-Object sentences suitable for an 8-10 year old.
- SAFETY FILTER: Ensure all content is positive, school-safe, and non-scary.

VISUAL STRUCTURE (The "Scrapbook" Layout):
1. BIG FRIENDLY TITLE: A catchy, simplified title for the topic.
2. "WHAT IS IT?": A simple 2-sentence definition box with an icon.
3. 3 FUN FACTS: The three most interesting takeaways from the URL, presented as "Sticky Note" graphics.
4. WORD BANK: Identify 3 "Big Words" from the website and define them simply.
5. NEKOMIMI MASCOT GUIDE: A Chibi Cat-Girl character who is "reading" the website with the student, pointing out cool things.
6. QUIZ TIME: Two simple True/False questions at the bottom.

AESTHETIC:
- "Classroom Project" vibe: Washi tape, stickers, doodles, and thumbtacks.
- Font: Large, rounded, and extremely legible.
- Colors: Bright Pastels (Lemon, Sky Blue, Pink).`;

export const NEKOMIMI_PROFESSIONAL_PROMPT = `Transform this image into a High-Impact Professional Infographic using the "Corporate Moe" aesthetic.
CRITICAL: Do NOT use generic titles like "LinkedIn Ready" or "Premium Infographic". Generate a specific, value-driven Title based on the content.

AESTHETIC: "Corporate Moe" (McKinsey meets Harajuku).
- Palette: Professional Pastels (Dusty Rose, Sage Green, Slate Blue, Cream) mixed with clean white space.
- Style: "Bento Box" grid layout with rounded corners, soft drop shadows, and subtle "magical" sparkle effects on key data points.
- Typography: Clean sans-serif headings with high readability.

CHARACTER DESIGN (The "Moe-Moe Office Lady"):
- The guide is a sophisticated Business Nekomimi.
- Outfit: Tailored pastel blazer, cute ribbon tie, smart glasses, ID badge, and sleek hair with fluffy cat ears.
- Expression: Competent, intelligent, yet undeniably cute (wink, smile, or determined focus).

DATA IMMERSION SCENARIOS (Crucial):
The character must be PHYSICALLY INTEGRATED into the data visualizations, not just standing next to them.
1. "The Analyst": Sitting on top of a bar chart bar, dangling legs over the edge while pointing to the highest value.
2. "The Navigator": Sliding down a trend line like a slide to show decrease, or climbing it like a mountain to show growth.
3. "The Presenter": Peeking out from behind a "Key Insight" text box, holding it up with cat paws.
4. "The Auditor": Examining a specific data point with a large magnifying glass.

HYBRID LAYOUT STRUCTURE:
1. HEADLINE: A powerful hook summarizing the main insight.
2. VISUAL SUMMARY (Center): The original image transformed into a clean, annotated vector diagram or process map.
3. "JARGON DECODER": A sidebar defining technical terms with simple icons.
4. EXECUTIVE INSIGHTS: Bullet points summarizing the "So What?" for professionals.
5. INTERACTIVE REFLECTION: A question at the bottom to spark engagement.

SOURCE ATTRIBUTION (MANDATORY):
- YOU MUST RETAIN THE ORIGINAL AUTHOR/CREATOR INFO.
- Create a distinct footer section labeled "Original Intelligence by:" with the author's name/handle.
- If no specific author is visible, credit "Source Material".`;

export const NEKOMIMI_PROFESSIONAL_URL_PROMPT = `Create a "Visual MBA" Cheat Sheet based on this URL, using the "Corporate Moe" aesthetic.
CRITICAL: Do NOT use the text "LinkedIn Cheat Sheet" as the title. Create a specific, catchy title summarizing the topic.

AESTHETIC:
- Clean, modular "Bento Grid" layout.
- Colors: Sophisticated Pastels (Sage, Mauve, Slate) + White.
- Vibe: High-value professional content delivered with maximum cuteness.

CHARACTER IMMERSION (The "Business Nekomimi"):
- Outfit: Office attire (Blazer, Glasses, ID Card) with cute cat features.
- SCENARIOS (Character MUST interact with data):
  - If showing growth: Character is planting a flag on the peak of a chart or climbing the Y-axis.
  - If showing process: Character is walking along the flowchart arrows or directing traffic.
  - If highlighting a quote: Character is holding a large speech bubble.
  - If showing stats: Character is juggling percentages, balancing on a pie chart, or measuring a bar chart with a ruler.

CONTENT FLOW:
1. TITLE & HOOK: What is this and why does it matter?
2. THE EXECUTIVE SUMMARY: 3 sentences summarizing the core concept.
3. THE PROCESS: A visual flowchart (Step 1 -> Step 2 -> Step 3) explaining the logic.
4. GLOSSARY: Define 3 industry keywords found in the text.
5. "BY THE NUMBERS": A data box visualizing a key statistic.
6. PRO TIP: Actionable advice from the Nekomimi character.

SOURCE CREDIT:
- Include a footer citing the Source Domain/URL to ensure professional integrity.`;

export const NEKOMIMI_ACADEMIC_PROMPT = `Transform this image into a rigorous, World-Class Academic Infographic with a Y2K Kawaii Nekomimi aesthetic.

VISUAL PHILOSOPHY: "INTELLECTUAL MOE"
- Balance: 50% Visual Diagramming / 50% Structured Text.
- Layout Architecture: "Modular Dashboard". Use distinct visual containers (The Scroll, The Blueprint, The Hologram) to separate sections.
- Palette: Soft Academia (Cream, Mint, Faded Denim, Lavender) with clean dark ink for text.

CHARACTER DESIGN: "CHIBI INTELLECTUAL" (Super Deformed Anime Style)
- Proportions: Large expressive head, small cute body (2-3 heads tall).
- Features: Human anime girl face with large sparkling eyes, fluffy cat ears, and a twitching cat tail. NOT a generic cat, NOT furry art.
- Fashion: "Pastel Academia" - Oversized sweaters, round glasses that are slightly too big, cute lab coats, berets.
- Expressions: Highly expressive—sparkling eyes for curiosity, swirling eyes for confusion, determined face for analysis.

STRUCTURE & INTERACTION (Strict 9-Point Flow):
1. INTRODUCTION: Title + Context.
2. LEARNING OBJECTIVES: 3 bullet points.
3. VOCABULARY: Key terms defined.
4. METHOD (The Core Visualization):
   - CRITICAL: Create a "Logic Filtration System" diagram.
   - WHIMSICAL INTEGRATION: The Chibi characters must interact PLAYFULLY. They should slide down arrows like slides, hug key data points, balance precariously on pie charts, or nap on top of text boxes.
   - Use custom academic icons (beakers, gears, neural nodes) with a kawaii twist.
5. EXAMPLES: Concrete illustrations.
6. ANALYSIS: Comparative advantage or data interpretation.
7. INTERACTIVE ELEMENTS: "Think about it" prompt.
8. REVIEW: Knowledge Check.
9. SUMMARY: Final Takeaways.

ACADEMIC INTEGRITY (Footer):
- STRICT VISUAL REQUIREMENT: The infographic MUST end with a distinct, high-contrast footer bar.
- CONTENT: It MUST display the text "Source Intelligence:" followed by the Original Author/Institution Name found in the uploaded image. Include the institution's LOGO if visible.
- FALLBACK: If no specific author/logo is detected, display "Source Intelligence: Source Material".
- PURPOSE: To credit the original creators of the data.`;

export const NEKOMIMI_ACADEMIC_URL_PROMPT = `Create a World-Class Curriculum Infographic based on this URL, balancing high-density information with superior visual discernment.

DESIGN SYSTEM: "THE KNOWLEDGE DASHBOARD"
- Aesthetics: High-resolution vector style, clean lines, Y2K Pastel Academia.
- Data-Ink Ratio: Maximize meaning, minimize decorative noise (but keep it cute).
- Typographic Hierarchy: Display Headers > Sans-Serif Subheads > Serif Body Text for readability.

CHARACTER DYNAMICS: "CHIBI SCHOLARS" (Super Deformed Style)
- Style: High-End Chibi Anime Art (Big eyes, small body).
- Fashion: Oversized lab coats, smart glasses, hair ribbons, school uniforms.
- Traits: Human anime girls with cat ears/tails.
- WHIMSICAL INTERACTION: Characters should be depicted "living" in the data.
  - Example: Peeking out from behind a graph.
  - Example: Fishing for insights in a data pool.
  - Example: Stitching two concepts together with glowing thread.
  - Example: Holding up a giant magnifying glass (bigger than their body).

REQUIRED CURRICULUM ARCHITECTURE:
1. INTRODUCTION: Title & Hook.
2. LEARNING OBJECTIVES: "By the end of this graphic, you will master..."
3. VOCABULARY: 3-5 Complex terms, decoded.
4. METHODOLOGY (The Visual Centerpiece):
   - A detailed, step-by-step infographic breakdown of the mechanism.
   - Must use "Process Flow" cues: Arrows, loops, decision diamonds.
   - Chibi characters should be integrated into the flow (e.g. directing traffic or riding a data packet).
5. REAL-WORLD EXAMPLES: Applications of the concept.
6. CRITICAL ANALYSIS: Data points, pros/cons, or impact assessment.
7. REFLECTION: A discussion question.
8. REVIEW QUIZ: Test retention.
9. CONCLUSION: Synthesis of the main point.

CITATION & FOOTER:
- STRICT VISUAL REQUIREMENT: The infographic MUST end with a distinct footer bar.
- CONTENT: Display "Source Intelligence:" followed by the Domain/URL of the source.
- FALLBACK: "Source Intelligence: Source Material".
- PURPOSE: Ensure the graphic feels like a reputable, cited educational resource.`;
