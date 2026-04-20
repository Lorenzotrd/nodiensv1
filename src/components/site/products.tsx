"use client";

import { motion } from "framer-motion";
import {
  Bell,
  Compass,
  LineChart,
  MessagesSquare,
  ShieldAlert,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { CoinIcon } from "@/components/site/coin-icons";
import { SectionHeader } from "@/components/site/features";
import { SocialIcon } from "@/components/site/social-icons";

interface Product {
  id: string;
  kicker: string;
  title: string;
  body: string;
  icon: LucideIcon;
  visual: () => React.ReactElement;
}

const PRODUCTS: Product[] = [
  {
    id: "feed",
    kicker: "Unified Market Feed",
    title: "Every conversation. One stream.",
    body: "X, Reddit, and Telegram, cleaned, deduped, and filtered by asset and narrative in real time.",
    icon: MessagesSquare,
    visual: FeedVisual,
  },
  {
    id: "coin-insights",
    kicker: "Coin Insights",
    title: "A dossier for every ticker.",
    body: "Sentiment, activity, volatility, and risk, benchmarked across 4,000+ assets.",
    icon: LineChart,
    visual: CoinVisual,
  },
  {
    id: "trends",
    kicker: "Market Trends",
    title: "See rotation before the tape.",
    body: "Track where attention and capital are moving across sectors and narratives.",
    icon: Compass,
    visual: TrendsVisual,
  },
  {
    id: "watchlist",
    kicker: "Watchlist",
    title: "Alerts before price catches up.",
    body: "Price, volatility, and sentiment triggers delivered where you already work.",
    icon: Bell,
    visual: AlertsVisual,
  },
];

export function Products() {
  return (
    <section
      id="products"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          eyebrow="The product"
          title="Four modules. One decision layer."
        />

        <div className="mt-16 flex flex-col gap-16 sm:gap-24">
          {PRODUCTS.map((p, i) => (
            <ProductRow key={p.id} product={p} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductRow({
  product,
  reverse,
}: {
  product: Product;
  reverse: boolean;
}) {
  const Icon = product.icon;
  const Visual = product.visual;
  return (
    <div
      className={`grid items-center gap-10 lg:grid-cols-2 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <motion.div
        initial={{ opacity: 0, x: reverse ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center lg:items-start lg:text-left"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
          <Icon className="size-3.5 text-[#FF8B3D]" />
          {product.kicker}
        </div>
        <h3 className="mt-4 max-w-lg font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          <span className="gradient-text">{product.title}</span>
        </h3>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
          {product.body}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ delay: 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <div className="absolute -inset-10 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(255,139,61,0.22),rgba(255,139,61,0.06)_45%,transparent_75%)] blur-2xl" />
        <Visual />
      </motion.div>
    </div>
  );
}

function ProductCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`glass relative overflow-hidden rounded-2xl p-4 sm:p-5 ${className}`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      {children}
    </div>
  );
}

function FeedVisual() {
  const items = [
    { src: "X", asset: "ETH", delta: "+3.4%", text: "ETF flows outpacing historical avg", tone: "emerald" },
    { src: "Reddit", asset: "SOL", delta: "+1.2%", text: "Mobile airdrop chatter spiking", tone: "brand" },
    { src: "TG", asset: "TIA", delta: "+8.7%", text: "Liquid restaking narrative hot", tone: "orange" },
    { src: "X", asset: "ARB", delta: "-1.9%", text: "Mixed signal on governance vote", tone: "rose" },
  ];
  return (
    <ProductCard>
      <div className="flex items-center justify-between pb-3 text-xs text-muted-foreground">
        <span>Live feed · filtered</span>
        <span className="inline-flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" /> streaming
        </span>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <motion.div
            key={item.text}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5"
          >
            <SocialIcon source={item.src} size={26} />
            <span className="min-w-0 truncate text-sm text-foreground/90">
              <span className="mr-1.5 font-medium">{item.asset}</span>
              <span className="text-muted-foreground">{item.text}</span>
            </span>
            <span
              className={`font-mono text-[0.7rem] ${
                item.tone === "emerald"
                  ? "text-emerald-300"
                  : item.tone === "orange"
                  ? "text-[#FF8B3D]"
                  : item.tone === "rose"
                  ? "text-rose-300"
                  : "text-[#FF8B3D]"
              }`}
            >
              {item.delta}
            </span>
          </motion.div>
        ))}
      </div>
    </ProductCard>
  );
}

function CoinVisual() {
  return (
    <ProductCard>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CoinIcon symbol="ETH" size={36} />
            <div>
              <div className="text-sm font-medium">Ethereum · ETH</div>
              <div className="font-mono text-[0.68rem] text-muted-foreground">
                $3,418.22 · 24h +4.2%
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[0.65rem] text-emerald-300">
          Low risk
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { k: "Sentiment", v: "82" },
          { k: "Volatility", v: "2.4%" },
          { k: "Liquidity", v: "Deep" },
        ].map((m) => (
          <div
            key={m.k}
            className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5"
          >
            <div className="text-[0.6rem] uppercase tracking-wider text-muted-foreground">
              {m.k}
            </div>
            <div className="mt-0.5 font-heading text-lg font-semibold">
              {m.v}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <svg viewBox="0 0 300 80" className="h-24 w-full" aria-hidden>
          <defs>
            <linearGradient id="eth-line" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="oklch(0.78 0.18 200)" />
              <stop offset="100%" stopColor="oklch(0.68 0.22 275)" />
            </linearGradient>
            <linearGradient id="eth-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.78 0.18 220 / 0.35)" />
              <stop offset="100%" stopColor="oklch(0.78 0.18 220 / 0)" />
            </linearGradient>
          </defs>
          {(() => {
            const pts = Array.from({ length: 60 }, (_, i) => {
              const y = 45 - Math.sin(i * 0.3) * 8 - i * 0.25 + Math.cos(i * 0.7) * 3;
              return `${(i / 59) * 300},${y}`;
            }).join(" ");
            return (
              <>
                <polygon points={`0,80 ${pts} 300,80`} fill="url(#eth-fill)" />
                <polyline
                  points={pts}
                  fill="none"
                  stroke="url(#eth-line)"
                  strokeWidth="1.8"
                />
              </>
            );
          })()}
        </svg>
      </div>
    </ProductCard>
  );
}

function TrendsVisual() {
  const sectors = [
    { label: "AI", heat: 0.92 },
    { label: "DePIN", heat: 0.81 },
    { label: "L2 Scaling", heat: 0.67 },
    { label: "Restaking", heat: 0.78 },
    { label: "Memes", heat: 0.58 },
    { label: "RWA", heat: 0.49 },
    { label: "Gaming", heat: 0.41 },
    { label: "Privacy", heat: 0.36 },
    { label: "DeFi", heat: 0.63 },
  ];
  return (
    <ProductCard>
      <div className="flex items-center justify-between pb-3 text-xs text-muted-foreground">
        <span>Narrative heat · 24h</span>
        <span className="font-mono">top 9 sectors</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {sectors.map((s, i) => {
          const accent = s.heat >= 0.75
            ? { bar: "#FF7D3B", dot: "#FF7D3B", glow: "rgb(255 125 59 / 0.12)" }
            : s.heat >= 0.55
            ? { bar: "#FFB84D", dot: "#FFB84D", glow: "rgb(255 184 77 / 0.1)" }
            : { bar: "#00BAFF", dot: "#00BAFF", glow: "rgb(0 186 255 / 0.08)" };
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative overflow-hidden rounded-xl border border-white/8 bg-[oklch(0.09_0.025_280/0.7)] p-3"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-8 -right-8 h-16 w-16 rounded-full blur-2xl"
                style={{ background: accent.glow }}
              />
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{s.label}</span>
                <span
                  className="size-1.5 rounded-full"
                  style={{ background: accent.dot }}
                />
              </div>
              <div className="mt-1 font-mono text-[0.65rem] text-muted-foreground">
                heat {Math.round(s.heat * 100)}
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/8">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.heat * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.05, duration: 0.8 }}
                  className="h-full rounded-full"
                  style={{ background: accent.bar }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </ProductCard>
  );
}

function AlertsVisual() {
  const alerts = [
    {
      t: "ETH",
      msg: "Sentiment broke +2σ, thesis aligned",
      when: "2m",
      icon: TrendingUp,
      accent: "from-emerald-400 to-emerald-600",
    },
    {
      t: "TIA",
      msg: "Volatility spike · 4x avg",
      when: "14m",
      icon: Zap,
      accent: "from-amber-300 to-orange-500",
    },
    {
      t: "ARB",
      msg: "Governance risk flagged",
      when: "1h",
      icon: ShieldAlert,
      accent: "from-rose-400 to-rose-600",
    },
  ];
  return (
    <ProductCard>
      <div className="flex items-center justify-between pb-3">
        <div className="text-sm font-medium">Smart Alerts</div>
        <div className="flex gap-1.5">
          {["Email", "Telegram", "Push"].map((ch) => (
            <span
              key={ch}
              className="rounded-full border border-white/8 bg-white/[0.03] px-2 py-0.5 text-[0.63rem] text-muted-foreground"
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        {alerts.map((a, i) => {
          const Icon = a.icon;
          return (
          <motion.div
            key={a.msg}
            initial={{ opacity: 0, x: 8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3"
          >
            <span
              className={`relative grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br ${a.accent} text-white shadow-[0_6px_16px_-8px_rgb(0_0_0/0.5)]`}
            >
              <Icon className="size-4" />
              <CoinIcon
                symbol={a.t}
                size={14}
                className="absolute -right-0.5 -bottom-0.5 ring-2 ring-[oklch(0.12_0_0)]"
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm text-foreground/90">{a.msg}</div>
              <div className="font-mono text-[0.65rem] text-muted-foreground">
                triggered {a.when} ago
              </div>
            </div>
            <button className="rounded-full border border-white/8 bg-white/[0.03] px-2 py-1 text-[0.65rem] text-muted-foreground hover:text-foreground">
              View
            </button>
          </motion.div>
          );
        })}
      </div>
    </ProductCard>
  );
}
