"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/variants";

const TESTIMONIALS = [
  {
    quote:
      "CryptoVault completely changed how I manage my DeFi positions. The cross-chain analytics alone saved me thousands in impermanent loss.",
    name: "Alex Kim",
    role: "DeFi Yield Farmer · Seoul",
    initials: "AK",
    color: "rgba(0,255,135,0.15)",
    textColor: "#00ff87",
  },
  {
    quote:
      "The AI signals are genuinely impressive. I caught the last three major rotations early because of the whale flow alerts. Worth every penny.",
    name: "Sofia Reyes",
    role: "Professional Trader · Mexico City",
    initials: "SR",
    color: "rgba(14,165,233,0.15)",
    textColor: "#0ea5e9",
  },
  {
    quote:
      "As a fund manager, I need institutional-grade security without sacrificing speed. CryptoVault delivers both — finally a tool built for professionals.",
    name: "Thomas Nkosi",
    role: "Crypto Fund Manager · London",
    initials: "TN",
    color: "rgba(129,140,248,0.15)",
    textColor: "#818cf8",
  },
  {
    quote:
      "I've tried every portfolio tracker out there. Nothing comes close to the real-time accuracy and depth of CryptoVault's on-chain analytics.",
    name: "Mia Laurent",
    role: "NFT Collector · Paris",
    initials: "ML",
    color: "rgba(0,255,135,0.12)",
    textColor: "#00ff87",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const t = TESTIMONIALS[current];

  return (
    <section id="testimonials" className="px-[4%] py-24 bg-bg">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="text-center mb-14"
      >
        <motion.div
          variants={fadeUp}
          className="inline-block text-green text-xs font-semibold tracking-[0.12em] uppercase mb-4"
        >
          Testimonials
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="font-head text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.05] max-w-[600px] mx-auto"
        >
          Trusted by traders worldwide
        </motion.h2>
      </motion.div>

      {/* Main testimonial card */}
      <div className="max-w-[680px] mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="bg-surface border border-white/[0.07] rounded-[1.75rem] p-10 relative overflow-hidden"
          >
            {/* Quote mark */}
            <div className="absolute top-5 right-8 font-head text-[6rem] leading-none text-green/[0.06] select-none">
              "
            </div>

            <p className="text-muted text-[1.05rem] font-light italic leading-relaxed mb-8 relative z-10">
              {t.quote}
            </p>

            <div className="flex items-center gap-4">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center font-head font-bold text-base flex-shrink-0"
                style={{ background: t.color, color: t.textColor }}
              >
                {t.initials}
              </div>
              <div>
                <div className="font-head font-semibold text-sm text-white">
                  {t.name}
                </div>
                <div className="text-muted text-xs mt-0.5">{t.role}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex gap-3 justify-center mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "bg-green w-6" : "bg-white/15 w-2"
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
