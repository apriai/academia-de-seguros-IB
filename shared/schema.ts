import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const categories = pgTable("categories", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  color: text("color").notNull(),
  cardCount: integer("card_count").notNull().default(0),
});

export const flashcards = pgTable("flashcards", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  categoryId: integer("category_id").notNull().references(() => categories.id),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  hint: text("hint"),
});

export const quizAttempts = pgTable("quiz_attempts", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  categoryId: integer("category_id").notNull().references(() => categories.id),
  totalQuestions: integer("total_questions").notNull(),
  correctAnswers: integer("correct_answers").notNull(),
  playerName: text("player_name"),
  completedAt: timestamp("completed_at").notNull().defaultNow(),
});

export const studyProgress = pgTable("study_progress", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  flashcardId: integer("flashcard_id").notNull().references(() => flashcards.id),
  known: boolean("known").notNull().default(false),
  lastStudied: timestamp("last_studied").notNull().defaultNow(),
});

export const knowledgeBaseResources = pgTable("knowledge_base_resources", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  fileName: text("file_name").notNull(),
  fileType: text("file_type").notNull(),
  fileSize: integer("file_size").notNull(),
  objectPath: text("object_path").notNull(),
  categoryTag: text("category_tag"),
  uploadedAt: timestamp("uploaded_at").notNull().defaultNow(),
});

export const insertCategorySchema = createInsertSchema(categories).omit({ id: true });
export const insertFlashcardSchema = createInsertSchema(flashcards).omit({ id: true });
export const insertQuizAttemptSchema = createInsertSchema(quizAttempts).omit({ id: true, completedAt: true });
export const insertStudyProgressSchema = createInsertSchema(studyProgress).omit({ id: true, lastStudied: true });

export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Flashcard = typeof flashcards.$inferSelect;
export type InsertFlashcard = z.infer<typeof insertFlashcardSchema>;
export type QuizAttempt = typeof quizAttempts.$inferSelect;
export type InsertQuizAttempt = z.infer<typeof insertQuizAttemptSchema>;
export type StudyProgress = typeof studyProgress.$inferSelect;
export type InsertStudyProgress = z.infer<typeof insertStudyProgressSchema>;
export const insertKnowledgeBaseResourceSchema = createInsertSchema(knowledgeBaseResources).omit({ id: true, uploadedAt: true });
export type KnowledgeBaseResource = typeof knowledgeBaseResources.$inferSelect;
export type InsertKnowledgeBaseResource = z.infer<typeof insertKnowledgeBaseResourceSchema>;
