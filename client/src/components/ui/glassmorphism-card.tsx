import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassmorphismCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "glow" | "intense" | "subtle";
}

export function GlassmorphismCard({ 
  children, 
  className = "", 
  variant = "default" 
}: GlassmorphismCardProps) {
  const variantStyles = {
    default: "glassmorphism",
    glow: "glassmorphism shadow-2xl shadow-purple-500/20",
    intense: "glassmorphism-intense",
    subtle: "glassmorphism-subtle"
  };

  return (
    <motion.div 
      className={cn(variantStyles[variant], "rounded-2xl", className)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}