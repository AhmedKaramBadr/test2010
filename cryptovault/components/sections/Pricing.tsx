"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/variants";

const PLANS = [
  {
    name: "Free",
    mo: 0,
    yr: 0,
    period: "forever",
    features: [
      { text: "Track up to 3 wallets", active: true },
      { text: "Basic portfolio analytics", active: true },
      { text: "5 price alerts", active: true },
      { text: "AI strategy engine", active: false },
      { text: "Cross-chain swaps", active: false },
      { text: "Priority support", active: false },
    ],
    cta: "Get Started Free",
    featured: false,
  },
  {
    name: "Pro",
    mo: 29,
    yr: 19,
    period: "",
    features: [
      { text: "Unlimited wallets", active: true },
      { text: "Advanced analytics & P&L", active: true },
      { text: "Unlimited price alerts", active: true },
      { text: "AI strategy engine", active: true },
      { text: "Cross-chain swaps", active: true },
      { text: "Dedicated account manager", active: false },
    ],
    cta: "Start Pro Trial",
    featured: true,
    badge: "Most Popular",
  },
  {
    name: "Business",
    mo: 99,
    yr: 69,
    period: "",
    features: [
      { text: "Everything in Pro", active: true },
      { text: "Team access (up to 10)", active: true },
      { text: "API & webhook access", active: true },
      { text: "White-label dashboard", active: true },
      { text: "Custom integrations", active: true },
      { text: "Dedicated account manager", active: true },
    ],
    cta: "Contact Sales",
    featured: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section
      id="pricing"
      className="px-[4%] py-24 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,255,135,0.03),transparent_60%)]"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="text-center mb-12"
      >
        <motion.div
          variants={fadeUp}
          className="inline-block text-green text-xs font-semibold tracking-[0.12em] uppercase mb-4"
        >
          Pricing
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="font-head text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.05] max-w-[600px] mx-auto mb-4"
        >
          Simple, transparent pricing
        </motion.h2>
        <motion.p variants={fadeUp} className="text-muted max-w-[480px] mx-auto text-[1rem] font-light">
          Start free, scale when you're ready. No hidden fees.
        </motion.p>
      </motion.div>

      {/* Toggle */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex items-center gap-3 justify-center mb-12"
      >
        <span className={`text-sm ${!yearly ? "text-white" : "text-muted"} transition-colors`}>Monthly</span>
        <button
          onClick={() => setYearly(!yearly)}
          className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
            yearly ? "bg-gradient-to-r from-green to-blue" : "bg-surface2"
          }`}
          aria-label="Toggle billing"
        >
          <motion.div
            animate={{ x: yearly ? 22 : 2 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-[3px] w-[18px] h-[18px] rounded-full bg-white"
          />
        </button>
        <span className={`text-sm ${yearly ? "text-white" : "text-muted"} transition-colors flex items-center gap-2`}>
          Yearly
          <span className="bg-green/10 text-green text-xs font-semibold px-2 py-0.5 rounded-full">
            Save 30%
          </span>
        </span>
      </motion.div>

      {/* Plans */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[980px] mx-auto"
      >
        {PLANS.map((plan) => (
          <motion.div
            key={plan.name}
            variants={fadeUp}
            whileHover={{ y: -5 }}
            className={`relative rounded-[1.75rem] p-9 transition-all duration-300 ${
              plan.featured
                ? "border border-green/40 bg-gradient-to-br from-green/5 to-blue/[0.03] bg-surface shadow-[0_0_60px_rgba(0,255,135,0.1)]"
                : "border border-white/[0.07] bg-surface"
            }`}
          >
            {plan.badge && (
              <div className="absolute top-5 right-5 bg-gradient-to-r from-green to-blue text-black text-xs font-bold font-head px-3 py-1 rounded-full">
                {plan.badge}
              </div>
            )}

            <div className="text-muted text-xs font-semibold font-head tracking-[0.1em] uppercase mb-3">
              {plan.name}
            </div>

            <div className="font-head font-extrabold text-[3rem] leading-none mb-1">
              <AnimatePresence mode="wait">
                <motion.span
                  key={yearly ? "yr" : "mo"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  ${yearly ? plan.yr : plan.mo}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="text-muted text-xs mb-8">
              per month
              {plan.period
                ? `, ${plan.period}`
                : yearly
                ? ", billed annually"
                : ", billed monthly"}
            </div>

            <ul className="space-y-3 mb-9">
              {plan.features.map((f) => (
                <li
                  key={f.text}
                  className={`flex items-start gap-2.5 text-sm font-light ${
                    f.active ? "text-muted" : "text-white/25"
                  }`}
                >
                  <span
                    className={`font-bold text-sm mt-0.5 flex-shrink-0 ${
                      f.active ? "text-green" : "text-white/25"
                    }`}
                  >
                    {f.active ? "✓" : "✕"}
                  </span>
                  {f.text}
                </li>
              ))}
            </ul>

            <motion.button
              whileHover={plan.featured ? { opacity: 0.9 } : { borderColor: "#00ff87", color: "#00ff87" }}
              whileTap={{ scale: 0.97 }}
              className={`w-full py-3.5 rounded-[1rem] font-head font-bold text-sm tracking-wide transition-all duration-200 ${
                plan.featured
                  ? "bg-gradient-to-r from-green to-blue text-black shadow-[0_0_25px_rgba(0,255,135,0.25)] hover:shadow-[0_0_40px_rgba(0,255,135,0.4)]"
                  : "bg-transparent text-white border border-white/20"
              }`}
            >
              {plan.cta}
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
