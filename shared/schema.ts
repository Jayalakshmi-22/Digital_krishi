import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, real, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  preferredLanguage: text("preferred_language").default("en"),
  location: text("location"),
  farmSize: real("farm_size"), // in acres
  createdAt: timestamp("created_at").defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  content: text("content").notNull(),
  role: text("role").notNull(), // "user" or "assistant"
  language: text("language").default("en"),
  timestamp: timestamp("timestamp").defaultNow(),
  metadata: jsonb("metadata"), // store additional data like voice transcription, etc.
});

export const diseaseDetections = pgTable("disease_detections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  imageUrl: text("image_url"),
  detectedDisease: text("detected_disease"),
  confidence: real("confidence"),
  recommendations: jsonb("recommendations"),
  language: text("language").default("en"),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const cropData = pgTable("crop_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  cropType: text("crop_type").notNull(),
  fieldName: text("field_name"),
  plantingDate: timestamp("planting_date"),
  expectedHarvest: timestamp("expected_harvest"),
  currentStage: text("current_stage"),
  area: real("area"), // in acres
  status: text("status").default("active"),
  notes: text("notes"),
});

export const financialRecords = pgTable("financial_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  type: text("type").notNull(), // "income", "expense", "loan", "insurance"
  amount: real("amount").notNull(),
  description: text("description"),
  category: text("category"),
  date: timestamp("date").defaultNow(),
  cropId: varchar("crop_id").references(() => cropData.id),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  preferredLanguage: true,
  location: true,
  farmSize: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).pick({
  userId: true,
  content: true,
  role: true,
  language: true,
  metadata: true,
});

export const insertDiseaseDetectionSchema = createInsertSchema(diseaseDetections).pick({
  userId: true,
  imageUrl: true,
  detectedDisease: true,
  confidence: true,
  recommendations: true,
  language: true,
});

export const insertCropDataSchema = createInsertSchema(cropData).pick({
  userId: true,
  cropType: true,
  fieldName: true,
  plantingDate: true,
  expectedHarvest: true,
  currentStage: true,
  area: true,
  notes: true,
});

export const insertFinancialRecordSchema = createInsertSchema(financialRecords).pick({
  userId: true,
  type: true,
  amount: true,
  description: true,
  category: true,
  date: true,
  cropId: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertDiseaseDetection = z.infer<typeof insertDiseaseDetectionSchema>;
export type DiseaseDetection = typeof diseaseDetections.$inferSelect;
export type InsertCropData = z.infer<typeof insertCropDataSchema>;
export type CropData = typeof cropData.$inferSelect;
export type InsertFinancialRecord = z.infer<typeof insertFinancialRecordSchema>;
export type FinancialRecord = typeof financialRecords.$inferSelect;
