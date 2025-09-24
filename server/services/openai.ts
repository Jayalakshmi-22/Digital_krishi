import OpenAI from "openai";
import { createReadStream } from "fs";
import { writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

export interface ChatResponse {
  message: string;
  language: string;
  recommendations?: any[];
}

export interface DiseaseDetectionResult {
  disease: string;
  confidence: number;
  description: string;
  treatments: string[];
  prevention: string[];
  severity: 'low' | 'medium' | 'high';
}

export interface CropAdvisoryResult {
  recommendations: string[];
  actions: string[];
  warnings: string[];
  optimal_conditions: any;
}

export async function processVoiceInput(audioBuffer: Buffer, language: string = "en"): Promise<string> {
  try {
    // Save audio buffer to temporary file
    const tempFilePath = path.join('/tmp', `audio_${randomUUID()}.wav`);
    await writeFile(tempFilePath, audioBuffer);

    const transcription = await openai.audio.transcriptions.create({
      file: createReadStream(tempFilePath),
      model: "whisper-1",
      language: language === "en" ? undefined : language, // Whisper auto-detects if not specified
    });

    return transcription.text;
  } catch (error) {
    throw new Error(`Voice transcription failed: ${error.message}`);
  }
}

export async function generateTextToSpeech(text: string, language: string = "en"): Promise<Buffer> {
  try {
    const response = await openai.audio.speech.create({
      model: "tts-1",
      voice: "alloy",
      input: text,
    });

    return Buffer.from(await response.arrayBuffer());
  } catch (error) {
    throw new Error(`Text-to-speech generation failed: ${error.message}`);
  }
}

export async function processChat(
  message: string, 
  language: string = "en", 
  userContext: any = {}
): Promise<ChatResponse> {
  try {
    const systemPrompt = `You are a Digital Krishi Officer, an AI agricultural assistant helping farmers. 
    Respond in ${language} language. Provide practical, actionable advice for farming, crop management, 
    weather planning, pest control, and agricultural best practices. Keep responses concise and farmer-friendly.
    If asked about government schemes, provide accurate information for Indian agricultural programs.
    
    User context: ${JSON.stringify(userContext)}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content);
    
    return {
      message: result.message || result.response || response.choices[0].message.content,
      language,
      recommendations: result.recommendations || []
    };
  } catch (error) {
    throw new Error(`Chat processing failed: ${error.message}`);
  }
}

export async function detectPlantDisease(
  imageBase64: string, 
  language: string = "en"
): Promise<DiseaseDetectionResult> {
  try {
    const prompt = `Analyze this plant image for diseases, pests, or health issues. 
    Respond in ${language} language with a JSON object containing:
    {
      "disease": "disease name or 'healthy' if no issues",
      "confidence": confidence_score_0_to_1,
      "description": "detailed description of the condition",
      "treatments": ["treatment1", "treatment2"],
      "prevention": ["prevention1", "prevention2"],
      "severity": "low|medium|high"
    }`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${imageBase64}`
              }
            }
          ],
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 2048,
    });

    const result = JSON.parse(response.choices[0].message.content);
    
    return {
      disease: result.disease,
      confidence: Math.max(0, Math.min(1, result.confidence)),
      description: result.description,
      treatments: result.treatments || [],
      prevention: result.prevention || [],
      severity: result.severity || 'medium'
    };
  } catch (error) {
    throw new Error(`Plant disease detection failed: ${error.message}`);
  }
}

export async function generateCropAdvisory(
  cropData: any,
  weatherData: any,
  language: string = "en"
): Promise<CropAdvisoryResult> {
  try {
    const prompt = `As an agricultural expert, provide crop advisory for the following data:
    Crop: ${JSON.stringify(cropData)}
    Weather: ${JSON.stringify(weatherData)}
    
    Respond in ${language} language with a JSON object containing:
    {
      "recommendations": ["recommendation1", "recommendation2"],
      "actions": ["action1", "action2"],
      "warnings": ["warning1", "warning2"],
      "optimal_conditions": {
        "water": "water requirements",
        "fertilizer": "fertilizer needs",
        "pest_monitoring": "pest watch details"
      }
    }`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content);
    
    return {
      recommendations: result.recommendations || [],
      actions: result.actions || [],
      warnings: result.warnings || [],
      optimal_conditions: result.optimal_conditions || {}
    };
  } catch (error) {
    throw new Error(`Crop advisory generation failed: ${error.message}`);
  }
}

export async function analyzeFinancialData(
  financialRecords: any[],
  language: string = "en"
): Promise<any> {
  try {
    const prompt = `Analyze the following agricultural financial data and provide insights:
    ${JSON.stringify(financialRecords)}
    
    Respond in ${language} language with a JSON object containing financial analysis, 
    profit/loss breakdown, recommendations for cost optimization, and investment suggestions.`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" },
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    throw new Error(`Financial analysis failed: ${error.message}`);
  }
}
