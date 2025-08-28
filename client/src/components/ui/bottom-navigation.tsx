import { useLocation } from "wouter";
import { Home, TrendingUp, Clock, Trophy, BarChart3, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/habits", icon: TrendingUp, label: "Habits" },
  { path: "/timer", icon: Clock, label: "Focus" },
  { path: "/challenges", icon: Trophy, label: "Challenges" },
  { path: "/analytics", icon: BarChart3, label: "Analytics" },
  { path: "/profile", icon: User, label: "Profile" },
];

export function BottomNavigation() {
  const [location, setLocation] = useLocation();

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm glassmorphism rounded-t-2xl border-t border-border">
      <div className="safe-area-bottom">
        <div className="flex items-center justify-around py-3">
          {navItems.map(({ path, icon: Icon, label }) => {
            const isActive = location === path;
            return (
              <button
                key={path}
                onClick={() => setLocation(path)}
                className="flex flex-col items-center space-y-1 touch-target"
                data-testid={`nav-${label.toLowerCase()}`}
              >
                <Icon 
                  className={cn(
                    "text-lg",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )} 
                  size={20}
                />
                <span 
                  className={cn(
                    "text-xs",
                    isActive ? "text-primary font-medium" : "text-muted-foreground"
                  )}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
