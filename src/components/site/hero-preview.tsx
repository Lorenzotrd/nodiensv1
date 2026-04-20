"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Search,
  Star,
  TrendingUp,
} from "lucide-react";

import { CoinIcon } from "@/components/site/coin-icons";

const FEED = [
  { asset: "ETH", delta: "+4.2%", sentiment: 82, vol: "high", trend: "up" as const },
  { asset: "SOL", delta: "+2.1%", sentiment: 67, vol: "med", trend: "up" as const },
  { asset: "ARB", delta: "-1.3%", sentiment: 41, vol: "med", trend: "down" as const },
  { asset: "TIA", delta: "+8.7%", sentiment: 74, vol: "high", trend: "up" as const },
  { asset: "LINK", delta: "-0.8%", sentiment: 52, vol: "low", trend: "down" as const },
];

const SIGNALS = [
  { label: "Sentiment shift", value: "ETH", tone: "text-emerald-400" },
  { label: "Whale flow", value: "SOL", tone: "text-cyan-300" },
  { label: "Narrative heat", value: "AI + DePIN", tone: "text-orange-300" },
];

export function HeroPreview() {
  return (
    <div className="glass glow relative overflow-hidden rounded-[1.75rem] p-3 sm:p-4">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      <div className="noise relative" />
      <div className="grid gap-3 lg:grid-cols-[1fr_340px]">
        <div className="flex flex-col gap-3">
          <FeedCard />
          <SignalsCard />
        </div>
        <CoinDetailPhone />
      </div>
    </div>
  );
}

