import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { MotionWrapper } from "@/components/ui/motion-wrapper";
import { MobileContainer } from "@/components/layout/mobile-container";
import { useAuth } from "@/hooks/useAuth";
import { TrendingUp, TrendingDown, Target, Clock, Brain, Activity, Calendar, Award } from "lucide-react";

export default function Analytics() {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState<string>("week");

  const { data: analyticsData } = useQuery({
    queryKey: ["/api/analytics", timeRange],
    retry: false,
  });

  const { data: recommendations = [] } = useQuery({
    queryKey: ["/api/analytics/recommendations"],
    retry: false,
  });

  const timeRanges = [
    { id: "week", label: "Week" },
    { id: "month", label: "Month" },
    { id: "quarter", label: "Quarter" },
    { id: "year", label: "Year" },
  ];

  // Mock data for demonstration
  const weeklyProgress = [
    { name: 'Mon', habits: 4, focus: 120, mood: 4 },
    { name: 'Tue', habits: 3, focus: 90, mood: 3 },
    { name: 'Wed', habits: 5, focus: 150, mood: 5 },
    { name: 'Thu', habits: 4, focus: 100, mood: 4 },
    { name: 'Fri', habits: 6, focus: 180, mood: 5 },
    { name: 'Sat', habits: 3, focus: 60, mood: 3 },
    { name: 'Sun', habits: 5, focus: 140, mood: 4 },
  ];

  const habitCategories = [
    { name: 'Health', value: 35, color: '#8B5CF6' },
    { name: 'Productivity', value: 25, color: '#06B6D4' },
    { name: 'Learning', value: 20, color: '#10B981' },
    { name: 'Social', value: 20, color: '#F59E0B' },
  ];

  const stats = [
    {
      title: "Current Streak",
      value: analyticsData?.currentStreak || "7",
      unit: "days",
      change: "+2",
      trend: "up",
      icon: Target,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Focus Time",
      value: analyticsData?.totalFocusTime || "890",
      unit: "min",
      change: "+120",
      trend: "up",
      icon: Clock,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Completion Rate",
      value: analyticsData?.completionRate || "84",
      unit: "%",
      change: "-3",
      trend: "down",
      icon: Activity,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Wellness Score",
      value: analyticsData?.wellnessScore || "92",
      unit: "/100",
      change: "+8",
      trend: "up",
      icon: Brain,
      color: "from-orange-500 to-red-500"
    },
  ];

  return (
    <MobileContainer>
      <div className="min-h-screen pb-24 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
        <div className="safe-area-top"></div>
        
        {/* Header */}
        <div className="px-6 py-6">
          <MotionWrapper variant="fadeInUp">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground" data-testid="text-analytics-title">
                  Analytics
                </h1>
                <p className="text-muted-foreground">Track your wellness journey progress</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Time Range Selector */}
          <MotionWrapper variant="fadeInUp" delay={0.1}>
            <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
              {timeRanges.map((range) => (
                <Button
                  key={range.id}
                  variant={timeRange === range.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setTimeRange(range.id)}
                  className={`whitespace-nowrap ${
                    timeRange === range.id 
                      ? "bg-primary text-primary-foreground" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`button-timerange-${range.id}`}
                >
                  {range.label}
                </Button>
              ))}
            </div>
          </MotionWrapper>

          {/* Stats Grid */}
          <MotionWrapper variant="fadeInUp" delay={0.2}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassmorphismCard variant="glow" className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                        <stat.icon className="w-4 h-4 text-white" />
                      </div>
                      <div className={`flex items-center text-xs ${
                        stat.trend === "up" ? "text-green-400" : "text-red-400"
                      }`}>
                        {stat.trend === "up" ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                        {stat.change}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">
                      {stat.title} {stat.unit}
                    </div>
                  </GlassmorphismCard>
                </motion.div>
              ))}
            </div>
          </MotionWrapper>

          {/* Progress Chart */}
          <MotionWrapper variant="fadeInUp" delay={0.3}>
            <GlassmorphismCard variant="intense" className="p-6 mb-8">
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Weekly Progress
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyProgress}>
                    <defs>
                      <linearGradient id="colorHabits" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(17, 24, 39, 0.8)', 
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        backdropFilter: 'blur(10px)'
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="habits" 
                      stroke="#8B5CF6" 
                      fillOpacity={1} 
                      fill="url(#colorHabits)" 
                      strokeWidth={3}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="focus" 
                      stroke="#06B6D4" 
                      fillOpacity={1} 
                      fill="url(#colorFocus)" 
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassmorphismCard>
          </MotionWrapper>

          {/* Habit Categories */}
          <MotionWrapper variant="fadeInUp" delay={0.4}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <GlassmorphismCard variant="glow" className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  Habit Categories
                </h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={habitCategories}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {habitCategories.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(17, 24, 39, 0.8)', 
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '8px'
                        }} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {habitCategories.map((category) => (
                    <div key={category.name} className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="text-sm text-muted-foreground">{category.name}</span>
                      <span className="text-sm font-medium text-foreground">{category.value}%</span>
                    </div>
                  ))}
                </div>
              </GlassmorphismCard>

              {/* AI Recommendations */}
              <GlassmorphismCard variant="glow" className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center">
                  <Brain className="w-5 h-5 mr-2" />
                  AI Recommendations
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "Optimize Morning Routine",
                      description: "Consider adding a 10-minute meditation to boost your focus score.",
                      priority: "high",
                      action: "Try Now"
                    },
                    {
                      title: "Evening Wind-down",
                      description: "Your sleep quality could improve with a digital sunset routine.",
                      priority: "medium",
                      action: "Learn More"
                    },
                    {
                      title: "Social Connection",
                      description: "Join a challenge to boost motivation and meet like-minded people.",
                      priority: "low",
                      action: "Explore"
                    }
                  ].map((rec, index) => (
                    <motion.div
                      key={rec.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 rounded-lg bg-white/5 border border-white/10"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-foreground">{rec.title}</h4>
                        <div className={`w-2 h-2 rounded-full ${
                          rec.priority === "high" ? "bg-red-500" :
                          rec.priority === "medium" ? "bg-yellow-500" : "bg-green-500"
                        }`} />
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="text-xs hover:scale-105 transition-transform"
                      >
                        {rec.action}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </GlassmorphismCard>
            </div>
          </MotionWrapper>

          {/* Achievement Progress */}
          <MotionWrapper variant="fadeInUp" delay={0.5}>
            <GlassmorphismCard variant="glow" className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Achievement Progress
              </h3>
              <div className="space-y-4">
                {[
                  { name: "Streak Master", progress: 70, total: 100, icon: "🔥" },
                  { name: "Focus Ninja", progress: 45, total: 60, icon: "🧘" },
                  { name: "Habit Builder", progress: 12, total: 20, icon: "💪" },
                  { name: "Wellness Warrior", progress: 8, total: 10, icon: "⚡" },
                ].map((achievement) => (
                  <div key={achievement.name} className="flex items-center space-x-4">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-foreground">{achievement.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {achievement.progress}/{achievement.total}
                        </span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <motion.div
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassmorphismCard>
          </MotionWrapper>
        </div>
      </div>
    </MobileContainer>
  );
}