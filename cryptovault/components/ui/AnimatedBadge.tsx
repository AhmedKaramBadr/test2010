"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedBadgeProps {
  children: ReactNode;
  pulse?: boolean;
  className?: string;
}

export default function AnimatedBadge({
  children,
  pulse = false,
  className = "",
}: AnimatedBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-flex items-center gap-2 bg-green/[0.08] border border-green/25 text-green text-xs font-semibold px-4 py-2 rounded-full tracking-widest ${className}`}
    >
      {pulse && (
        <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
      )}
      {children}
    </motion.div>
  );
}
