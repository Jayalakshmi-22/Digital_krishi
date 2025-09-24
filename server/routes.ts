import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  processVoiceInput, 
  generateTextToSpeech, 
  processChat, 
  detectPlantDisease, 
  generateCropAdvisory,
  analyzeFinancialData
} from "./services/openai";
import { translate, detectLanguage } from "./services/i18n";
import multer from "multer";
import { z } from "zod";

// Extend Express Request type to include file
interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Chat endpoints
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, language = "en", userId } = req.body;
      
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      // Get user context for personalized responses
      const userContext = userId ? await storage.getUserContext(userId) : {};
      
      // Process chat with OpenAI
      const response = await processChat(message, language, userContext);
      
      // Store message in database
      if (userId) {
        await storage.createChatMessage({
          userId,
          content: message,
          role: "user",
          language
        });
        
        await storage.createChatMessage({
          userId,
          content: response.message,
          role: "assistant",
          language
        });
      }

      res.json(response);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Voice transcription endpoint
  app.post("/api/voice/transcribe", upload.single("audio"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "Audio file is required" });
      }

      const { language = "en" } = req.body;
      const transcription = await processVoiceInput(req.file.buffer, language);
      
      res.json({ transcription, detectedLanguage: detectLanguage(transcription) });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Text-to-speech endpoint
  app.post("/api/voice/synthesize", async (req, res) => {
    try {
      const { text, language = "en" } = req.body;
      
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      const audioBuffer = await generateTextToSpeech(text, language);
      
      res.set({
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.length
      });
      res.send(audioBuffer);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Disease detection endpoint
  app.post("/api/disease/detect", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "Image file is required" });
      }

      const { language = "en", userId } = req.body;
      const imageBase64 = req.file.buffer.toString('base64');
      
      const detection = await detectPlantDisease(imageBase64, language);
      
      // Store detection result
      if (userId) {
        await storage.createDiseaseDetection({
          userId,
          imageUrl: `data:image/jpeg;base64,${imageBase64.substring(0, 100)}...`, // Store truncated for reference
          detectedDisease: detection.disease,
          confidence: detection.confidence,
          recommendations: {
            treatments: detection.treatments,
            prevention: detection.prevention,
            severity: detection.severity
          },
          language
        });
      }

      res.json(detection);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Crop advisory endpoint
  app.post("/api/crop/advisory", async (req, res) => {
    try {
      const { cropData, weatherData, language = "en", userId } = req.body;
      
      if (!cropData) {
        return res.status(400).json({ error: "Crop data is required" });
      }

      const advisory = await generateCropAdvisory(cropData, weatherData, language);
      
      res.json(advisory);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Financial analysis endpoint
  app.post("/api/finance/analyze", async (req, res) => {
    try {
      const { userId, language = "en" } = req.body;
      
      if (!userId) {
        return res.status(400).json({ error: "User ID is required" });
      }

      const financialRecords = await storage.getFinancialRecords(userId);
      const analysis = await analyzeFinancialData(financialRecords, language);
      
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get user's chat history
  app.get("/api/chat/history/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const { limit = 50, language } = req.query;
      
      const messages = await storage.getChatHistory(userId, Number(limit), language as string);
      
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get crop data for user
  app.get("/api/crops/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const crops = await storage.getUserCrops(userId);
      
      res.json(crops);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Add crop data
  app.post("/api/crops", async (req, res) => {
    try {
      const cropData = req.body;
      const crop = await storage.createCropData(cropData);
      
      res.json(crop);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get financial records
  app.get("/api/finance/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const { type, startDate, endDate } = req.query;
      
      const records = await storage.getFinancialRecords(
        userId, 
        type as string, 
        startDate as string, 
        endDate as string
      );
      
      res.json(records);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Add financial record
  app.post("/api/finance", async (req, res) => {
    try {
      const financialRecord = req.body;
      const record = await storage.createFinancialRecord(financialRecord);
      
      res.json(record);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Translation endpoint
  app.get("/api/translate/:key", async (req, res) => {
    try {
      const { key } = req.params;
      const { language = "en" } = req.query;
      
      const translation = translate(key, language as string);
      
      res.json({ translation, key, language });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Weather data endpoint (mock for now, integrate with real weather API)
  app.get("/api/weather", async (req, res) => {
    try {
      const { location, language = "en" } = req.query;
      
      // Mock weather data - in production, integrate with a weather API
      const weatherData = {
        location: location || "Unknown",
        temperature: 28,
        humidity: 65,
        rainfall: 0,
        windSpeed: 12,
        condition: "sunny",
        forecast: [
          { day: "Today", temp: 28, condition: "sunny", rainfall: 0 },
          { day: "Tomorrow", temp: 26, condition: "cloudy", rainfall: 5 },
          { day: "Day 3", temp: 24, condition: "rainy", rainfall: 15 }
        ]
      };
      
      res.json(weatherData);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Market prices endpoint (mock for now)
  app.get("/api/market/prices", async (req, res) => {
    try {
      const { language = "en" } = req.query;
      
      // Mock market data - in production, integrate with market data API
      const marketData = {
        prices: [
          { crop: "Tomato", price: 2800, change: 5.2, unit: "per quintal" },
          { crop: "Rice", price: 2100, change: 2.1, unit: "per quintal" },
          { crop: "Onion", price: 1500, change: -3.5, unit: "per quintal" },
          { crop: "Wheat", price: 1950, change: 1.8, unit: "per quintal" }
        ],
        lastUpdated: new Date().toISOString()
      };
      
      res.json(marketData);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