function FeedCard() {
  return (
    <div className="relative rounded-2xl border border-white/8 bg-[oklch(0.09_0.03_280/0.6)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="size-4 text-brand-300" />
          <h3 className="text-sm font-medium tracking-tight">Unified Market Feed</h3>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-white/8 bg-white/[0.03] px-2 py-1 text-[0.68rem] text-muted-foreground">
          <Search className="size-3" />
          <span>X · Reddit · Telegram</span>
        </div>
      </div>
      <div className="divide-y divide-white/5">
        {FEED.map((row, i) => (
          <motion.div
            key={row.asset}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.08, duration: 0.5 }}
            className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-3 py-2.5"
          >
            <CoinIcon symbol={row.asset} size={28} />
            <div className="min-w-0">
              <div className="text-sm font-medium">{row.asset}</div>
              <div className="font-mono text-[0.65rem] text-muted-foreground">
                sentiment {row.sentiment} · vol {row.vol}
              </div>
            </div>
            <Sparkline up={row.trend === "up"} seed={i} />
            <div
              className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-mono text-[0.7rem] ${
                row.trend === "up"
                  ? "bg-emerald-500/10 text-emerald-300"
                  : "bg-rose-500/10 text-rose-300"
              }`}
            >
              {row.trend === "up" ? (
                <ArrowUpRight className="size-3" />
              ) : (
                <ArrowDownRight className="size-3" />
              )}
              {row.delta}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SignalsCard() {
  return (
    <div className="relative rounded-2xl border border-white/8 bg-[oklch(0.09_0.03_280/0.6)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="size-4 text-brand-300" />
          <h3 className="text-sm font-medium tracking-tight">Early Signals</h3>
        </div>
        <span className="text-[0.68rem] text-muted-foreground">live</span>
      </div>
      <ul className="grid grid-cols-3 gap-2">
        {SIGNALS.map((s, i) => {
          const isTicker = /^[A-Z]{2,5}$/.test(s.value);
          return (
            <motion.li
              key={s.label}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.12 }}
              className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5"
            >
              <div className="text-[0.6rem] uppercase tracking-wider text-muted-foreground">
                {s.label}
              </div>
              <div
                className={`mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-medium ${s.tone}`}
              >
                {isTicker && <CoinIcon symbol={s.value} size={16} />}
                {s.value}
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

function CoinDetailPhone() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[320px] animate-float"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[oklch(0.12_0.03_290)] to-[oklch(0.08_0.025_290)] p-3 shadow-[0_40px_100px_-30px_rgb(139_63_232/0.6)]">
        <div className="mx-auto mb-2 flex items-center justify-center gap-1">
          <div className="h-1 w-16 rounded-full bg-white/10" />
        </div>

        <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ArrowLeft className="size-3.5" />
            <Search className="size-3.5" />
            <span className="flex-1">Bitcoin</span>
            <span className="text-[0.65rem]">✕</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CoinIcon symbol="BTC" size={28} />
            <div>
              <div className="text-sm font-medium">Bitcoin</div>
              <div className="text-[0.65rem] text-muted-foreground">BTC</div>
            </div>
          </div>
          <button className="grid size-7 place-items-center rounded-full border border-white/10 bg-white/[0.02]">
            <Star className="size-3.5 text-muted-foreground" />
          </button>
        </div>

        <div className="mt-2">
          <div className="font-heading text-[1.6rem] font-semibold tracking-tight">
            $73,484.43
          </div>
          <div className="mt-1 flex items-center justify-between text-[0.7rem]">
            <span className="text-muted-foreground">1 day percentage change</span>
            <span className="rounded-md bg-rose-500/10 px-1.5 py-0.5 font-mono text-rose-300">
              -8.7%
            </span>
          </div>
        </div>

        <div className="mt-3">
          <PriceChart />
          <div className="mt-2 flex items-center justify-between text-[0.58rem] font-mono text-muted-foreground">
            {["1D", "1W", "1M", "YTD", "1Y", "5Y", "All"].map((t, i) => (
              <span
                key={t}
                className={
                  i === 0
                    ? "rounded-md bg-brand-500/25 px-1.5 py-0.5 text-brand-100"
                    : ""
                }
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <button className="mt-4 w-full rounded-xl bg-gradient-to-r from-[#FF8A3D] to-[#F5B400] py-2 text-[0.72rem] font-semibold text-[#1a0b00] shadow-[0_8px_20px_-6px_rgb(255_138_61/0.45)]">
          ☆ ADD TO WATCHLIST
        </button>

        <div className="mt-3 flex gap-1 rounded-xl border border-white/6 bg-white/[0.02] p-1 text-[0.65rem]">
          <span className="flex-1 rounded-lg bg-gradient-to-r from-brand-500 to-brand-400 py-1 text-center font-medium text-white shadow-[0_4px_12px_-4px_rgb(139_63_232/0.6)]">
            Summary
          </span>
          <span className="flex-1 py-1 text-center text-muted-foreground">
            Community
          </span>
          <span className="flex-1 py-1 text-center text-muted-foreground">
            Financials
          </span>
        </div>

        <div className="mt-3 rounded-xl border border-white/6 bg-white/[0.02] p-3">
          <div className="flex items-center justify-between text-[0.65rem] text-muted-foreground">
            <span>SENTIMENT INDEX</span>
            <span className="grid size-3 place-items-center rounded-full border border-white/15 text-[0.5rem]">
              i
            </span>
          </div>
          <SentimentGauge value={72} />
        </div>
      </div>
    </motion.div>
  );
}

function PriceChart() {
  const pts = Array.from({ length: 60 }, (_, i) => {
    const y =
      28 - Math.sin(i * 0.24) * 5 + Math.cos(i * 0.6) * 3 + (i < 30 ? -i * 0.12 : (i - 30) * 0.3);
    return `${(i / 59) * 280},${y + 10}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 280 60" className="h-14 w-full" aria-hidden>
      <defs>
        <linearGradient id="phone-line" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#FFB270" />
          <stop offset="100%" stopColor="#F5B400" />
        </linearGradient>
        <linearGradient id="phone-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgb(255 138 61 / 0.3)" />
          <stop offset="100%" stopColor="rgb(255 138 61 / 0)" />
        </linearGradient>
      </defs>
      <polygon points={`0,60 ${pts} 280,60`} fill="url(#phone-fill)" />
      <polyline
        points={pts}
        fill="none"
        stroke="url(#phone-line)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SentimentGauge({ value }: { value: number }) {
  const angle = -90 + (value / 100) * 180;
  return (
    <div className="relative mt-2 flex justify-center">
      <svg viewBox="0 0 200 110" className="w-full max-w-[220px]" aria-hidden>
        <defs>
          <linearGradient id="gauge" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#E8443A" />
            <stop offset="50%" stopColor="#F5B400" />
            <stop offset="100%" stopColor="#2ED47A" />
          </linearGradient>
        </defs>
        <path
          d="M 18 100 A 82 82 0 0 1 182 100"
          fill="none"
          stroke="url(#gauge)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <g transform={`rotate(${angle} 100 100)`}>
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="32"
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="100" cy="100" r="6" fill="#fff" />
        </g>
      </svg>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
        <div className="font-heading text-lg font-semibold text-emerald-300">
          {value}
        </div>
        <div className="text-[0.55rem] uppercase tracking-wider text-muted-foreground">
          Bullish
        </div>
      </div>
    </div>
  );
}

function Sparkline({ up, seed }: { up: boolean; seed: number }) {
  const points = Array.from({ length: 18 }, (_, i) => {
    const noise = Math.sin(seed * 1.7 + i * 0.6) * 4 + Math.cos(i * 0.9) * 2;
    const drift = up ? -i * 0.4 : i * 0.4;
    return `${i * 3.2},${14 + noise + drift}`;
  }).join(" ");
  const stroke = up ? "oklch(0.78 0.18 160)" : "oklch(0.7 0.2 25)";
  return (
    <svg width="64" height="24" viewBox="0 0 64 28" aria-hidden>
      <polyline
        points={points}
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
