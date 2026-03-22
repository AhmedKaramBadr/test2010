"use client";
import { motion } from "framer-motion";

const SPARKLINE = [40, 55, 45, 60, 52, 70, 65, 80, 72, 88, 82, 96];
const PORTFOLIO = [
  { sym: "BTC", pct: 42, color: "#f7931a" },
  { sym: "ETH", pct: 28, color: "#627eea" },
  { sym: "SOL", pct: 18, color: "#9945ff" },
  { sym: "Other", pct: 12, color: "#00ff87" },
];

function Sparkline({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const H = 40;
  const W = 120;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - ((v - min) / (max - min)) * H;
    return `${x},${y}`;
  });
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="overflow-visible">
      <defs>
        <linearGradient id="spark-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00ff87" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#00ff87" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke="#00ff87"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-16 max-w-[760px] mx-auto"
    >
      {/* Glow behind card */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-green/10 to-blue/5 blur-2xl scale-105 pointer-events-none" />

      <div className="relative bg-surface/90 backdrop-blur-2xl border border-white/[0.1] rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)]">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-green/60" />
          </div>
          <div className="font-head text-xs font-semibold text-white/40 tracking-widest">
            PORTFOLIO OVERVIEW
          </div>
          <div className="text-xs text-muted">Live ●</div>
        </div>

        <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Total value */}
          <div className="sm:col-span-2 bg-white/[0.03] rounded-2xl p-5 border border-white/[0.06]">
            <div className="text-xs text-muted mb-1 tracking-wide">Total Portfolio Value</div>
            <div className="font-head text-[2rem] font-extrabold text-white mb-1">
              $284,931.42
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 text-sm font-semibold">▲ +12.4%</span>
              <span className="text-muted text-xs">vs last month</span>
            </div>
            <div className="mt-4">
              <Sparkline data={SPARKLINE} />
            </div>
          </div>

          {/* Allocation */}
          <div className="bg-white/[0.03] rounded-2xl p-5 border border-white/[0.06]">
            <div className="text-xs text-muted mb-4 tracking-wide">Allocation</div>
            <div className="space-y-3">
              {PORTFOLIO.map((p) => (
                <div key={p.sym}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-white/70 font-medium">{p.sym}</span>
                    <span className="text-muted">{p.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${p.pct}%` }}
                      transition={{ duration: 0.8, delay: 0.6 + PORTFOLIO.indexOf(p) * 0.1, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ background: p.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom row: mini stats */}
          {[
            { label: "24h Volume", val: "$1.24M", up: true },
            { label: "Open P&L", val: "+$34,211", up: true },
            { label: "Active Positions", val: "14", up: null },
          ].map((s) => (
            <div key={s.label} className="bg-white/[0.03] rounded-2xl p-4 border border-white/[0.06]">
              <div className="text-xs text-muted mb-1">{s.label}</div>
              <div className={`font-head font-bold text-lg ${s.up === true ? "text-emerald-400" : s.up === false ? "text-red-400" : "text-white"}`}>
                {s.val}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
