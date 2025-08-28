import {
  users,
  habits,
  journalEntries,
  focusSessions,
  wellnessLogs,
  habitCompletions,
  achievements,
  challenges,
  challengeParticipations,
  analyticsSummaries,
  type User,
  type UpsertUser,
  type Habit,
  type InsertHabit,
  type JournalEntry,
  type InsertJournalEntry,
  type FocusSession,
  type InsertFocusSession,
  type WellnessLog,
  type InsertWellnessLog,
  type HabitCompletion,
  type InsertHabitCompletion,
  type Achievement,
  type Challenge,
  type InsertChallenge,
  type ChallengeParticipation,
  type InsertChallengeParticipation,
  type AnalyticsSummary,
  type InsertAnalyticsSummary,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, gte, lte, sql, and } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Habit operations
  getUserHabits(userId: string): Promise<Habit[]>;
  createHabit(habit: InsertHabit): Promise<Habit>;
  updateHabit(id: string, habit: Partial<InsertHabit>): Promise<Habit>;
  deleteHabit(id: string): Promise<void>;
  completeHabit(completion: InsertHabitCompletion): Promise<HabitCompletion>;
  getHabitCompletions(habitId: string, startDate: Date, endDate: Date): Promise<HabitCompletion[]>;

  // Journal operations
  getUserJournalEntries(userId: string, limit?: number): Promise<JournalEntry[]>;
  createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry>;
  updateJournalEntry(id: string, entry: Partial<InsertJournalEntry>): Promise<JournalEntry>;
  deleteJournalEntry(id: string): Promise<void>;

  // Focus session operations
  createFocusSession(session: InsertFocusSession): Promise<FocusSession>;
  updateFocusSession(id: string, session: Partial<FocusSession>): Promise<FocusSession>;
  getUserFocusSessions(userId: string, date?: Date): Promise<FocusSession[]>;

  // Wellness operations
  createWellnessLog(log: InsertWellnessLog): Promise<WellnessLog>;
  getUserWellnessLogs(userId: string, type?: string, startDate?: Date, endDate?: Date): Promise<WellnessLog[]>;

  // Achievement operations
  getUserAchievements(userId: string): Promise<Achievement[]>;
  createAchievement(achievement: Omit<Achievement, 'id' | 'earnedAt'>): Promise<Achievement>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Habit operations
  async getUserHabits(userId: string): Promise<Habit[]> {
    return await db.select().from(habits).where(eq(habits.userId, userId)).orderBy(desc(habits.createdAt));
  }

  async createHabit(habit: InsertHabit): Promise<Habit> {
    const [newHabit] = await db.insert(habits).values(habit).returning();
    return newHabit;
  }

  async updateHabit(id: string, habit: Partial<InsertHabit>): Promise<Habit> {
    const [updatedHabit] = await db
      .update(habits)
      .set({ ...habit, updatedAt: new Date() })
      .where(eq(habits.id, id))
      .returning();
    return updatedHabit;
  }

  async deleteHabit(id: string): Promise<void> {
    await db.delete(habits).where(eq(habits.id, id));
  }

  async completeHabit(completion: InsertHabitCompletion): Promise<HabitCompletion> {
    const [newCompletion] = await db.insert(habitCompletions).values(completion).returning();
    
    // Update habit streak and completion rate
    const habit = await db.select().from(habits).where(eq(habits.id, completion.habitId!)).limit(1);
    if (habit.length > 0) {
      const currentHabit = habit[0];
      const newStreak = (currentHabit.currentStreak || 0) + 1;
      const longestStreak = Math.max(currentHabit.longestStreak || 0, newStreak);
      
      await db
        .update(habits)
        .set({
          currentStreak: newStreak,
          longestStreak: longestStreak,
          updatedAt: new Date(),
        })
        .where(eq(habits.id, completion.habitId!));
    }

    return newCompletion;
  }

  async getHabitCompletions(habitId: string, startDate: Date, endDate: Date): Promise<HabitCompletion[]> {
    return await db
      .select()
      .from(habitCompletions)
      .where(
        sql`${habitCompletions.habitId} = ${habitId} AND ${habitCompletions.completedAt} >= ${startDate} AND ${habitCompletions.completedAt} <= ${endDate}`
      )
      .orderBy(desc(habitCompletions.completedAt));
  }

  // Journal operations
  async getUserJournalEntries(userId: string, limit = 50): Promise<JournalEntry[]> {
    return await db
      .select()
      .from(journalEntries)
      .where(eq(journalEntries.userId, userId))
      .orderBy(desc(journalEntries.createdAt))
      .limit(limit);
  }

  async createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry> {
    const [newEntry] = await db.insert(journalEntries).values(entry).returning();
    return newEntry;
  }

  async updateJournalEntry(id: string, entry: Partial<InsertJournalEntry>): Promise<JournalEntry> {
    const [updatedEntry] = await db
      .update(journalEntries)
      .set({ ...entry, updatedAt: new Date() })
      .where(eq(journalEntries.id, id))
      .returning();
    return updatedEntry;
  }

  async deleteJournalEntry(id: string): Promise<void> {
    await db.delete(journalEntries).where(eq(journalEntries.id, id));
  }

  // Focus session operations
  async createFocusSession(session: InsertFocusSession): Promise<FocusSession> {
    const [newSession] = await db.insert(focusSessions).values(session).returning();
    return newSession;
  }

  async updateFocusSession(id: string, session: Partial<FocusSession>): Promise<FocusSession> {
    const [updatedSession] = await db
      .update(focusSessions)
      .set(session)
      .where(eq(focusSessions.id, id))
      .returning();
    return updatedSession;
  }

  async getUserFocusSessions(userId: string, date?: Date): Promise<FocusSession[]> {
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      
      return await db
        .select()
        .from(focusSessions)
        .where(
          sql`${focusSessions.userId} = ${userId} AND ${focusSessions.startedAt} >= ${startOfDay} AND ${focusSessions.startedAt} <= ${endOfDay}`
        )
        .orderBy(desc(focusSessions.startedAt));
    }
    
    return await db
      .select()
      .from(focusSessions)
      .where(eq(focusSessions.userId, userId))
      .orderBy(desc(focusSessions.startedAt));
  }

  // Wellness operations
  async createWellnessLog(log: InsertWellnessLog): Promise<WellnessLog> {
    const [newLog] = await db.insert(wellnessLogs).values(log).returning();
    return newLog;
  }

  async getUserWellnessLogs(
    userId: string,
    type?: string,
    startDate?: Date,
    endDate?: Date
  ): Promise<WellnessLog[]> {
    let conditions = [eq(wellnessLogs.userId, userId)];
    
    if (type) {
      conditions.push(eq(wellnessLogs.type, type));
    }
    
    if (startDate && endDate) {
      conditions.push(gte(wellnessLogs.loggedAt, startDate));
      conditions.push(lte(wellnessLogs.loggedAt, endDate));
    }
    
    return await db
      .select()
      .from(wellnessLogs)
      .where(and(...conditions))
      .orderBy(desc(wellnessLogs.loggedAt));
  }

  // Achievement operations
  async getUserAchievements(userId: string): Promise<Achievement[]> {
    return await db
      .select()
      .from(achievements)
      .where(eq(achievements.userId, userId))
      .orderBy(desc(achievements.earnedAt));
  }

  async createAchievement(achievement: Omit<Achievement, 'id' | 'earnedAt'>): Promise<Achievement> {
    const [newAchievement] = await db
      .insert(achievements)
      .values({ ...achievement, earnedAt: new Date() } as any)
      .returning();
    return newAchievement;
  }

  // Challenge operations
  async getAllChallenges(): Promise<Challenge[]> {
    return await db.select().from(challenges);
  }

  async createChallenge(challengeData: InsertChallenge): Promise<Challenge> {
    const [challenge] = await db
      .insert(challenges)
      .values(challengeData)
      .returning();
    return challenge;
  }

  async getUserChallengeParticipations(userId: string): Promise<ChallengeParticipation[]> {
    return await db
      .select()
      .from(challengeParticipations)
      .where(eq(challengeParticipations.userId, userId));
  }

  async joinChallenge(userId: string, challengeId: string): Promise<ChallengeParticipation> {
    const [participation] = await db
      .insert(challengeParticipations)
      .values({
        userId,
        challengeId,
        progress: 0,
        completed: false,
      })
      .returning();
    return participation;
  }

  // Analytics operations
  async getAnalyticsSummary(userId: string): Promise<AnalyticsSummary | undefined> {
    const [summary] = await db
      .select()
      .from(analyticsSummaries)
      .where(eq(analyticsSummaries.userId, userId));
    return summary;
  }

  async createAnalyticsSummary(summaryData: InsertAnalyticsSummary): Promise<AnalyticsSummary> {
    const [summary] = await db
      .insert(analyticsSummaries)
      .values(summaryData)
      .returning();
    return summary;
  }
}

export const storage = new DatabaseStorage();
