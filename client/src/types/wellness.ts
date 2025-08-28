export interface DashboardStats {
  currentStreak: number;
  habitsToday: string;
  focusTime: string;
  completedSessions: number;
  totalHabits: number;
  level: string;
}

export interface MoodEntry {
  id: string;
  mood: number;
  moodEmoji: string;
  createdAt: Date;
}

export interface WellnessMetric {
  type: "water" | "sleep" | "exercise" | "weight";
  value: number;
  unit: string;
  target?: number;
}

export interface HabitStreak {
  date: string;
  completed: boolean;
}

export interface TimerState {
  timeLeft: number;
  isRunning: boolean;
  sessionType: "focus" | "break" | "long_break";
  totalTime: number;
}
