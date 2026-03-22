"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useTickerData } from "@/hooks/useTickerData";

export default function Ticker() {
  const ticks = useTickerData(2800);
  const tripled = [...ticks, ...ticks, ...ticks];

  return (
    <div className="relative overflow-hidden bg-surface border-t border-b border-white/[0.07] py-5">
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />
      <div className="flex w-max gap-12 hover:[animation-play-state:paused]" style={{ animation: "marquee 32s linear infinite" }}>
        {tripled.map((t, i) => (
          <div key={`${t.sym}-${i}`} className="flex items-center gap-3 whitespace-nowrap">
            <span className="font-head font-bold text-[0.95rem] text-white">{t.sym}</span>
            <AnimatePresence mode="wait">
              <motion.span key={t.price} initial={{ opacity: 0.6, y: -4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="text-muted text-sm tabular-nums">${t.price}</motion.span>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.span key={t.chg} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className={`text-xs font-semibold px-2 py-0.5 rounded-md tabular-nums ${t.pos ? "text-emerald-400 bg-emerald-400/10" : "text-red-400 bg-red-400/10"}`}>{t.chg}%</motion.span>
            </AnimatePresence>
            <span className="w-1 h-1 rounded-full bg-white/15" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── legacy static data kept for reference ───
const _TICKS = [
  { sym: "BTC", price: "67,420.50", chg: "+2.14", pos: true },
  { sym: "ETH", price: "3,518.22", chg: "+1.87", pos: true },
  { sym: "SOL", price: "182.44", chg: "+4.31", pos: true },
  { sym: "BNB", price: "608.17", chg: "-0.42", pos: false },
  { sym: "XRP", price: "0.628", chg: "+0.91", pos: true },
  { sym: "ADA", price: "0.487", chg: "-1.22", pos: false },
  { sym: "AVAX", price: "38.90", chg: "+3.55", pos: true },
  { sym: "DOT", price: "7.42", chg: "+0.68", pos: true },
  { sym: "LINK", price: "14.88", chg: "+2.01", pos: true },
  { sym: "MATIC", price: "0.882", chg: "-0.78", pos: false },
];

const tripled = [...TICKS, ...TICKS, ...TICKS];

export default function Ticker() {
  return (
    <div className="relative overflow-hidden bg-surface border-t border-b border-white/[0.07] py-5">
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee-slow gap-12 hover:[animation-play-state:paused]">
        {tripled.map((t, i) => (
          <div key={i} className="flex items-center gap-3 whitespace-nowrap">
            <span className="font-head font-bold text-[0.95rem]">{t.sym}</span>
            <span className="text-muted text-sm">${t.price}</span>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                t.pos
                  ? "text-emerald-400 bg-emerald-400/10"
                  : "text-red-400 bg-red-400/10"
              }`}
            >
              {t.chg}%
            </span>
            <span className="w-1 h-1 rounded-full bg-white/15" />
          </div>
        ))}
      </div>
    </div>
  );
}
