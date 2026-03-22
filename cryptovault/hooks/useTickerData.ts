"use client";
import { useState, useEffect } from "react";

export interface TickerItem {
  sym: string;
  price: string;
  chg: string;
  pos: boolean;
  rawPrice: number;
  rawChg: number;
}

const BASE_PRICES: Record<string, number> = {
  BTC: 67420.5,
  ETH: 3518.22,
  SOL: 182.44,
  BNB: 608.17,
  XRP: 0.628,
  ADA: 0.487,
  AVAX: 38.9,
  DOT: 7.42,
  LINK: 14.88,
  MATIC: 0.882,
};

function formatPrice(p: number): string {
  if (p >= 1000) return p.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (p >= 1) return p.toFixed(2);
  return p.toFixed(3);
}

function nudge(val: number, pct: number): number {
  const delta = val * pct * (Math.random() - 0.5) * 2;
  return Math.max(0.001, val + delta);
}

export function useTickerData(updateInterval = 3000): TickerItem[] {
  const [prices, setPrices] = useState<Record<string, number>>(BASE_PRICES);
  const [changes, setChanges] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      Object.keys(BASE_PRICES).map((sym) => [sym, (Math.random() - 0.45) * 6])
    )
  );

  useEffect(() => {
    const id = setInterval(() => {
      setPrices((prev) => {
        const next = { ...prev };
        // Randomly nudge 3 coins per tick to feel live
        const keys = Object.keys(next);
        const toUpdate = keys.sort(() => Math.random() - 0.5).slice(0, 3);
        toUpdate.forEach((k) => { next[k] = nudge(prev[k], 0.003); });
        return next;
      });
      setChanges((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((k) => {
          next[k] = next[k] + (Math.random() - 0.5) * 0.1;
          next[k] = Math.max(-15, Math.min(15, next[k]));
        });
        return next;
      });
    }, updateInterval);
    return () => clearInterval(id);
  }, [updateInterval]);

  return Object.entries(prices).map(([sym, rawPrice]) => {
    const rawChg = changes[sym] ?? 0;
    return {
      sym,
      rawPrice,
      rawChg,
      price: formatPrice(rawPrice),
      chg: `${rawChg >= 0 ? "+" : ""}${rawChg.toFixed(2)}`,
      pos: rawChg >= 0,
    };
  });
}
