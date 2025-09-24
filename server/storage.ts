import { 
  type User, 
  type InsertUser, 
  type ChatMessage, 
  type InsertChatMessage,
  type DiseaseDetection,
  type InsertDiseaseDetection,
  type CropData,
  type InsertCropData,
  type FinancialRecord,
  type InsertFinancialRecord
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserLanguage(id: string, language: string): Promise<User | undefined>;
  getUserContext(id: string): Promise<any>;

  // Chat methods
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatHistory(userId: string, limit?: number, language?: string): Promise<ChatMessage[]>;

  // Disease detection methods
  createDiseaseDetection(detection: InsertDiseaseDetection): Promise<DiseaseDetection>;
  getUserDetections(userId: string): Promise<DiseaseDetection[]>;

  // Crop data methods
  createCropData(crop: InsertCropData): Promise<CropData>;
  getUserCrops(userId: string): Promise<CropData[]>;
  updateCropData(id: string, updates: Partial<CropData>): Promise<CropData | undefined>;

  // Financial methods
  createFinancialRecord(record: InsertFinancialRecord): Promise<FinancialRecord>;
  getFinancialRecords(userId: string, type?: string, startDate?: string, endDate?: string): Promise<FinancialRecord[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private chatMessages: Map<string, ChatMessage>;
  private diseaseDetections: Map<string, DiseaseDetection>;
  private cropData: Map<string, CropData>;
  private financialRecords: Map<string, FinancialRecord>;

  constructor() {
    this.users = new Map();
    this.chatMessages = new Map();
    this.diseaseDetections = new Map();
    this.cropData = new Map();
    this.financialRecords = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserLanguage(id: string, language: string): Promise<User | undefined> {
    const user = this.users.get(id);
    if (user) {
      user.preferredLanguage = language;
      this.users.set(id, user);
      return user;
    }
    return undefined;
  }

  async getUserContext(id: string): Promise<any> {
    const user = this.users.get(id);
    const crops = Array.from(this.cropData.values()).filter(crop => crop.userId === id);
    const recentDetections = Array.from(this.diseaseDetections.values())
      .filter(detection => detection.userId === id)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 5);

    return {
      user,
      crops,
      recentDetections,
      totalCrops: crops.length,
      location: user?.location
    };
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const chatMessage: ChatMessage = {
      ...message,
      id,
      timestamp: new Date()
    };
    this.chatMessages.set(id, chatMessage);
    return chatMessage;
  }

  async getChatHistory(userId: string, limit: number = 50, language?: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(msg => msg.userId === userId && (!language || msg.language === language))
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }

  async createDiseaseDetection(detection: InsertDiseaseDetection): Promise<DiseaseDetection> {
    const id = randomUUID();
    const diseaseDetection: DiseaseDetection = {
      ...detection,
      id,
      timestamp: new Date()
    };
    this.diseaseDetections.set(id, diseaseDetection);
    return diseaseDetection;
  }

  async getUserDetections(userId: string): Promise<DiseaseDetection[]> {
    return Array.from(this.diseaseDetections.values())
      .filter(detection => detection.userId === userId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async createCropData(crop: InsertCropData): Promise<CropData> {
    const id = randomUUID();
    const cropData: CropData = {
      ...crop,
      id,
      status: "active"
    };
    this.cropData.set(id, cropData);
    return cropData;
  }

  async getUserCrops(userId: string): Promise<CropData[]> {
    return Array.from(this.cropData.values())
      .filter(crop => crop.userId === userId);
  }

  async updateCropData(id: string, updates: Partial<CropData>): Promise<CropData | undefined> {
    const crop = this.cropData.get(id);
    if (crop) {
      const updatedCrop = { ...crop, ...updates };
      this.cropData.set(id, updatedCrop);
      return updatedCrop;
    }
    return undefined;
  }

  async createFinancialRecord(record: InsertFinancialRecord): Promise<FinancialRecord> {
    const id = randomUUID();
    const financialRecord: FinancialRecord = {
      ...record,
      id,
      date: record.date || new Date()
    };
    this.financialRecords.set(id, financialRecord);
    return financialRecord;
  }

  async getFinancialRecords(
    userId: string, 
    type?: string, 
    startDate?: string, 
    endDate?: string
  ): Promise<FinancialRecord[]> {
    let records = Array.from(this.financialRecords.values())
      .filter(record => record.userId === userId);

    if (type) {
      records = records.filter(record => record.type === type);
    }

    if (startDate) {
      const start = new Date(startDate);
      records = records.filter(record => new Date(record.date) >= start);
    }

    if (endDate) {
      const end = new Date(endDate);
      records = records.filter(record => new Date(record.date) <= end);
    }

    return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }
}

export const storage = new MemStorage();
