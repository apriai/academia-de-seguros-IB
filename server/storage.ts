import {
  type Category, type InsertCategory,
  type Flashcard, type InsertFlashcard,
  type QuizAttempt, type InsertQuizAttempt,
  type StudyProgress, type InsertStudyProgress,
  type KnowledgeBaseResource, type InsertKnowledgeBaseResource,
  categories, flashcards, quizAttempts, studyProgress, knowledgeBaseResources,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql, count, or, ilike } from "drizzle-orm";

export interface IStorage {
  getCategories(): Promise<Category[]>;
  getCategory(id: number): Promise<Category | undefined>;
  createCategory(cat: InsertCategory): Promise<Category>;

  getFlashcardsByCategory(categoryId: number): Promise<Flashcard[]>;
  getAllFlashcards(): Promise<Flashcard[]>;
  searchFlashcards(query: string, limit?: number): Promise<Array<Flashcard & { categoryName: string }>>;
  getQuizQuestionCounts(): Promise<Record<number, number>>;
  createFlashcard(card: InsertFlashcard): Promise<Flashcard>;

  getQuizAttempts(): Promise<QuizAttempt[]>;
  createQuizAttempt(attempt: InsertQuizAttempt): Promise<QuizAttempt>;

  getStudyProgress(): Promise<StudyProgress[]>;
  upsertStudyProgress(flashcardId: number, known: boolean): Promise<StudyProgress>;
  getStats(): Promise<{
    totalCards: number;
    totalStudied: number;
    totalQuizzes: number;
    knownCards: number;
    categories: Array<{
      categoryId: number;
      knownCards: number;
      studiedCards: number;
      quizAttempts: number;
      bestScore: number | null;
    }>;
  }>;

  getLeaderboard(categoryId: number): Promise<QuizAttempt[]>;
  checkIsTopScore(categoryId: number, score: number): Promise<boolean>;
  updatePlayerName(attemptId: number, playerName: string): Promise<QuizAttempt>;

