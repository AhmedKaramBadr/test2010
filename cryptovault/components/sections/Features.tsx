"use client";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { fadeUp, staggerContainer } from "@/lib/variants";

const FEATURES = [
  {
    icon: "⚡",
    title: "Lightning Execution",
    desc: "Sub-10ms order execution with MEV protection. Never miss a price movement again with our ultra-low latency infrastructure.",
  },
  {
    icon: "🔐",
    title: "Bank-Grade Security",
    desc: "Multi-party computation, hardware security modules, and 24/7 threat monitoring keep your assets untouchable.",
  },
  {
    icon: "📊",
    title: "Deep Analytics",
    desc: "Track P&L, portfolio allocation, on-chain flows, and whale movements — all surfaced in real-time dashboards.",
  },
  {
    icon: "🌐",
    title: "Cross-Chain DeFi",
    desc: "Access 50+ DEXs across Ethereum, Solana, Base, Arbitrum, and 180 other chains through a single unified interface.",
  },
  {
    icon: "🤖",
    title: "AI Strategy Engine",
    desc: "ML models trained on 8 years of on-chain data surface alpha signals before the crowd catches on.",
  },
  {
    icon: "💎",
    title: "NFT Portfolio",
    desc: "Floor price alerts, rarity scoring, and collection analytics to make smarter NFT investment decisions.",
  },
];

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{
        y: -6,
        scale: 1.01,
        borderColor: "rgba(0,255,135,0.35)",
        boxShadow: "0 0 40px rgba(0,255,135,0.12)",
      }}
      className="relative group bg-surface border border-white/[0.07] rounded-[1.75rem] p-8 overflow-hidden cursor-default transition-colors duration-300"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 rounded-[1.75rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,rgba(0,255,135,0.08),transparent_60%)]" />

      <div className="w-12 h-12 rounded-[0.9rem] flex items-center justify-center text-2xl mb-5 bg-gradient-to-br from-green/10 to-blue/10 border border-green/20">
        {icon}
      </div>
      <h3 className="font-head font-bold text-[1.05rem] mb-2 text-white">
        {title}
      </h3>
      <p className="text-muted text-sm font-light leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default function Features() {
  const { ref, controls } = useScrollReveal();

  return (
    <section
      id="features"
      className="px-[4%] py-24 bg-[radial-gradient(ellipse_at_50%_0,rgba(0,255,135,0.04)_0,transparent_60%)]"
    >
      {/* Section header */}
      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={controls}
        className="text-center mb-14"
      >
        <motion.div
          variants={fadeUp}
          className="inline-block text-green text-xs font-semibold tracking-[0.12em] uppercase mb-4"
        >
          Why CryptoVault
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="font-head text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.05] max-w-[600px] mx-auto mb-4"
        >
          Everything you need to trade smarter
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="text-muted max-w-[480px] mx-auto text-[1rem] font-light"
        >
          Professional-grade tools built for both newcomers and seasoned traders
          alike.
        </motion.p>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1100px] mx-auto"
      >
        {FEATURES.map((f) => (
          <FeatureCard key={f.title} {...f} />
        ))}
      </motion.div>
    </section>
  );
}
