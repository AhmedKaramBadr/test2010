"use client";
import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  glow?: boolean;
  featured?: boolean;
  className?: string;
}

export default function GlassCard({
  children,
  glow = false,
  featured = false,
  className = "",
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={
        glow
          ? {
              y: -6,
              scale: 1.01,
              borderColor: "rgba(0,255,135,0.35)",
              boxShadow: "0 0 40px rgba(0,255,135,0.12)",
            }
          : { y: -4 }
      }
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`
        relative bg-surface border rounded-[1.75rem] overflow-hidden
        transition-colors duration-300 cursor-default
        ${featured
          ? "border-green/40 shadow-[0_0_60px_rgba(0,255,135,0.1)] bg-gradient-to-br from-green/5 to-blue/[0.03]"
          : "border-white/[0.07]"
        }
        ${className}
      `}
      {...props}
    >
      {/* Inner glow on hover */}
      {glow && (
        <div className="absolute inset-0 rounded-[1.75rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,rgba(0,255,135,0.08),transparent_60%)]" />
      )}
      {children}
    </motion.div>
  );
}
