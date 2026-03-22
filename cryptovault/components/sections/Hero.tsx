"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/variants";
import DashboardPreview from "@/components/ui/DashboardPreview";

const COINS = [
  { sym: "₿", color: "#f7931a", top: "18%", left: "8%" },
  { sym: "Ξ", color: "#627eea", top: "30%", left: "88%" },
  { sym: "◎", color: "#9945ff", top: "65%", left: "6%" },
  { sym: "⬡", color: "#f0b90b", top: "70%", left: "85%" },
  { sym: "◈", color: "#2775ca", top: "12%", left: "72%" },
  { sym: "⬦", color: "#26a17b", top: "80%", left: "45%" },
];

const FLOAT_ANIMS = [
  { y: [-22, 0], rotate: [8, 0], duration: 4 },
  { y: [-30, 0], rotate: [-6, 0], duration: 5 },
  { y: [-18, 0], rotate: [12, 0], duration: 3.5 },
];

const STATS = [
  { val: "$4.2B+", label: "Assets Managed" },
  { val: "340K+", label: "Active Traders" },
  { val: "180+", label: "Supported Chains" },
  { val: "0.01s", label: "Avg Execution" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const glowY = useTransform(scrollY, [0, 600], [0, 80]);
  const coinsY = useTransform(scrollY, [0, 600], [0, 40]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-[4%] pt-32 pb-16 overflow-hidden"
    >
      {/* Background glow */}
      <motion.div
        style={{ y: glowY }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
        style={{
          y: glowY,
          background:
            "radial-gradient(ellipse, rgba(0,255,135,0.12) 0%, rgba(14,165,233,0.06) 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Floating coins */}
      <motion.div
        style={{ y: coinsY }}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        {COINS.map((coin, i) => {
          const anim = FLOAT_ANIMS[i % 3];
          return (
            <motion.div
              key={i}
              className="absolute w-[52px] h-[52px] rounded-full flex items-center justify-center bg-surface backdrop-blur-sm"
              style={{
                top: coin.top,
                left: coin.left,
                border: `1px solid ${coin.color}40`,
                boxShadow: `0 8px 32px rgba(0,0,0,0.4)`,
              }}
              animate={{
                y: anim.y,
                rotate: anim.rotate,
              }}
              transition={{
                duration: anim.duration,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            >
              <span
                className="text-2xl font-extrabold font-head"
                style={{ color: coin.color }}
              >
                {coin.sym}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center"
      >
        {/* Badge */}
        <motion.div
          variants={fadeUp}
          className="inline-flex items-center gap-2 bg-green/[0.08] border border-green/25 text-green text-xs font-semibold px-4 py-2 rounded-full mb-8 tracking-widest"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
          Live on Mainnet · 99.9% Uptime
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="font-head text-[clamp(2.8rem,7vw,5.5rem)] font-extrabold tracking-[-0.04em] leading-[1.0] max-w-[850px] mb-6"
          style={{
            background:
              "linear-gradient(160deg, #fff 30%, rgba(255,255,255,0.5))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Take Control of Your{" "}
          <span className="gradient-text">Digital Assets</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={fadeUp}
          className="text-muted text-lg max-w-[500px] font-light leading-relaxed mb-10"
        >
          The most powerful crypto portfolio manager. Real-time analytics,
          seamless swaps, and institutional-grade security — all in one elegant
          dashboard.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          className="flex gap-4 flex-wrap justify-center mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="bg-gradient-to-r from-green to-blue text-black font-head font-bold text-base px-9 py-3.5 rounded-full glow-green glow-green-hover transition-all duration-200 tracking-wide"
          >
            Start Free Trial
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04, y: -2, borderColor: "#00ff87" }}
            whileTap={{ scale: 0.97 }}
            className="bg-transparent text-white font-medium text-base px-9 py-3.5 rounded-full border border-white/20 hover:border-green hover:text-green transition-all duration-200"
          >
            View Demo ↗
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={staggerContainer}
          className="flex gap-10 flex-wrap justify-center"
        >
          {STATS.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="text-center">
              <div className="font-head text-[1.9rem] font-extrabold gradient-text">
                {s.val}
              </div>
              <div className="text-xs text-muted tracking-[0.1em] uppercase mt-1">
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Dashboard preview visual */}
      <DashboardPreview />
    </section>
  );
}
