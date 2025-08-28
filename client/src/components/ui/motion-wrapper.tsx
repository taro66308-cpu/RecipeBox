import { ReactNode } from "react";
import { motion } from "framer-motion";

interface MotionWrapperProps {
  children: ReactNode;
  variant?: "fadeInUp" | "fadeIn" | "slideIn" | "scale";
  delay?: number;
  className?: string;
}

const variants = {
  fadeInUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5 }
  },
  slideIn: {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5, ease: "easeOut" }
  },
  scale: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

export function MotionWrapper({ 
  children, 
  variant = "fadeInUp", 
  delay = 0,
  className = ""
}: MotionWrapperProps) {
  const variantConfig = variants[variant];
  
  return (
    <motion.div
      className={className}
      initial={variantConfig.initial}
      animate={variantConfig.animate}
      transition={{ ...variantConfig.transition, delay }}
    >
      {children}
    </motion.div>
  );
}