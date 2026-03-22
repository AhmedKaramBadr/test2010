"use client";
import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface GradientButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "px-5 py-2 text-sm",
  md: "px-9 py-3.5 text-base",
  lg: "px-12 py-4 text-lg",
};

export default function GradientButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: GradientButtonProps) {
  if (variant === "primary") {
    return (
      <motion.button
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97 }}
        className={`bg-gradient-to-r from-green to-blue text-black font-head font-bold rounded-full glow-green glow-green-hover transition-all duration-200 tracking-wide ${sizeMap[size]} ${className}`}
        {...props}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.04, y: -2, borderColor: "#00ff87", color: "#00ff87" }}
      whileTap={{ scale: 0.97 }}
      className={`bg-transparent text-white font-medium rounded-full border border-white/20 transition-all duration-200 ${sizeMap[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
