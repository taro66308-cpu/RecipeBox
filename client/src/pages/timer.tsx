import { useState, useEffect } from "react";
import { MobileContainer } from "@/components/ui/mobile-container";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { BottomNavigation } from "@/components/ui/bottom-navigation";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Button } from "@/components/ui/button";
import { Play, Pause, SkipBack, SkipForward, Settings, Brain, Coffee, Moon } from "lucide-react";
import { useTimer } from "@/hooks/useTimer";

type SessionType = "focus" | "break" | "long_break";

const sessionTypes = [
  { type: "focus" as SessionType, icon: Brain, label: "Focus", duration: 25 },
  { type: "break" as SessionType, icon: Coffee, label: "Break", duration: 5 },
  { type: "long_break" as SessionType, icon: Moon, label: "Long Break", duration: 15 },
];

export default function Timer() {
  const [sessionType, setSessionType] = useState<SessionType>("focus");
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);

  const { createSession, updateSession, todaysSessions } = useTimer();

  const currentSessionConfig = sessionTypes.find(s => s.type === sessionType)!;
  const totalSeconds = currentSessionConfig.duration * 60;
  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    if (!sessionStarted) {
      createSession.mutate({
        type: sessionType,
        duration: currentSessionConfig.duration,
      });
      setSessionStarted(true);
    }
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleSessionComplete = () => {
    if (sessionStarted) {
      // TODO: Update session as completed
      console.log("Session completed");
      setSessionStarted(false);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(currentSessionConfig.duration * 60);
    setSessionStarted(false);
  };

  const handleSessionTypeChange = (type: SessionType) => {
    setSessionType(type);
    setTimeLeft(sessionTypes.find(s => s.type === type)!.duration * 60);
    setIsRunning(false);
    setSessionStarted(false);
  };

  const completedSessions = todaysSessions?.filter(s => s.completed).length || 0;
  const totalFocusTime = todaysSessions?.reduce((total, session) => {
    return total + (session.completed ? (session.duration || 0) : 0);
  }, 0) || 0;

  return (
    <MobileContainer>
      <div className="min-h-screen pb-24">
        <div className="safe-area-top"></div>
        
        {/* Header */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-foreground">Focus Timer</h1>
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 rounded-lg glassmorphism touch-target card-hover"
              data-testid="button-timer-settings"
            >
              <Settings className="text-foreground" size={20} />
            </Button>
          </div>
        </div>
        
        {/* Timer Display */}
        <div className="px-6 flex-1 flex flex-col items-center justify-center mb-8">
          <div className="mb-8">
            <ProgressRing progress={progress} size={256} strokeWidth={3}>
              <div className="text-center">
                <p className="text-5xl font-bold text-foreground mb-2" data-testid="text-timer-display">
                  {formatTime(timeLeft)}
                </p>
                <p className="text-lg text-muted-foreground">{currentSessionConfig.label} Session</p>
              </div>
            </ProgressRing>
          </div>
          
          {/* Timer Controls */}
          <div className="flex items-center space-x-6 mb-8">
            <Button
              onClick={handleReset}
              variant="ghost"
              size="icon"
              className="w-16 h-16 rounded-full glassmorphism touch-target card-hover"
              data-testid="button-reset-timer"
            >
              <SkipBack className="text-foreground" size={24} />
            </Button>
            
            <Button
              onClick={isRunning ? handlePause : handleStart}
              size="icon"
              className="w-20 h-20 rounded-full gradient-primary touch-target card-hover shadow-2xl"
              data-testid={isRunning ? "button-pause-timer" : "button-start-timer"}
            >
              {isRunning ? (
                <Pause className="text-primary-foreground" size={32} />
              ) : (
                <Play className="text-primary-foreground" size={32} />
              )}
            </Button>
            
            <Button
              onClick={() => handleSessionTypeChange("focus")}
              variant="ghost"
              size="icon"
              className="w-16 h-16 rounded-full glassmorphism touch-target card-hover"
              data-testid="button-skip-timer"
            >
              <SkipForward className="text-foreground" size={24} />
            </Button>
          </div>
          
          {/* Session Type */}
          <GlassmorphismCard className="p-4 mb-8">
            <div className="flex items-center justify-center space-x-8">
              {sessionTypes.map(({ type, icon: Icon, label }) => (
                <Button
                  key={type}
                  onClick={() => handleSessionTypeChange(type)}
                  variant="ghost"
                  className="flex flex-col items-center space-y-2 touch-target"
                  data-testid={`button-session-${type}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    sessionType === type ? "gradient-primary" : "glassmorphism"
                  }`}>
                    <Icon className={sessionType === type ? "text-primary-foreground" : "text-muted-foreground"} size={20} />
                  </div>
                  <span className={`text-sm font-medium ${
                    sessionType === type ? "text-primary" : "text-muted-foreground"
                  }`}>
                    {label}
                  </span>
                </Button>
              ))}
            </div>
          </GlassmorphismCard>
        </div>
        
        {/* Today's Stats */}
        <div className="px-6 mb-20">
          <GlassmorphismCard>
            <h3 className="text-lg font-semibold text-foreground mb-4">Today's Progress</h3>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-xl font-bold text-primary" data-testid="text-completed-sessions">
                  {completedSessions}
                </p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-accent" data-testid="text-focus-time">
                  {Math.floor(totalFocusTime / 60)}h {totalFocusTime % 60}m
                </p>
                <p className="text-xs text-muted-foreground">Focus Time</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold gradient-wellness bg-clip-text text-transparent" data-testid="text-daily-goal">
                  {Math.round((totalFocusTime / 180) * 100)}%
                </p>
                <p className="text-xs text-muted-foreground">Daily Goal</p>
              </div>
            </div>
          </GlassmorphismCard>
        </div>
        
        <BottomNavigation />
      </div>
    </MobileContainer>
  );
}
