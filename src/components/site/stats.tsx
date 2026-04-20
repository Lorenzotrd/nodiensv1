"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Database, Layers, Network, Zap } from "lucide-react";

import { CoinIcon } from "@/components/site/coin-icons";

interface TickerCoin {
  symbol: string;
  cgId: string;
  fallback: number;
}

const TICKER_COINS: TickerCoin[] = [
  { symbol: "BTC", cgId: "bitcoin", fallback: 73484.43 },
  { symbol: "ETH", cgId: "ethereum", fallback: 3418.22 },
  { symbol: "SOL", cgId: "solana", fallback: 176.34 },
  { symbol: "BNB", cgId: "binancecoin", fallback: 611.45 },
  { symbol: "XRP", cgId: "ripple", fallback: 0.52 },
  { symbol: "DOGE", cgId: "dogecoin", fallback: 0.158 },
  { symbol: "ADA", cgId: "cardano", fallback: 0.451 },
  { symbol: "AVAX", cgId: "avalanche-2", fallback: 42.3 },
  { symbol: "LINK", cgId: "chainlink", fallback: 14.2 },
  { symbol: "DOT", cgId: "polkadot", fallback: 7.85 },
];

function formatPrice(value: number): string {
  if (value >= 1000) {
    return `$${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
  }
  if (value >= 1) {
    return `$${value.toFixed(2)}`;
  }
  return `$${value.toFixed(4)}`;
}

const STATS = [
  { icon: Database, label: "Assets covered", value: "4,000+" },
  { icon: Layers, label: "Data sources", value: "60+" },
  { icon: Network, label: "Signals / day", value: "12M" },
  { icon: Zap, label: "Median alert latency", value: "< 1s" },
];

function usePrices(): Record<string, number> {
  const [prices, setPrices] = useState<Record<string, number>>(() =>
    Object.fromEntries(TICKER_COINS.map((c) => [c.symbol, c.fallback])),
  );

  useEffect(() => {
    let cancelled = false;
    const fetchPrices = async () => {
      try {
        const ids = TICKER_COINS.map((c) => c.cgId).join(",");
        const res = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`,
          { cache: "no-store" },
        );
        if (!res.ok) return;
        const data: Record<string, { usd: number }> = await res.json();
        if (cancelled) return;
        const next: Record<string, number> = {};
        for (const c of TICKER_COINS) {
          const usd = data[c.cgId]?.usd;
          next[c.symbol] = typeof usd === "number" ? usd : c.fallback;
        }
        setPrices(next);
      } catch {
        // keep fallback prices on failure
      }
    };
    void fetchPrices();
    const id = setInterval(fetchPrices, 60_000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return prices;
}

export function Stats() {
  return (
    <section
      id="resources"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground"
          >
            <span className="size-1 rounded-full bg-[#FF8B3D]" />
            Scale
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-4 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            <span className="gradient-text">
              4,000 assets. One intelligence layer.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground"
          >
            Millions of structured and unstructured data points, cleaned,
            structured, and surfaced as signal.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.06, duration: 0.6 }}
                className="glass-button flex flex-col items-center rounded-3xl p-6 text-center transition-transform duration-300 hover:-translate-y-0.5 sm:items-start sm:text-left"
              >
                <Icon className="size-5 text-[#FF8B3D]" />
                <div className="mt-4 font-heading text-3xl font-semibold tracking-tight">
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {s.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        <PriceTicker />
      </div>
    </section>
  );
}

function PriceTicker() {
  const prices = usePrices();
  const items = [...TICKER_COINS, ...TICKER_COINS];
  return (
    <div className="glass-button relative mt-16 overflow-hidden rounded-md py-3">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#141414] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#141414] to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-10">
        {items.map((c, i) => (
          <div
            key={`${c.symbol}-${i}`}
            className="inline-flex shrink-0 items-center gap-2.5"
          >
            <CoinIcon symbol={c.symbol} size={22} />
            <span className="font-heading text-sm font-semibold text-foreground/90">
              {c.symbol}
            </span>
            <span className="font-mono text-sm text-foreground/60">
              {formatPrice(prices[c.symbol] ?? c.fallback)}
            </span>
            {i < items.length - 1 && (
              <span className="ml-6 inline-block h-3 w-px bg-white/12" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
