"use client";
import { motion } from "framer-motion";

const LOGOS = [
  { name: "Coinbase", icon: "🔵" },
  { name: "Binance", icon: "🟡" },
  { name: "Kraken", icon: "🟣" },
  { name: "Uniswap", icon: "🦄" },
  { name: "Aave", icon: "👻" },
  { name: "Compound", icon: "🌿" },
  { name: "Chainlink", icon: "🔗" },
  { name: "Arbitrum", icon: "⚡" },
  { name: "Polygon", icon: "💜" },
  { name: "Solana", icon: "◎" },
];

const doubled = [...LOGOS, ...LOGOS];

export default function Trusted() {
  return (
    <div className="relative overflow-hidden border-t border-b border-white/[0.07] py-5">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee gap-16">
        {doubled.map((logo, i) => (
          <div
            key={i}
            className="flex items-center gap-3 whitespace-nowrap text-muted text-[0.95rem] font-semibold font-head tracking-wide hover:text-white transition-colors duration-200 cursor-default"
          >
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-surface text-base">
              {logo.icon}
            </div>
            {logo.name}
          </div>
        ))}
      </div>
    </div>
  );
}
