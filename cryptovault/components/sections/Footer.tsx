"use client";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/variants";

const FOOTER_COLS = [
  {
    heading: "Product",
    links: ["Features", "Pricing", "Changelog", "Roadmap", "API Docs"],
  },
  {
    heading: "Company",
    links: ["About", "Blog", "Careers", "Press Kit", "Contact"],
  },
  {
    heading: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"],
  },
];

const SOCIALS = [
  { label: "𝕏", href: "#" },
  { label: "in", href: "#" },
  { label: "gh", href: "#" },
  { label: "dc", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/[0.07]">
      {/* Main footer grid */}
      <div className="px-[4%] pt-16 pb-10 max-w-[1100px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="font-head text-[1.3rem] font-extrabold gradient-text inline-block mb-4">
              ◈ CryptoVault
            </div>
            <p className="text-muted text-sm font-light leading-relaxed mb-6 max-w-[220px]">
              The most powerful crypto portfolio manager for serious traders.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ scale: 1.1, borderColor: "rgba(0,255,135,0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg border border-white/[0.1] flex items-center justify-center text-muted text-xs font-bold font-head hover:text-white transition-colors duration-200"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <div key={col.heading}>
              <div className="text-xs font-head font-semibold tracking-[0.1em] uppercase text-white/50 mb-5">
                {col.heading}
              </div>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-muted text-sm font-light hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/[0.22] text-xs">
            © 2025 CryptoVault Inc. All rights reserved.
          </p>
          <p className="text-white/[0.16] text-xs italic">
            Not financial advice. Crypto assets are volatile and risky.
          </p>
        </div>
      </div>
    </footer>
  );
}
