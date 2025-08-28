import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MobileContainer } from "@/components/ui/mobile-container";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { ArrowLeft, Eye, Fingerprint } from "lucide-react";
import { useLocation } from "wouter";

export default function Auth() {
  const [, setLocation] = useLocation();

  return (
    <MobileContainer>
      <div className="min-h-screen flex flex-col">
        <div className="safe-area-top"></div>
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            className="w-10 h-10 rounded-lg glassmorphism touch-target"
            data-testid="button-back"
          >
            <ArrowLeft className="text-foreground" size={20} />
          </Button>
          <h2 className="text-xl font-semibold text-foreground">Welcome Back</h2>
          <div className="w-10"></div>
        </div>
        
        <div className="flex-1 px-6">
          {/* Auth Form */}
          <GlassmorphismCard className="mb-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email</Label>
                <Input 
                  id="email"
                  type="email" 
                  placeholder="your@email.com"
                  className="w-full h-12 px-4 rounded-lg bg-input border border-border text-foreground"
                  data-testid="input-email"
                />
              </div>
              
              <div>
                <Label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">Password</Label>
                <div className="relative">
                  <Input 
                    id="password"
                    type="password" 
                    placeholder="••••••••"
                    className="w-full h-12 px-4 pr-12 rounded-lg bg-input border border-border text-foreground"
                    data-testid="input-password"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground touch-target"
                    data-testid="button-toggle-password"
                  >
                    <Eye size={16} />
                  </Button>
                </div>
              </div>
              
              <Button 
                onClick={() => window.location.href = '/api/login'}
                className="w-full gradient-primary text-primary-foreground rounded-xl h-12 font-semibold touch-target card-hover"
                data-testid="button-sign-in"
              >
                Sign In
              </Button>
            </div>
          </GlassmorphismCard>
          
          {/* Social Auth */}
          <div className="text-center mb-6">
            <p className="text-muted-foreground mb-4">Or continue with</p>
            <div className="flex space-x-4">
              <Button
                variant="outline"
                onClick={() => window.location.href = '/api/login'}
                className="flex-1 glassmorphism rounded-xl h-12 flex items-center justify-center touch-target card-hover border-border/20"
                data-testid="button-google-auth"
              >
                <i className="fab fa-google text-xl text-foreground"></i>
              </Button>
              <Button
                variant="outline"
                onClick={() => window.location.href = '/api/login'}
                className="flex-1 glassmorphism rounded-xl h-12 flex items-center justify-center touch-target card-hover border-border/20"
                data-testid="button-apple-auth"
              >
                <i className="fab fa-apple text-xl text-foreground"></i>
              </Button>
              <Button
                variant="outline"
                onClick={() => window.location.href = '/api/login'}
                className="flex-1 glassmorphism rounded-xl h-12 flex items-center justify-center touch-target card-hover border-border/20"
                data-testid="button-github-auth"
              >
                <i className="fab fa-github text-xl text-foreground"></i>
              </Button>
            </div>
          </div>
          
          {/* Biometric Auth */}
          <div className="text-center mb-6">
            <Button
              variant="outline"
              className="glassmorphism rounded-xl p-4 touch-target card-hover border-border/20 flex flex-col items-center"
              data-testid="button-biometric-auth"
            >
              <Fingerprint className="text-2xl text-primary mb-2" size={32} />
              <p className="text-sm text-muted-foreground">Use Touch ID</p>
            </Button>
          </div>
        </div>
        
        <div className="safe-area-bottom"></div>
      </div>
    </MobileContainer>
  );
}
