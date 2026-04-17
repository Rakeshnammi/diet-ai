import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { image, textInput, goal, activityLevel, weight } = body;

    if (!image && !textInput) {
      return NextResponse.json({ error: "Image or text data is required" }, { status: 400 });
    }

    const systemInstruction = `
      You are an expert AI Nutritionist. 
      Analyze the provided meal (from the image OR the text).
      Respond ONLY with a raw, valid JSON object (no markdown, no backticks).
      The JSON MUST strictly follow this schema:
      {
        "id": "generate an id",
        "status": "success",
        "totalCalories": Number,
        "items": [
          { "name": String, "confidence": Number (0 to 1), "portion": String, "calories": Number }
        ],
        "macros": {
          "protein": Number,
          "carbs": Number,
          "fats": Number
        },
        "vitamins": [String],
        "suggestions": [String]
      }
      If the user provides context like their weight (${weight}), activity (${activityLevel}), or goal (${goal}), personalize the suggestions array based on that! Keep suggestions short and actionable.
    `;

    const contents: any[] = [{ role: "user", parts: [] }];

    if (image) {
      // image refers to base64 string
      const base64Data = image.split(",")[1];
      const mimeType = image.split(";")[0].split(":")[1];
      
      contents[0].parts.push({
        inlineData: {
          data: base64Data,
          mimeType: mimeType
        }
      });
      contents[0].parts.push({ text: "What food is in this image? Provide strict JSON." });
    } else if (textInput) {
      contents[0].parts.push({ text: `Analyze this meal/food: ${textInput}. Provide strict JSON.` });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.2,
      }
    });

    const outputText = response.text || "";
    // Clean potential markdown formatting
    const cleanedOutput = outputText.replace(/```json/g, "").replace(/```/g, "").trim();
    
    let parsedData;
    try {
      parsedData = JSON.parse(cleanedOutput);
    } catch (e) {
      console.error("JSON Parsing Error from LLM Output:", cleanedOutput);
      throw new Error("Failed to parse LLM Response");
    }

    return NextResponse.json(parsedData);
  } catch (error: any) {
    console.error("Inference Error:", error);
    return NextResponse.json({ error: error.message || "Failed to process input with Gemini" }, { status: 500 });
  }
}
