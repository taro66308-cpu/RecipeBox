import { Button } from "@/components/ui/button";
import { MobileContainer } from "@/components/ui/mobile-container";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { useLocation } from "wouter";
import { Leaf, TrendingUp, Heart, Users } from "lucide-react";

export default function Welcome() {
  const [, setLocation] = useLocation();

  return (
    <MobileContainer>
      <div className="min-h-screen flex flex-col">
        <div className="safe-area-top"></div>
        
        {/* Hero Section */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          {/* App Logo/Icon */}
          <div className="w-24 h-24 rounded-3xl gradient-primary flex items-center justify-center mb-8 shadow-2xl">
            <Leaf className="text-3xl text-primary-foreground" size={48} />
          </div>
          
          <h1 className="text-4xl font-bold text-foreground mb-4">Wellness Pro</h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Transform your daily habits, track your wellness journey, and achieve your goals with AI-powered insights.
          </p>
          
          {/* Feature Highlights */}
          <div className="w-full space-y-4 mb-8">
            <GlassmorphismCard className="flex items-center space-x-4 p-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <TrendingUp className="text-primary-foreground" size={16} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">Smart Analytics</p>
                <p className="text-sm text-muted-foreground">AI-powered insights and predictions</p>
              </div>
            </GlassmorphismCard>
            
            <GlassmorphismCard className="flex items-center space-x-4 p-4">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <Heart className="text-accent-foreground" size={16} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">Wellness Tracking</p>
                <p className="text-sm text-muted-foreground">Comprehensive health monitoring</p>
              </div>
            </GlassmorphismCard>
            
            <GlassmorphismCard className="flex items-center space-x-4 p-4">
              <div className="w-10 h-10 rounded-lg gradient-wellness flex items-center justify-center">
                <Users className="text-white" size={16} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">Social Community</p>
                <p className="text-sm text-muted-foreground">Connect and achieve together</p>
              </div>
            </GlassmorphismCard>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="px-6 pb-8 space-y-4">
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="w-full gradient-primary text-primary-foreground rounded-xl h-14 font-semibold text-lg touch-target card-hover shadow-lg"
            data-testid="button-get-started"
          >
            Get Started
          </Button>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            variant="outline"
            className="w-full glassmorphism text-foreground rounded-xl h-14 font-medium touch-target card-hover border-border/20"
            data-testid="button-sign-in"
          >
            I Already Have an Account
          </Button>
        </div>
        
        <div className="safe-area-bottom"></div>
      </div>
    </MobileContainer>
  );
}
