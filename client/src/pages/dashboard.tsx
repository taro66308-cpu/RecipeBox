import { MobileContainer } from "@/components/layout/mobile-container";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { BottomNavigation } from "@/components/ui/bottom-navigation";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Button } from "@/components/ui/button";
import { Bell, Settings, Check, TrendingUp, Droplets, Bed, Dumbbell } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useHabits } from "@/hooks/useHabits";

const moodEmojis = ["😊", "😌", "😐", "😔", "😰"];
const moodLabels = ["Great", "Good", "Okay", "Low", "Stressed"];

export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { habits } = useHabits();

  const { data: stats } = useQuery({
    queryKey: ["/api/dashboard/stats"],
    retry: false,
  });

  const handleMoodSelect = (moodIndex: number) => {
    // TODO: Save mood selection
    console.log("Mood selected:", moodIndex);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <MobileContainer>
      <div className="min-h-screen pb-24">
        <div className="safe-area-top"></div>
        
        {/* Header */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-muted-foreground">{getGreeting()}</p>
              <h1 className="text-2xl font-bold text-foreground" data-testid="text-username">
                {user?.firstName || "User"}
              </h1>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 rounded-lg glassmorphism touch-target card-hover"
                data-testid="button-notifications"
              >
                <Bell className="text-foreground" size={20} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLocation("/profile")}
                className="w-10 h-10 rounded-lg glassmorphism touch-target card-hover"
                data-testid="button-profile"
              >
                <div className="w-6 h-6 rounded-full gradient-primary"></div>
              </Button>
            </div>
          </div>
          
          {/* Quick Stats */}
          <GlassmorphismCard className="p-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary" data-testid="text-streak">
                  {stats?.currentStreak || 0}
                </p>
                <p className="text-xs text-muted-foreground">Day Streak</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent" data-testid="text-habits-today">
                  {stats?.habitsToday || "0/0"}
                </p>
                <p className="text-xs text-muted-foreground">Habits Today</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold gradient-wellness bg-clip-text text-transparent" data-testid="text-focus-time">
                  {stats?.focusTime || "0h 0m"}
                </p>
                <p className="text-xs text-muted-foreground">Focus Time</p>
              </div>
            </div>
          </GlassmorphismCard>
        </div>
        
        {/* Dashboard Widgets */}
        <div className="px-6 space-y-4">
          {/* Today's Habits */}
          <GlassmorphismCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Today's Habits</h3>
              <Button
                variant="ghost"
                onClick={() => setLocation("/habits")}
                className="text-primary text-sm font-medium touch-target"
                data-testid="button-view-all-habits"
              >
                View All
              </Button>
            </div>
            
            <div className="space-y-3">
              {habits?.slice(0, 3).map((habit, index) => (
                <div key={habit.id} className="flex items-center space-x-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center touch-target"
                    data-testid={`button-complete-habit-${index}`}
                  >
                    <Check className="text-primary-foreground" size={12} />
                  </Button>
                  <span className="flex-1 text-foreground">{habit.name}</span>
                  <span className="text-sm text-accent">✨ {habit.currentStreak} day streak</span>
                </div>
              )) || (
                <div className="text-center py-4">
                  <p className="text-muted-foreground">No habits yet. Create your first habit!</p>
                </div>
              )}
            </div>
          </GlassmorphismCard>
          
          {/* Mood Check-in */}
          <GlassmorphismCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">How are you feeling?</h3>
              <Button
                variant="ghost"
                onClick={() => setLocation("/journal")}
                className="text-primary text-sm font-medium touch-target"
                data-testid="button-journal"
              >
                Journal
              </Button>
            </div>
            
            <div className="flex justify-between items-center">
              {moodEmojis.map((emoji, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleMoodSelect(index + 1)}
                  className="flex flex-col items-center space-y-2 touch-target card-hover p-2"
                  data-testid={`button-mood-${moodLabels[index].toLowerCase()}`}
                >
                  <div className="w-12 h-12 rounded-full bg-chart-1 flex items-center justify-center text-2xl">
                    {emoji}
                  </div>
                  <span className="text-xs text-muted-foreground">{moodLabels[index]}</span>
                </Button>
              ))}
            </div>
          </GlassmorphismCard>
          
          {/* Focus Timer */}
          <GlassmorphismCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Focus Session</h3>
              <Button
                variant="ghost"
                onClick={() => setLocation("/timer")}
                className="text-primary text-sm font-medium touch-target"
                data-testid="button-start-timer"
              >
                Start Timer
              </Button>
            </div>
            
            <div className="flex items-center justify-center">
              <ProgressRing progress={75} size={128}>
                <div className="text-center">
                  <p className="text-xl font-bold text-foreground">18:30</p>
                  <p className="text-xs text-muted-foreground">remaining</p>
                </div>
              </ProgressRing>
            </div>
          </GlassmorphismCard>
          
          {/* Wellness Summary */}
          <GlassmorphismCard className="mb-20">
            <h3 className="text-lg font-semibold text-foreground mb-4">Wellness Summary</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-chart-1 flex items-center justify-center">
                    <Droplets className="text-white" size={16} />
                  </div>
                  <span className="text-foreground">Water Intake</span>
                </div>
                <span className="text-sm font-medium text-foreground" data-testid="text-water-intake">
                  2.1L / 2.5L
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-chart-2 flex items-center justify-center">
                    <Bed className="text-white" size={16} />
                  </div>
                  <span className="text-foreground">Sleep</span>
                </div>
                <span className="text-sm font-medium text-foreground" data-testid="text-sleep">
                  7h 23m
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-chart-3 flex items-center justify-center">
                    <Dumbbell className="text-white" size={16} />
                  </div>
                  <span className="text-foreground">Exercise</span>
                </div>
                <span className="text-sm font-medium text-foreground" data-testid="text-exercise">
                  45 min
                </span>
              </div>
            </div>
          </GlassmorphismCard>
        </div>
        
        <BottomNavigation />
      </div>
    </MobileContainer>
  );
}
