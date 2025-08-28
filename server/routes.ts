import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertHabitSchema, insertJournalEntrySchema, insertFocusSessionSchema, insertWellnessLogSchema, insertHabitCompletionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Habit routes
  app.get("/api/habits", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const habits = await storage.getUserHabits(userId);
      res.json(habits);
    } catch (error) {
      console.error("Error fetching habits:", error);
      res.status(500).json({ message: "Failed to fetch habits" });
    }
  });

  app.post("/api/habits", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const habitData = insertHabitSchema.parse({ ...req.body, userId });
      const habit = await storage.createHabit(habitData);
      res.json(habit);
    } catch (error) {
      console.error("Error creating habit:", error);
      res.status(500).json({ message: "Failed to create habit" });
    }
  });

  app.put("/api/habits/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const habitData = insertHabitSchema.partial().parse(req.body);
      const habit = await storage.updateHabit(id, habitData);
      res.json(habit);
    } catch (error) {
      console.error("Error updating habit:", error);
      res.status(500).json({ message: "Failed to update habit" });
    }
  });

  app.delete("/api/habits/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      await storage.deleteHabit(id);
      res.json({ message: "Habit deleted successfully" });
    } catch (error) {
      console.error("Error deleting habit:", error);
      res.status(500).json({ message: "Failed to delete habit" });
    }
  });

  app.post("/api/habits/:id/complete", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user.claims.sub;
      const completionData = insertHabitCompletionSchema.parse({
        habitId: id,
        userId,
        ...req.body,
      });
      const completion = await storage.completeHabit(completionData);
      res.json(completion);
    } catch (error) {
      console.error("Error completing habit:", error);
      res.status(500).json({ message: "Failed to complete habit" });
    }
  });

  // Journal routes
  app.get("/api/journal", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const entries = await storage.getUserJournalEntries(userId, limit);
      res.json(entries);
    } catch (error) {
      console.error("Error fetching journal entries:", error);
      res.status(500).json({ message: "Failed to fetch journal entries" });
    }
  });

  app.post("/api/journal", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const entryData = insertJournalEntrySchema.parse({ ...req.body, userId });
      const entry = await storage.createJournalEntry(entryData);
      res.json(entry);
    } catch (error) {
      console.error("Error creating journal entry:", error);
      res.status(500).json({ message: "Failed to create journal entry" });
    }
  });

  app.put("/api/journal/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const entryData = insertJournalEntrySchema.partial().parse(req.body);
      const entry = await storage.updateJournalEntry(id, entryData);
      res.json(entry);
    } catch (error) {
      console.error("Error updating journal entry:", error);
      res.status(500).json({ message: "Failed to update journal entry" });
    }
  });

  app.delete("/api/journal/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      await storage.deleteJournalEntry(id);
      res.json({ message: "Journal entry deleted successfully" });
    } catch (error) {
      console.error("Error deleting journal entry:", error);
      res.status(500).json({ message: "Failed to delete journal entry" });
    }
  });

  // Focus session routes
  app.get("/api/focus-sessions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const date = req.query.date ? new Date(req.query.date as string) : undefined;
      const sessions = await storage.getUserFocusSessions(userId, date);
      res.json(sessions);
    } catch (error) {
      console.error("Error fetching focus sessions:", error);
      res.status(500).json({ message: "Failed to fetch focus sessions" });
    }
  });

  app.post("/api/focus-sessions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const sessionData = insertFocusSessionSchema.parse({ ...req.body, userId });
      const session = await storage.createFocusSession(sessionData);
      res.json(session);
    } catch (error) {
      console.error("Error creating focus session:", error);
      res.status(500).json({ message: "Failed to create focus session" });
    }
  });

  app.put("/api/focus-sessions/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const sessionData = z.object({
        completed: z.boolean().optional(),
        completedAt: z.string().transform(str => new Date(str)).optional(),
        notes: z.string().optional(),
      }).parse(req.body);
      
      const session = await storage.updateFocusSession(id, sessionData);
      res.json(session);
    } catch (error) {
      console.error("Error updating focus session:", error);
      res.status(500).json({ message: "Failed to update focus session" });
    }
  });

  // Wellness routes
  app.get("/api/wellness", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { type, startDate, endDate } = req.query;
      
      const start = startDate ? new Date(startDate as string) : undefined;
      const end = endDate ? new Date(endDate as string) : undefined;
      
      const logs = await storage.getUserWellnessLogs(userId, type as string, start, end);
      res.json(logs);
    } catch (error) {
      console.error("Error fetching wellness logs:", error);
      res.status(500).json({ message: "Failed to fetch wellness logs" });
    }
  });

  app.post("/api/wellness", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const logData = insertWellnessLogSchema.parse({ ...req.body, userId });
      const log = await storage.createWellnessLog(logData);
      res.json(log);
    } catch (error) {
      console.error("Error creating wellness log:", error);
      res.status(500).json({ message: "Failed to create wellness log" });
    }
  });

  // Achievements routes
  app.get("/api/achievements", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const achievements = await storage.getUserAchievements(userId);
      res.json(achievements);
    } catch (error) {
      console.error("Error fetching achievements:", error);
      res.status(500).json({ message: "Failed to fetch achievements" });
    }
  });

  // Dashboard stats endpoint
  app.get("/api/dashboard/stats", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      // Get today's date range
      const today = new Date();
      const startOfDay = new Date(today);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(today);
      endOfDay.setHours(23, 59, 59, 999);
      
      // Get today's focus sessions
      const focusSessions = await storage.getUserFocusSessions(userId, today);
      const completedSessions = focusSessions.filter(s => s.completed);
      const totalFocusTime = completedSessions.reduce((total, session) => total + (session.duration || 0), 0);
      
      // Get today's habit completions
      const habits = await storage.getUserHabits(userId);
      const todayCompletions = await Promise.all(
        habits.map(habit => storage.getHabitCompletions(habit.id, startOfDay, endOfDay))
      );
      const completedHabitsToday = todayCompletions.filter(completions => completions.length > 0).length;
      
      const stats = {
        currentStreak: user?.currentStreak || 0,
        habitsToday: `${completedHabitsToday}/${habits.length}`,
        focusTime: `${Math.floor(totalFocusTime / 60)}h ${totalFocusTime % 60}m`,
        completedSessions: completedSessions.length,
        totalHabits: habits.length,
        level: user?.level || "Bronze",
      };
      
      res.json(stats);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Challenge routes
  app.get("/api/challenges", async (req, res) => {
    try {
      const challenges = await storage.getAllChallenges();
      res.json(challenges);
    } catch (error) {
      console.error("Error fetching challenges:", error);
      res.status(500).json({ message: "Failed to fetch challenges" });
    }
  });

  app.get("/api/challenges/my-participations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const participations = await storage.getUserChallengeParticipations(userId);
      res.json(participations);
    } catch (error) {
      console.error("Error fetching challenge participations:", error);
      res.status(500).json({ message: "Failed to fetch challenge participations" });
    }
  });

  app.post("/api/challenges/:id/join", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id: challengeId } = req.params;
      const participation = await storage.joinChallenge(userId, challengeId);
      res.json(participation);
    } catch (error) {
      console.error("Error joining challenge:", error);
      res.status(500).json({ message: "Failed to join challenge" });
    }
  });

  // Analytics routes
  app.get("/api/analytics", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const analytics = await storage.getAnalyticsSummary(userId);
      res.json(analytics || {});
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  app.get("/api/analytics/recommendations", isAuthenticated, async (req: any, res) => {
    try {
      // Mock recommendations for now
      const recommendations = [
        {
          title: "Optimize Morning Routine",
          description: "Consider adding a 10-minute meditation to boost your focus score.",
          priority: "high",
          action: "Try Now"
        },
        {
          title: "Evening Wind-down",
          description: "Your sleep quality could improve with a digital sunset routine.",
          priority: "medium",
          action: "Learn More"
        }
      ];
      res.json(recommendations);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
      res.status(500).json({ message: "Failed to fetch recommendations" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
