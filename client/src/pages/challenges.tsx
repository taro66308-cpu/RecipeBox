import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { MobileContainer } from "@/components/layout/mobile-container";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { Trophy, Users, Clock, Target, Flame, Star, Plus, ChevronRight } from "lucide-react";

export default function Challenges() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: challenges = [] } = useQuery({
    queryKey: ["/api/challenges"],
    retry: false,
  });

  const { data: myParticipations = [] } = useQuery({
    queryKey: ["/api/challenges/my-participations"],
    retry: false,
  });

  const joinChallengeMutation = useMutation({
    mutationFn: async (challengeId: string) => {
      await apiRequest(`/api/challenges/${challengeId}/join`, "POST");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/challenges"] });
      queryClient.invalidateQueries({ queryKey: ["/api/challenges/my-participations"] });
    },
  });

  const categories = [
    { id: "all", label: "All Challenges", icon: Target },
    { id: "habits", label: "Habits", icon: Star },
    { id: "focus", label: "Focus", icon: Clock },
    { id: "wellness", label: "Wellness", icon: Users },
  ];

  const filteredChallenges = challenges.filter((challenge: any) => 
    selectedCategory === "all" || challenge.category === selectedCategory
  );

  const getProgressColor = (progress: number) => {
    if (progress < 30) return "bg-red-500";
    if (progress < 70) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getChallengeTypeIcon = (type: string) => {
    switch (type) {
      case "group": return Users;
      case "global": return Trophy;
      default: return Target;
    }
  };

  return (
    <MobileContainer>
      <div className="min-h-screen pb-24 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
        <div className="safe-area-top"></div>
        
        {/* Header */}
        <div className="px-6 py-6">
          <MotionWrapper variant="fadeInUp">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground" data-testid="text-challenges-title">
                  Challenges
                </h1>
                <p className="text-muted-foreground">Join challenges and compete with the community</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Categories */}
          <MotionWrapper variant="fadeInUp" delay={0.1}>
            <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 whitespace-nowrap ${
                    selectedCategory === category.id 
                      ? "bg-primary text-primary-foreground" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`button-category-${category.id}`}
                >
                  <category.icon className="w-4 h-4" />
                  <span>{category.label}</span>
                </Button>
              ))}
            </div>
          </MotionWrapper>

          {/* My Active Challenges */}
          {myParticipations.length > 0 && (
            <MotionWrapper variant="fadeInUp" delay={0.2}>
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground mb-4">My Active Challenges</h2>
                <div className="space-y-4">
                  {myParticipations.map((participation: any) => {
                    const progress = (participation.progress / participation.challenge.goal) * 100;
                    const Icon = getChallengeTypeIcon(participation.challenge.type);
                    
                    return (
                      <GlassmorphismCard key={participation.id} variant="glow" className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">{participation.challenge.title}</h3>
                              <p className="text-sm text-muted-foreground">
                                {participation.progress}/{participation.challenge.goal} {participation.challenge.unit}
                              </p>
                            </div>
                          </div>
                          <Badge variant={participation.completed ? "default" : "secondary"}>
                            {participation.completed ? "Completed" : "Active"}
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="text-foreground font-medium">{Math.round(progress)}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>
                        
                        {participation.completed && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex items-center justify-center mt-3 text-yellow-500"
                          >
                            <Trophy className="w-5 h-5 mr-2" />
                            <span className="text-sm font-medium">Challenge Completed!</span>
                          </motion.div>
                        )}
                      </GlassmorphismCard>
                    );
                  })}
                </div>
              </div>
            </MotionWrapper>
          )}

          {/* Available Challenges */}
          <MotionWrapper variant="fadeInUp" delay={0.3}>
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">Available Challenges</h2>
              <div className="space-y-4">
                <AnimatePresence>
                  {filteredChallenges.map((challenge: any, index: number) => {
                    const Icon = getChallengeTypeIcon(challenge.type);
                    const isJoined = myParticipations.some((p: any) => p.challengeId === challenge.id);
                    
                    return (
                      <motion.div
                        key={challenge.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <GlassmorphismCard 
                          variant="default" 
                          className="p-6 border border-white/10"
                          data-testid={`card-challenge-${challenge.id}`}
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-start space-x-4">
                              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                                <Icon className="w-6 h-6 text-white" />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-foreground text-lg mb-1">{challenge.title}</h3>
                                <p className="text-muted-foreground text-sm mb-2">{challenge.description}</p>
                                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                  <div className="flex items-center space-x-1">
                                    <Target className="w-4 h-4" />
                                    <span>{challenge.goal} {challenge.unit}</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <Clock className="w-4 h-4" />
                                    <span>{challenge.duration} days</span>
                                  </div>
                                  {challenge.type === "group" && (
                                    <div className="flex items-center space-x-1">
                                      <Users className="w-4 h-4" />
                                      <span>Group</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                            
                            {challenge.reward && (
                              <Badge variant="outline" className="bg-yellow-500/10 text-yellow-300 border-yellow-500/30">
                                <Star className="w-3 h-3 mr-1" />
                                {challenge.reward}
                              </Badge>
                            )}
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Badge variant="secondary">
                                {challenge.category}
                              </Badge>
                              <Badge variant="outline">
                                {challenge.type}
                              </Badge>
                            </div>
                            
                            <Button
                              variant={isJoined ? "outline" : "default"}
                              size="sm"
                              disabled={isJoined || joinChallengeMutation.isPending}
                              onClick={() => !isJoined && joinChallengeMutation.mutate(challenge.id)}
                              className={`${isJoined ? "cursor-not-allowed" : "hover:scale-105"} transition-transform`}
                              data-testid={`button-join-${challenge.id}`}
                            >
                              {isJoined ? (
                                <>
                                  <Flame className="w-4 h-4 mr-2" />
                                  Joined
                                </>
                              ) : (
                                <>
                                  <Plus className="w-4 h-4 mr-2" />
                                  Join Challenge
                                </>
                              )}
                            </Button>
                          </div>
                        </GlassmorphismCard>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </MobileContainer>
  );
}