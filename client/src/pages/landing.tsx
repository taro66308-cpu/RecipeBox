import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { ArrowRight, Brain, Target, Timer, TrendingUp, Users, Sparkles } from "lucide-react";
import { useLocation } from "wouter";

export default function Landing() {
  const [, setLocation] = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    // Initialize GSAP animations
    if (typeof window !== 'undefined') {
      import('gsap').then(({ gsap }) => {
        gsap.set(".hero-text", { y: 50, opacity: 0 });
        gsap.to(".hero-text", {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.2
        });
      });
    }
  }, []);

  const features = [
    {
      icon: Target,
      title: "Smart Habit Tracking",
      description: "AI-powered insights to build and maintain healthy habits with personalized recommendations.",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: Brain,
      title: "AI Wellness Coach",
      description: "Get personalized guidance and motivational insights tailored to your unique wellness journey.",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: Timer,
      title: "Focus Timer",
      description: "Pomodoro technique with breathing exercises and ambient sounds for deep focus sessions.",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: TrendingUp,
      title: "Advanced Analytics",
      description: "Comprehensive insights and beautiful visualizations of your wellness progress over time.",
      gradient: "from-orange-500/20 to-red-500/20"
    },
    {
      icon: Users,
      title: "Social Challenges",
      description: "Join community challenges and connect with like-minded individuals on similar wellness journeys.",
      gradient: "from-indigo-500/20 to-blue-500/20"
    },
    {
      icon: Sparkles,
      title: "Gamified Experience",
      description: "Unlock achievements, earn rewards, and level up your wellness game with our engaging system.",
      gradient: "from-pink-500/20 to-purple-500/20"
    }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent" />
      
      {/* Hero Section */}
      <motion.section 
        className="relative min-h-screen flex items-center justify-center px-6"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <MotionWrapper variant="fadeInUp" delay={0.2}>
            <div className="hero-text mb-6">
              <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-300 text-sm font-medium mb-8">
                ✨ AI-Powered Wellness Platform
              </span>
            </div>
          </MotionWrapper>

          <MotionWrapper variant="fadeInUp" delay={0.4}>
            <h1 className="hero-text text-6xl md:text-8xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-8 leading-tight">
              Transform Your
              <br />
              <span className="relative">
                Wellness Journey
                <motion.div
                  className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                />
              </span>
            </h1>
          </MotionWrapper>

          <MotionWrapper variant="fadeInUp" delay={0.6}>
            <p className="hero-text text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Experience the future of personal wellness with our AI-powered platform featuring habit tracking, 
              focus enhancement, journaling, and community challenges.
            </p>
          </MotionWrapper>

          <MotionWrapper variant="fadeInUp" delay={0.8}>
            <div className="hero-text flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg"
                onClick={() => setLocation("/api/login")}
                className="px-8 py-4 text-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 shadow-2xl shadow-purple-500/25 transition-all duration-300 group"
                data-testid="button-get-started"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 text-lg border-white/20 text-white hover:bg-white/10 backdrop-blur-sm"
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </div>
          </MotionWrapper>
        </div>

        {/* Floating elements */}
        <motion.div
          className="absolute top-20 left-10 w-4 h-4 bg-purple-500 rounded-full"
          animate={{
            y: [0, -20, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-6 h-6 bg-pink-500 rounded-full"
          animate={{
            y: [0, 20, 0],
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.section>

      {/* Features Section */}
      <section id="features" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <MotionWrapper variant="fadeInUp" className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-6">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need to build lasting wellness habits and achieve your personal growth goals.
            </p>
          </MotionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <MotionWrapper key={feature.title} variant="fadeInUp" delay={index * 0.1}>
                <GlassmorphismCard 
                  variant="glow" 
                  className={`p-8 h-full bg-gradient-to-br ${feature.gradient} border border-white/10 group`}
                >
                  <div className="mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                  </div>
                </GlassmorphismCard>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <MotionWrapper variant="fadeInUp">
            <GlassmorphismCard variant="intense" className="p-12 border border-purple-500/30">
              <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-8">
                Ready to Transform Your Life?
              </h3>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                Join thousands of users who have already started their wellness journey with Eucrasia.
              </p>
              <Button 
                size="lg"
                onClick={() => setLocation("/api/login")}
                className="px-12 py-6 text-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 shadow-2xl shadow-purple-500/25 transition-all duration-300"
                data-testid="button-start-journey"
              >
                Start Your Journey
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
            </GlassmorphismCard>
          </MotionWrapper>
        </div>
      </section>
    </div>
  );
}