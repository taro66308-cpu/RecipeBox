import { MobileContainer } from "@/components/ui/mobile-container";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { BottomNavigation } from "@/components/ui/bottom-navigation";
import { Button } from "@/components/ui/button";
import { Plus, Check, Dumbbell, Book, Droplets } from "lucide-react";
import { useHabits } from "@/hooks/useHabits";
import { cn } from "@/lib/utils";

const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

export default function Habits() {
  const { habits, completeHabit, isLoading } = useHabits();

  const handleCreateHabit = () => {
    // TODO: Open create habit modal/form
    console.log("Create habit");
  };

  const handleCompleteHabit = (habitId: string) => {
    completeHabit.mutate({ habitId, count: 1 });
  };

  const getHabitIcon = (iconName: string) => {
    switch (iconName) {
      case "dumbbell":
        return <Dumbbell className="text-primary-foreground" size={20} />;
      case "book":
        return <Book className="text-primary-foreground" size={20} />;
      case "droplets":
        return <Droplets className="text-white" size={20} />;
      default:
        return <Check className="text-primary-foreground" size={20} />;
    }
  };

  const getStreakVisualization = (currentStreak: number) => {
    return weekDays.map((day, index) => (
      <div
        key={day}
        className={cn(
          "aspect-square rounded-md flex items-center justify-center text-sm font-medium",
          index < currentStreak ? "bg-chart-1 text-white" : "bg-muted text-muted-foreground"
        )}
      >
        {day}
      </div>
    ));
  };

  if (isLoading) {
    return (
      <MobileContainer>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </MobileContainer>
    );
  }

  return (
    <MobileContainer>
      <div className="min-h-screen pb-24">
        <div className="safe-area-top"></div>
        
        {/* Header */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-foreground">My Habits</h1>
            <Button
              onClick={handleCreateHabit}
              className="w-10 h-10 rounded-lg gradient-primary touch-target card-hover"
              size="icon"
              data-testid="button-create-habit"
            >
              <Plus className="text-primary-foreground" size={20} />
            </Button>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <GlassmorphismCard className="p-4 text-center">
              <p className="text-2xl font-bold text-primary" data-testid="text-current-streak">
                {Math.max(...(habits?.map(h => h.currentStreak) || [0]))}
              </p>
              <p className="text-sm text-muted-foreground">Current Streak</p>
            </GlassmorphismCard>
            <GlassmorphismCard className="p-4 text-center">
              <p className="text-2xl font-bold text-accent" data-testid="text-completion-rate">
                {habits?.length 
                  ? Math.round(habits.reduce((acc, h) => acc + (h.completionRate || 0), 0) / habits.length) 
                  : 0}%
              </p>
              <p className="text-sm text-muted-foreground">Completion Rate</p>
            </GlassmorphismCard>
          </div>
        </div>
        
        {/* Habits List */}
        <div className="px-6 space-y-4">
          {habits?.length ? habits.map((habit) => (
            <GlassmorphismCard key={habit.id}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: habit.color || "#8B5CF6" }}
                  >
                    {getHabitIcon(habit.icon || "check")}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{habit.name}</h3>
                    <p className="text-sm text-muted-foreground">{habit.description || "Daily habit"}</p>
                  </div>
                </div>
                <Button
                  onClick={() => handleCompleteHabit(habit.id)}
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 rounded-lg gradient-primary touch-target"
                  disabled={completeHabit.isPending}
                  data-testid={`button-complete-${habit.id}`}
                >
                  <Check className="text-primary-foreground" size={12} />
                </Button>
              </div>
              
              {/* Streak Visualization */}
              <div className="grid grid-cols-7 gap-1 mb-4">
                {getStreakVisualization(habit.currentStreak)}
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-accent">
                  {habit.currentStreak > 0 ? `🔥 ${habit.currentStreak} day streak` : "Start your streak!"}
                </span>
                <span className="text-muted-foreground">{Math.round(habit.completionRate || 0)}% completion</span>
              </div>
            </GlassmorphismCard>
          )) : (
            <GlassmorphismCard className="text-center py-8">
              <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
                <Plus className="text-primary-foreground" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No habits yet</h3>
              <p className="text-muted-foreground mb-4">Create your first habit to start building healthy routines!</p>
              <Button
                onClick={handleCreateHabit}
                className="gradient-primary text-primary-foreground"
                data-testid="button-create-first-habit"
              >
                Create Your First Habit
              </Button>
            </GlassmorphismCard>
          )}
        </div>
        
        <BottomNavigation />
      </div>
    </MobileContainer>
  );
}