  getKnowledgeBaseResources(): Promise<KnowledgeBaseResource[]>;
  getKnowledgeBaseResource(id: number): Promise<KnowledgeBaseResource | undefined>;
  createKnowledgeBaseResource(resource: InsertKnowledgeBaseResource): Promise<KnowledgeBaseResource>;
  deleteKnowledgeBaseResource(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getCategories(): Promise<Category[]> {
    return db.select().from(categories);
  }

  async getCategory(id: number): Promise<Category | undefined> {
    const [cat] = await db.select().from(categories).where(eq(categories.id, id));
    return cat;
  }

  async createCategory(cat: InsertCategory): Promise<Category> {
    const [created] = await db.insert(categories).values(cat).returning();
    return created;
  }

  async getFlashcardsByCategory(categoryId: number): Promise<Flashcard[]> {
    return db.select().from(flashcards).where(eq(flashcards.categoryId, categoryId));
  }

  async getAllFlashcards(): Promise<Flashcard[]> {
    return db.select().from(flashcards);
  }

  async searchFlashcards(query: string, limit = 30): Promise<Array<Flashcard & { categoryName: string }>> {
    const term = `%${query.trim()}%`;
    const rows = await db
      .select({
        card: flashcards,
        categoryName: categories.name,
      })
      .from(flashcards)
      .innerJoin(categories, eq(flashcards.categoryId, categories.id))
      .where(
        or(
          ilike(flashcards.question, term),
          ilike(flashcards.answer, term),
          ilike(flashcards.explanation, term),
          ilike(flashcards.hint, term),
        ),
      )
      .limit(limit);
    return rows.map((row) => ({ ...row.card, categoryName: row.categoryName }));
  }

  async getQuizQuestionCounts(): Promise<Record<number, number>> {
    const cards = await db.select({
      categoryId: flashcards.categoryId,
      options: flashcards.options,
      correctIndex: flashcards.correctIndex,
    }).from(flashcards);
    const totals: Record<number, number> = {};
    const quiz: Record<number, number> = {};
    for (const card of cards) {
      totals[card.categoryId] = (totals[card.categoryId] || 0) + 1;
      if (Array.isArray(card.options) && card.options.length >= 2 && typeof card.correctIndex === "number") {
        quiz[card.categoryId] = (quiz[card.categoryId] || 0) + 1;
      }
    }
    const counts: Record<number, number> = {};
    for (const categoryId of Object.keys(totals).map(Number)) {
      counts[categoryId] = quiz[categoryId] || totals[categoryId];
    }
    return counts;
  }

  async createFlashcard(card: InsertFlashcard): Promise<Flashcard> {
    const [created] = await db.insert(flashcards).values(card).returning();
    return created;
  }

  async getQuizAttempts(): Promise<QuizAttempt[]> {
    return db.select().from(quizAttempts).orderBy(desc(quizAttempts.completedAt));
  }

  async createQuizAttempt(attempt: InsertQuizAttempt): Promise<QuizAttempt> {
    const [created] = await db.insert(quizAttempts).values(attempt).returning();
    return created;
  }

  async getStudyProgress(): Promise<StudyProgress[]> {
    return db.select().from(studyProgress);
  }

  async upsertStudyProgress(flashcardId: number, known: boolean): Promise<StudyProgress> {
    const existing = await db.select().from(studyProgress).where(eq(studyProgress.flashcardId, flashcardId));
    if (existing.length > 0) {
      const [updated] = await db.update(studyProgress)
        .set({ known, lastStudied: new Date() })
        .where(eq(studyProgress.flashcardId, flashcardId))
        .returning();
      return updated;
    }
    const [created] = await db.insert(studyProgress).values({ flashcardId, known }).returning();
    return created;
  }

  async getStats() {
    const [cardCount] = await db.select({ count: count() }).from(flashcards);
    const [studiedCount] = await db.select({ count: count() }).from(studyProgress);
    const [quizCount] = await db.select({ count: count() }).from(quizAttempts);
    const [knownCount] = await db.select({ count: count() }).from(studyProgress).where(eq(studyProgress.known, true));

    const cats = await db.select().from(categories);
    const cards = await db.select({
      id: flashcards.id,
      categoryId: flashcards.categoryId,
    }).from(flashcards);
    const progressRows = await db.select().from(studyProgress);
    const attempts = await db.select().from(quizAttempts);

    const progressByCard = new Map(progressRows.map((row) => [row.flashcardId, row]));
    const categoryStats = cats.map((cat) => {
      const catCards = cards.filter((card) => card.categoryId === cat.id);
      let knownCards = 0;
      let studiedCards = 0;
      for (const card of catCards) {
        const progress = progressByCard.get(card.id);
        if (!progress) continue;
        studiedCards += 1;
        if (progress.known) knownCards += 1;
      }
      const catAttempts = attempts.filter((attempt) => attempt.categoryId === cat.id);
      const bestScore = catAttempts.length
        ? Math.max(...catAttempts.map((attempt) => attempt.correctAnswers / attempt.totalQuestions))
        : null;
      return {
        categoryId: cat.id,
        knownCards,
        studiedCards,
        quizAttempts: catAttempts.length,
        bestScore,
      };
    });

    return {
      totalCards: cardCount.count,
      totalStudied: studiedCount.count,
      totalQuizzes: quizCount.count,
      knownCards: knownCount.count,
      categories: categoryStats,
    };
  }
  async getLeaderboard(categoryId: number): Promise<QuizAttempt[]> {
    return db.select().from(quizAttempts)
      .where(eq(quizAttempts.categoryId, categoryId))
      .orderBy(sql`(${quizAttempts.correctAnswers}::float / ${quizAttempts.totalQuestions}::float) DESC`, desc(quizAttempts.completedAt))
      .limit(3);
  }

  async checkIsTopScore(categoryId: number, score: number): Promise<boolean> {
    const top3 = await this.getLeaderboard(categoryId);
    if (top3.length < 3) return true;
    const lowestTopScore = Math.min(...top3.map(a => a.correctAnswers / a.totalQuestions));
    return score >= lowestTopScore;
  }

  async updatePlayerName(attemptId: number, playerName: string): Promise<QuizAttempt> {
    const [updated] = await db.update(quizAttempts)
      .set({ playerName })
      .where(eq(quizAttempts.id, attemptId))
      .returning();
    return updated;
  }

  async getKnowledgeBaseResources(): Promise<KnowledgeBaseResource[]> {
    return db.select().from(knowledgeBaseResources).orderBy(desc(knowledgeBaseResources.uploadedAt));
  }

  async getKnowledgeBaseResource(id: number): Promise<KnowledgeBaseResource | undefined> {
    const [resource] = await db.select().from(knowledgeBaseResources).where(eq(knowledgeBaseResources.id, id));
    return resource;
  }

  async createKnowledgeBaseResource(resource: InsertKnowledgeBaseResource): Promise<KnowledgeBaseResource> {
    const [created] = await db.insert(knowledgeBaseResources).values(resource).returning();
    return created;
  }

  async deleteKnowledgeBaseResource(id: number): Promise<void> {
    await db.delete(knowledgeBaseResources).where(eq(knowledgeBaseResources.id, id));
  }
}

export const storage = new DatabaseStorage();
