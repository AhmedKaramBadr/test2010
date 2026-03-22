"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/variants";

const FAQS = [
  {
    q: "Is CryptoVault non-custodial?",
    a: "Yes — we never hold your assets or private keys. We connect to your existing wallets in read-only mode for analytics, and use smart contract routing for swaps. You maintain full custody at all times.",
  },
  {
    q: "Which blockchains are supported?",
    a: "We support 180+ EVM and non-EVM chains including Ethereum, Solana, Base, Arbitrum, Optimism, Polygon, BNB Chain, Avalanche, and many more. New chains are added monthly.",
  },
  {
    q: "How does the AI strategy engine work?",
    a: "Our models analyze on-chain flows, exchange order books, social sentiment, and 50+ technical indicators in real time. They surface actionable signals and can execute pre-approved strategies automatically.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Absolutely. No contracts, no cancellation fees. Cancel from your dashboard in under 30 seconds and you'll retain access until the end of your current billing period.",
  },
  {
    q: "Is my data secure?",
    a: "All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We undergo quarterly SOC 2 Type II audits and do not sell or share your data with third parties.",
  },
  {
    q: "Do you offer an API?",
    a: "Yes — our REST and WebSocket APIs are available on Business plans. Full documentation, SDKs in Python/JS/Go, and webhook support are included. Rate limits scale with your plan.",
  },
];

function FAQItem({ q, a, idx }: { q: string; a: string; idx: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      variants={fadeUp}
      className="bg-surface border border-white/[0.07] rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 font-head font-semibold text-[0.95rem] hover:text-green transition-colors duration-200"
      >
        <span>{q}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.28 }}
          className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs flex-shrink-0 transition-colors ${
            open ? "border-green text-green" : "border-white/20 text-muted"
          }`}
        >
          ▾
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-muted text-sm font-light leading-relaxed">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="px-[4%] py-24 bg-bg">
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
          FAQ
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="font-head text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.05]"
        >
          Common questions
        </motion.h2>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-[720px] mx-auto flex flex-col gap-3"
      >
        {FAQS.map((faq, i) => (
          <FAQItem key={i} idx={i} q={faq.q} a={faq.a} />
        ))}
      </motion.div>
    </section>
  );
}
