import { GoogleGenAI } from "@google/genai";
import { extractColors } from "./colorExtractor";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function analyzeTypography(file: File) {
  const bytes = await file.arrayBuffer();

  const base64Image = Buffer.from(bytes).toString("base64");

  const response = await ai.models.generateContent({
    model: "models/gemini-3.1-flash-lite",

    contents: [
      {
        role: "user",
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Image,
            },
          },
          {
            text: `
You are PixelLens.

Analyze ONLY the typography visible in this UI screenshot.

Return ONLY valid JSON.

Schema:

{
  "typography":[
    {
      "text":"",
      "font":{
        "family":"",
        "weight":"",
        "style":"",
        "size":0
      }
    }
  ]
}

Rules:

1. Detect every visible text separately.
2. Never merge multiple texts.
3. Ignore guides and annotations.
4. Font family must contain only the family name.
5. Weight must be one of:
Regular
Medium
SemiBold
Bold
6. Style must be:
Normal
Italic
7. Font size must be integer only.
8. Return ONLY JSON.
9. No markdown.
10. No explanations.
`,
          },
        ],
      },
    ],
  });

  const text = response.text ?? "";

  const cleanText = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    const typography = JSON.parse(cleanText);

    const colors = await extractColors(file);

    return {
      typography: typography.typography,
      colors,
    };
  } catch (err) {
    console.error(cleanText);
    throw new Error("Gemini returned invalid JSON.");
  }
}
