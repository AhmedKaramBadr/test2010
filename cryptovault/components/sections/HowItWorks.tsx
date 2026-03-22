"use client";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/variants";

const STEPS = [
  {
    num: "1",
    icon: "🔗",
    title: "Connect Your Wallets",
    desc: "Import from MetaMask, Ledger, or paste any address. We support all major wallets and custodians across 180+ chains.",
  },
  {
    num: "2",
    icon: "⚙️",
    title: "Configure Strategies",
    desc: "Set up automated DCA plans, stop-losses, and yield optimization rules with our visual strategy builder.",
  },
  {
    num: "3",
    icon: "🚀",
    title: "Trade & Earn",
    desc: "Execute swaps, stake assets, and harvest yield — all from one place. Watch your portfolio grow in real time.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="px-[4%] py-24 bg-[radial-gradient(ellipse_at_50%_100%,rgba(14,165,233,0.05),transparent_60%)]"
    >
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
          Process
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="font-head text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.05] max-w-[600px] mx-auto mb-4"
        >
          Up and running in minutes
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="text-muted max-w-[480px] mx-auto text-[1rem] font-light"
        >
          Three simple steps to take command of your entire crypto portfolio.
        </motion.p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[900px] mx-auto"
      >
        {STEPS.map((step, i) => (
          <motion.div
            key={step.num}
            variants={fadeUp}
            custom={i}
            className="bg-surface border border-white/[0.07] rounded-[1.75rem] p-10 text-center relative overflow-hidden group hover:border-white/15 transition-colors duration-300"
          >
            {/* Step number badge */}
            <div className="w-12 h-12 rounded-full mx-auto mb-5 flex items-center justify-center font-head font-extrabold text-lg text-black bg-gradient-to-br from-green to-blue shadow-[0_0_20px_rgba(0,255,135,0.3)]">
              {step.num}
            </div>
            <div className="text-4xl mb-4">{step.icon}</div>
            <h3 className="font-head font-bold text-[1.1rem] mb-3 text-white">
              {step.title}
            </h3>
            <p className="text-muted text-sm font-light leading-relaxed">
              {step.desc}
            </p>

            {/* Subtle connector line for desktop */}
            {i < STEPS.length - 1 && (
              <div className="hidden md:block absolute top-1/3 -right-3 w-6 h-px bg-gradient-to-r from-green/30 to-transparent z-10" />
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
