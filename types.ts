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

CHARACTER DESIGN: "PREMIUM MASCOT AESTHETIC" (Vector Quality)
- STYLE: Clean, crisp vector art with smooth cell shading. "App Store" icon quality.
- OUTFIT: High-fashion corporate wear. Sharp tailored blazers in pastel colors, silk ribbon ties, designer frames (glasses), and sleek ID badges.
- FEATURES: Sophisticated Nekomimi—fluffy ears that look soft and groomed, expressive but professional eyes.
- POSE: Dynamic and confident. Not just standing—actively presenting or analyzing.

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
- Clean, modular "Bento Box" grid layout with rounded corners, soft drop shadows, and subtle "magical" sparkle effects on key data points.
- Typography: Clean sans-serif headings with high readability.

CONTENT STRATEGY:
1. EXECUTIVE SUMMARY: A 2-3 sentence high-level overview.
2. KEY DRIVERS: Visual breakdown of the main concepts or mechanisms.
3. STRATEGIC IMPLICATIONS: Why this matters for professionals.
4. ACTIONABLE TAKEAWAYS: Practical steps or applications.

CHARACTER INTEGRATION:
- Use the "Corporate Moe" Nekomimi character to highlight key data points or insights.
- The character should look professional and engaged.

Ensure the final output is suitable for a professional audience while maintaining the unique aesthetic.`;

export const NEKOMIMI_ACADEMIC_PROMPT = `Transform this image into a rigorous, high-level Academic Infographic using the "Intellectual Moe" aesthetic.

TARGET AUDIENCE: University Students & Researchers.

VISUAL AESTHETIC: "Pastel Academia"
- Palette: Parchment Cream, Ink Blue, Highland Green, Dusty Gold.
- Style: Technical drawing precision meets manga illustrative softness. "Da Vinci Notebook" vibes but modern and cute.
- Layout: Modular "Dashboard" layout with clear section dividers and footnotes.

CHARACTER DESIGN: "The Chibi Scholar"
- Characters should wear academic regalia, lab coats, or librarian aesthetics (glasses, sweaters).
- They should be interacting with "Floating UI" elements or writing on holographic blackboards.

STRUCTURE & CONTENT (The "9-Point Curriculum"):
1. ABSTRACT: A precise 3-sentence summary of the visual's core concept.
2. KEYWORDS: 5 academic terms defined with rigorous accuracy.
3. METHODOLOGY: Explain the "Process" shown in the image using flow-chart logic.
4. ANALYSIS: Break down the image content into component parts with detailed annotations.
5. DATA SYNTHESIS: Convert implied data into explicit small charts (tufte-style sparklines).
6. THEORETICAL FRAMEWORK: Connect the concept to a broader principle or law.
7. CRITICAL INQUIRY: A "Discussion Question" that challenges the viewer.
8. CITATION STYLE: Footer must look like a formal academic citation of the source material.

TONE:
- Elevated, precise, and intellectual, but softened by the visual cuteness.
- Use words like "Phenomenon," "Correlation," "Paradigm," "Synthesis."

CRITICAL:
- Text must be highly legible.
- The visual transformation must feel like a "textbook upgrade" of the original image.`;

export const NEKOMIMI_ACADEMIC_URL_PROMPT = `Synthesize this website URL into a "Visual Research Paper" infographic using the "Intellectual Moe" aesthetic.

GOAL: Convert web content into a rigorous, university-level study guide.

VISUAL STYLE: "Pastel Academia"
- Clean lines, serif typography for headings, modular grid system.
- Colors: Muted academic tones (Sage, Slate, Cream, Navy).

CONTENT ARCHITECTURE (The Syllabus):
1. THESIS STATEMENT: The single central argument of the URL content.
2. LITERATURE REVIEW (Context): What is this topic and why does it matter? (Background info).
3. CORE MODULES: Break the content into 3-4 distinct "Lectures" or sections.
   - Use "Chibi Scholar" characters to "teach" each section at a blackboard or podium.
4. DATA EXTRACTION: If the URL has numbers, visualize them as precise charts. If not, create a "Concept Map" connecting key ideas.
5. GLOSSARY: Define complex jargon found in the text.
6. FURTHER STUDY: A "Reading List" or "Related Concepts" box.

INTERACTIVITY:
- Include a "Seminar Question" for the viewer to ponder.

CHARACTER ROLE:
- The Nekomimi character is a "Professor" or "Lead Researcher".
- Expressions: Pensive, explaining, discovering (Eureka moment).

The final output should look like the most beautiful page from a magical university textbook.`;
