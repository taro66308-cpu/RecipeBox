import { MobileContainer } from "@/components/ui/mobile-container";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { BottomNavigation } from "@/components/ui/bottom-navigation";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Download, 
  HelpCircle, 
  Mail, 
  LogOut,
  ChevronRight 
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";

export default function Profile() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    window.location.href = '/api/logout';
  };

  const getInitials = (firstName?: string, lastName?: string) => {
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase() || "U";
  };

  return (
    <MobileContainer>
      <div className="min-h-screen pb-24">
        <div className="safe-area-top"></div>
        
        {/* Header */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-foreground">Profile</h1>
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 rounded-lg glassmorphism touch-target card-hover"
              data-testid="button-profile-settings"
            >
              <Settings className="text-foreground" size={20} />
            </Button>
          </div>
          
          {/* Profile Info */}
          <GlassmorphismCard className="mb-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground" data-testid="text-user-initials">
                  {getInitials(user?.firstName, user?.lastName)}
                </span>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-foreground" data-testid="text-user-name">
                  {user?.firstName && user?.lastName 
                    ? `${user.firstName} ${user.lastName}` 
                    : "User"
                  }
                </h2>
                <p className="text-muted-foreground" data-testid="text-user-email">
                  {user?.email || "user@example.com"}
                </p>
                <p className="text-sm text-accent">✨ {user?.currentStreak || 0} day streak</p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-xl font-bold text-primary" data-testid="text-total-habits">12</p>
                <p className="text-xs text-muted-foreground">Active Habits</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-accent" data-testid="text-achievements">8</p>
                <p className="text-xs text-muted-foreground">Achievements</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold gradient-wellness bg-clip-text text-transparent" data-testid="text-user-level">
                  {user?.level || "Bronze"}
                </p>
                <p className="text-xs text-muted-foreground">Level</p>
              </div>
            </div>
          </GlassmorphismCard>
        </div>
        
        {/* Menu Options */}
        <div className="px-6 space-y-4">
          <GlassmorphismCard>
            <h3 className="text-lg font-semibold text-foreground mb-4">Account</h3>
            
            <div className="space-y-4">
              <Button
                variant="ghost"
                className="w-full flex items-center justify-between p-0 h-auto touch-target"
                data-testid="button-edit-profile"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-chart-1 flex items-center justify-center">
                    <User className="text-white" size={16} />
                  </div>
                  <span className="text-foreground">Edit Profile</span>
                </div>
                <ChevronRight className="text-muted-foreground" size={16} />
              </Button>
              
              <Button
                variant="ghost"
                className="w-full flex items-center justify-between p-0 h-auto touch-target"
                data-testid="button-notifications"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-chart-2 flex items-center justify-center">
                    <Bell className="text-white" size={16} />
                  </div>
                  <span className="text-foreground">Notifications</span>
                </div>
                <ChevronRight className="text-muted-foreground" size={16} />
              </Button>
              
              <Button
                variant="ghost"
                className="w-full flex items-center justify-between p-0 h-auto touch-target"
                data-testid="button-privacy-security"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-chart-3 flex items-center justify-center">
                    <Shield className="text-white" size={16} />
                  </div>
                  <span className="text-foreground">Privacy & Security</span>
                </div>
                <ChevronRight className="text-muted-foreground" size={16} />
              </Button>
            </div>
          </GlassmorphismCard>
          
          <GlassmorphismCard>
            <h3 className="text-lg font-semibold text-foreground mb-4">Preferences</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-chart-4 flex items-center justify-center">
                    <Palette className="text-white" size={16} />
                  </div>
                  <span className="text-foreground">Dark Theme</span>
                </div>
                <Switch 
                  checked={theme === "dark"}
                  onCheckedChange={toggleTheme}
                  data-testid="switch-theme"
                />
              </div>
              
              <Button
                variant="ghost"
                className="w-full flex items-center justify-between p-0 h-auto touch-target"
                data-testid="button-language"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-chart-5 flex items-center justify-center">
                    <Globe className="text-white" size={16} />
                  </div>
                  <span className="text-foreground">Language</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-muted-foreground">English</span>
                  <ChevronRight className="text-muted-foreground" size={16} />
                </div>
              </Button>
              
              <Button
                variant="ghost"
                className="w-full flex items-center justify-between p-0 h-auto touch-target"
                data-testid="button-export-data"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                    <Download className="text-primary-foreground" size={16} />
                  </div>
                  <span className="text-foreground">Export Data</span>
                </div>
                <ChevronRight className="text-muted-foreground" size={16} />
              </Button>
            </div>
          </GlassmorphismCard>
          
          <GlassmorphismCard className="mb-20">
            <h3 className="text-lg font-semibold text-foreground mb-4">Support</h3>
            
            <div className="space-y-4">
              <Button
                variant="ghost"
                className="w-full flex items-center justify-between p-0 h-auto touch-target"
                data-testid="button-help-center"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center">
                    <HelpCircle className="text-accent-foreground" size={16} />
                  </div>
                  <span className="text-foreground">Help Center</span>
                </div>
                <ChevronRight className="text-muted-foreground" size={16} />
              </Button>
              
              <Button
                variant="ghost"
                className="w-full flex items-center justify-between p-0 h-auto touch-target"
                data-testid="button-contact-support"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg gradient-wellness flex items-center justify-center">
                    <Mail className="text-white" size={16} />
                  </div>
                  <span className="text-foreground">Contact Support</span>
                </div>
                <ChevronRight className="text-muted-foreground" size={16} />
              </Button>
              
              <Button
                onClick={handleLogout}
                variant="ghost"
                className="w-full flex items-center justify-between p-0 h-auto touch-target text-destructive hover:text-destructive"
                data-testid="button-sign-out"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-destructive flex items-center justify-center">
                    <LogOut className="text-destructive-foreground" size={16} />
                  </div>
                  <span>Sign Out</span>
                </div>
                <ChevronRight size={16} />
              </Button>
            </div>
          </GlassmorphismCard>
        </div>
        
        <BottomNavigation />
      </div>
    </MobileContainer>
  );
}
