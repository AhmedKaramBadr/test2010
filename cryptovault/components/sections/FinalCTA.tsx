"use client";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/variants";

export function FinalCTA() {
  return (
    <section
      id="cta"
      className="px-[4%] py-28 text-center bg-[radial-gradient(ellipse_at_50%_0,rgba(0,255,135,0.12),rgba(14,165,233,0.06)_40%,transparent_70%)]"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col items-center"
      >
        <motion.div
          variants={fadeUp}
          className="inline-flex items-center gap-2 bg-green/[0.08] border border-green/25 text-green text-xs font-semibold px-4 py-2 rounded-full mb-6 tracking-widest"
        >
          🔒 No credit card required
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="font-head text-[clamp(2rem,5vw,3.8rem)] font-extrabold tracking-[-0.04em] leading-[1.05] max-w-[700px] mx-auto mb-5"
        >
          Ready to{" "}
          <span className="gradient-text-full">unlock the future</span>
          <br />
          of crypto trading?
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-muted max-w-[440px] mx-auto font-light text-[1.05rem] mb-10"
        >
          Join 340,000+ traders who trust CryptoVault with their digital wealth.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="flex gap-4 flex-wrap justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="bg-gradient-to-r from-green to-blue text-black font-head font-bold text-base px-9 py-3.5 rounded-full glow-green glow-green-hover transition-all duration-200 tracking-wide"
          >
            Create Free Account
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04, y: -2, borderColor: "#00ff87", color: "#00ff87" }}
            whileTap={{ scale: 0.97 }}
            className="bg-transparent text-white font-medium text-base px-9 py-3.5 rounded-full border border-white/20 transition-all duration-200"
          >
            Talk to Sales ↗
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}

const FOOTER_LINKS = ["About", "Features", "Pricing", "Blog", "Careers", "Privacy", "Terms"];

export function Footer() {
  return (
    <footer className="bg-surface border-t border-white/[0.07] px-[4%] py-10 text-center">
      <div className="font-head text-xl font-extrabold gradient-text inline-block mb-3">
        ◈ CryptoVault
      </div>
      <div className="flex gap-6 justify-center flex-wrap mb-6">
        {FOOTER_LINKS.map((link) => (
          <a
            key={link}
            href="#"
            className="text-muted text-xs hover:text-white transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
      <p className="text-white/[0.2] text-xs">
        © 2025 CryptoVault Inc. All rights reserved. Not financial advice.
      </p>
    </footer>
  );
}

export default FinalCTA;
