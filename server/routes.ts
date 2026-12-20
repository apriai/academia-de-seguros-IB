import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuizAttemptSchema, insertKnowledgeBaseResourceSchema } from "@shared/schema";
import { registerObjectStorageRoutes } from "./replit_integrations/object_storage";

function isAuthDisabled() {
  return process.env.AUTH_DISABLED !== "false";
}

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (isAuthDisabled() || req.session?.role === "user" || req.session?.role === "admin") {
    return next();
  }
  return res.status(401).json({ error: "Not authenticated" });
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (isAuthDisabled() || req.session?.role === "admin") {
    return next();
  }
  return res.status(403).json({ error: "Admin access required" });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  registerObjectStorageRoutes(app);

  app.post("/api/auth/login", (req, res) => {
    const { password } = req.body;
    if (!password || typeof password !== "string") {
      return res.status(400).json({ error: "Password required" });
    }
    const adminPw = process.env.ADMIN_PASSWORD;
    const userPw = process.env.USER_PASSWORD;
    if (adminPw && password === adminPw) {
      req.session.role = "admin";
      return res.json({ role: "admin" });
    }
    if (userPw && password === userPw) {
      req.session.role = "user";
      return res.json({ role: "user" });
    }
    return res.status(401).json({ error: "Incorrect password" });
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  app.get("/api/auth/me", (req, res) => {
    if (isAuthDisabled()) {
      return res.json({ role: "admin", authDisabled: true });
    }
    if (req.session?.role) {
      return res.json({ role: req.session.role });
    }
    return res.status(401).json({ error: "Not authenticated" });
  });

  app.use("/api/uploads", requireAdmin);

  app.use("/api", (req, res, next) => {
    if (req.path.startsWith("/auth/")) return next();
    return requireAuth(req, res, next);
  });

  app.get("/api/categories", async (_req, res) => {
    const cats = await storage.getCategories();
    const quizCounts = await storage.getQuizQuestionCounts();
    res.json(cats.map((cat) => ({ ...cat, quizCount: quizCounts[cat.id] ?? cat.cardCount })));
  });

  app.get("/api/categories/:id", async (req, res) => {
    const cat = await storage.getCategory(parseInt(req.params.id));
    if (!cat) return res.status(404).json({ error: "Category not found" });
    res.json(cat);
  });

  app.get("/api/categories/:id/flashcards", async (req, res) => {
    const cards = await storage.getFlashcardsByCategory(parseInt(req.params.id));
    res.json(cards);
  });

  app.get("/api/flashcards", async (_req, res) => {
    const cards = await storage.getAllFlashcards();
    res.json(cards);
  });

  app.get("/api/search", async (req, res) => {
    const query = typeof req.query.q === "string" ? req.query.q.trim() : "";
    if (query.length < 2) {
      return res.json([]);
    }
    const results = await storage.searchFlashcards(query, 30);
    res.json(results);
  });

  app.get("/api/stats", async (_req, res) => {
    const stats = await storage.getStats();
    res.json(stats);
  });

  app.get("/api/progress", async (_req, res) => {
    const progress = await storage.getStudyProgress();
    res.json(progress);
  });

  app.post("/api/progress", async (req, res) => {
    const { flashcardId, known } = req.body;
    if (typeof flashcardId !== "number" || typeof known !== "boolean") {
      return res.status(400).json({ error: "Invalid request body" });
    }
    const progress = await storage.upsertStudyProgress(flashcardId, known);
    res.json(progress);
  });

  app.get("/api/quiz-attempts", async (_req, res) => {
    const attempts = await storage.getQuizAttempts();
    res.json(attempts);
  });

  app.post("/api/quiz-attempts", async (req, res) => {
    const parsed = insertQuizAttemptSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.message });
    }
    const attempt = await storage.createQuizAttempt(parsed.data);
    const score = attempt.correctAnswers / attempt.totalQuestions;
    const isTopScore = await storage.checkIsTopScore(attempt.categoryId, score);
    res.json({ ...attempt, isTopScore });
  });

  app.get("/api/leaderboard/:categoryId", async (req, res) => {
    const top3 = await storage.getLeaderboard(parseInt(req.params.categoryId));
    res.json(top3);
  });

  app.get("/api/leaderboard", async (_req, res) => {
    const cats = await storage.getCategories();
    const leaderboard: Record<number, any[]> = {};
    for (const cat of cats) {
      leaderboard[cat.id] = await storage.getLeaderboard(cat.id);
    }
    res.json(leaderboard);
  });

  app.post("/api/quiz-attempts/:id/player-name", async (req, res) => {
    const { playerName } = req.body;
    if (!playerName || typeof playerName !== "string" || playerName.trim().length === 0 || playerName.trim().length > 20) {
      return res.status(400).json({ error: "Player name must be 1-20 characters" });
    }
    const updated = await storage.updatePlayerName(parseInt(req.params.id), playerName.trim());
    if (!updated) {
      return res.status(404).json({ error: "Quiz attempt not found" });
    }
    res.json(updated);
  });

  app.get("/api/knowledge-base", async (_req, res) => {
    const resources = await storage.getKnowledgeBaseResources();
    res.json(resources);
  });

  app.get("/api/knowledge-base/resources", async (_req, res) => {
    const resources = await storage.getKnowledgeBaseResources();
    res.json(resources);
  });

  app.get("/api/knowledge-base/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid resource id" });
    }
    const resource = await storage.getKnowledgeBaseResource(id);
    if (!resource) return res.status(404).json({ error: "Resource not found" });
    res.json(resource);
  });

  app.post("/api/knowledge-base", requireAdmin, async (req, res) => {
    const parsed = insertKnowledgeBaseResourceSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.message });
    }
    const resource = await storage.createKnowledgeBaseResource(parsed.data);
    res.json(resource);
  });

  app.delete("/api/knowledge-base/:id", requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid resource id" });
    }
    await storage.deleteKnowledgeBaseResource(id);
    res.json({ success: true });
  });

  return httpServer;
}
