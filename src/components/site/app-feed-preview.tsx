"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Filter,
  Heart,
  Info,
  MessageSquare,
  Repeat2,
  Search,
  Star,
  Target,
  User,
  X,
} from "lucide-react";

import {
  DiscoverTabIcon,
  FeedTabIcon,
  FireTabIcon,
  StarTabIcon,
} from "@/components/site/app-icons";

import { CoinIcon } from "@/components/site/coin-icons";
import { Logo } from "@/components/site/logo";
import {
  type Sentiment,
  SentimentChip,
} from "@/components/site/sentiment-icons";

interface FeedPost {
  id: string;
  ago: string;
  author: string;
  source: "X" | "Reddit" | "Telegram";
  lines: string[];
  likes: number;
  comments: number;
  reposts: number;
  sentiment: Sentiment;
  assets: string[];
  extra: number;
  coin: { symbol: string; name: string; price: string; delta: string; up: boolean };
}

const POSTS: FeedPost[] = [
  {
    id: "btc",
    ago: "1h",
    author: "@apsk32",
    source: "X",
    lines: [
      "For 15 years, Bitcoin has followed this curve.",
      "You don't need to trust the cycles. You don't need to trade the tops and bottoms.",
      "If Bitcoin simply continues doing what it's been doing, all you need is time.",
    ],
    likes: 38,
    comments: 15,
    reposts: 1,
    sentiment: "bullish",
    assets: ["BTC", "USDC"],
    extra: 2,
    coin: {
      symbol: "BTC",
      name: "Bitcoin",
      price: "$73,484.43",
      delta: "+0.9%",
      up: true,
    },
  },
  {
    id: "ada",
    ago: "3h",
    author: "r/CryptoCurrency",
    source: "Reddit",
    lines: [
      "Cardano trading volume signals major upside as NIGHT prepares to launch.",
      "Order flow imbalance turning constructive across major venues.",
    ],
    likes: 124,
    comments: 47,
    reposts: 9,
    sentiment: "bearish",
    assets: ["ADA", "BTC"],
    extra: 1,
    coin: {
      symbol: "ADA",
      name: "Cardano",
      price: "$0.4521",
      delta: "-2.1%",
      up: false,
    },
  },
  {
    id: "eth",
    ago: "12m",
    author: "@vitalik",
    source: "X",
    lines: [
      "ETF inflows quietly accelerating across the board.",
      "Restaking flows look healthier than the last cycle. Watch validator entry queue.",
    ],
    likes: 412,
    comments: 88,
    reposts: 56,
    sentiment: "neutral",
    assets: ["ETH", "EIGEN", "LDO"],
    extra: 3,
    coin: {
      symbol: "ETH",
      name: "Ethereum",
      price: "$3,418.22",
      delta: "+4.2%",
      up: true,
    },
  },
];

type BottomTab = "Feed" | "Discover" | "Watchlist" | "Predictions";

export function AppFeedPreview() {
  const [postIdx, setPostIdx] = useState(0);
  const [tab, setTab] = useState<"Recent" | "For You">("Recent");
  const [bottomTab, setBottomTab] = useState<BottomTab>("Feed");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || bottomTab !== "Feed") return;
    const id = setInterval(() => {
      setPostIdx((i) => (i + 1) % POSTS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [paused, bottomTab]);

  const post = POSTS[postIdx];

  return (
    <div
      className="relative mx-auto w-full max-w-[320px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-gradient-to-b from-[#161616] to-[#0c0c0c] p-2.5 pt-4 shadow-[0_50px_120px_-30px_rgba(255,139,61,0.35)]"
        style={{ aspectRatio: "9/17" }}
      >
        <BrandHeader />
        <SegmentedTabs tab={tab} setTab={setTab} />

        <div className="relative">
          {bottomTab === "Feed" && (
            <>
              <CoinHeader coin={post.coin} />
              <AnimatePresence mode="wait">
                <FeedCard key={post.id} post={post} />
              </AnimatePresence>
              <BottomCTA coin={post.coin} />
            </>
          )}
          {bottomTab === "Discover" && <DiscoverPanel />}
          {bottomTab === "Watchlist" && <WatchlistPanel />}
          {bottomTab === "Predictions" && <PredictionsPanel />}
        </div>

        {bottomTab === "Feed" && (
          <PostDots
            count={POSTS.length}
            active={postIdx}
            onSelect={setPostIdx}
          />
        )}
        <BottomTabBar active={bottomTab} setActive={setBottomTab} />
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-4 pt-2 pb-3 font-mono text-[0.72rem] text-foreground">
      <span>9:41</span>
      <div className="flex items-center gap-1.5 text-foreground/85">
        <Signal />
        <Wifi />
        <Battery />
      </div>
    </div>
  );
}

function BrandHeader() {
  return (
    <div className="flex items-center justify-between px-3 py-2">
      <Logo />
      <div className="flex items-center gap-3 text-foreground/85">
        <User className="size-4" />
        <span className="relative">
          <Bell className="size-4" />
          <span className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-rose-500" />
        </span>
      </div>
    </div>
  );
}

function SegmentedTabs({
  tab,
  setTab,
}: {
  tab: "Recent" | "For You";
  setTab: (t: "Recent" | "For You") => void;
}) {
  return (
    <div className="flex items-center justify-between px-3 pt-3">
      <div className="flex items-center gap-2">
        {(["Recent", "For You"] as const).map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`relative inline-flex items-center justify-center rounded-lg px-3.5 py-1.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider transition-colors ${
                active
                  ? "text-white"
                  : "text-muted-foreground/70 hover:text-foreground"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="tab-pill"
                  className="cta-purple absolute inset-0 -z-0 rounded-lg"
                  transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                />
              )}
              <span className="relative z-10">{t}</span>
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-3 text-muted-foreground">
        <Search className="size-4 text-[#FF8B3D]" />
        <Filter className="size-4" />
      </div>
    </div>
  );
}

function CoinHeader({ coin }: { coin: FeedPost["coin"] }) {
  return (
    <motion.div
      key={coin.symbol}
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-3 flex items-center justify-between border-y border-white/8 px-3 py-2.5"
    >
      <div className="flex items-center gap-2">
        <CoinIcon symbol={coin.symbol} size={20} />
        <span className="font-mono text-[0.85rem] font-semibold">{coin.name}</span>
        <span className="font-mono text-[0.62rem] uppercase tracking-wider text-muted-foreground">
          {coin.symbol}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <PriceTick price={coin.price} />
        <span
          className={`rounded-md px-1.5 py-0.5 font-mono text-[0.65rem] ${
            coin.up
              ? "bg-emerald-500/15 text-emerald-300"
              : "bg-rose-500/15 text-rose-300"
          }`}
        >
          {coin.delta}
        </span>
        <X className="size-3.5 text-muted-foreground" />
      </div>
    </motion.div>
  );
}

function PriceTick({ price }: { price: string }) {
  const [flash, setFlash] = useState(false);
  useEffect(() => {
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 600);
    return () => clearTimeout(t);
  }, [price]);
  return (
    <span
      className={`font-mono text-[0.78rem] transition-colors duration-500 ${
        flash ? "text-emerald-300" : "text-foreground"
      }`}
    >
      {price}
    </span>
  );
}

function FeedCard({ post }: { post: FeedPost }) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mt-3 rounded-2xl border border-white/8 bg-white/[0.02] p-3.5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-mono text-[0.72rem] text-[#FF8B3D]">
          <span>{post.ago}</span>
          <span className="text-muted-foreground/50">·</span>
          <span>{post.author}</span>
        </div>
        <SourceBadge source={post.source} />
      </div>

      <div className="mt-3 space-y-2">
        {post.lines.map((line, i) => (
          <p
            key={i}
            className="font-mono text-[0.78rem] leading-relaxed text-foreground/90"
          >
            {line}
          </p>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-4 font-mono text-[0.72rem] text-muted-foreground">
        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          className="group inline-flex items-center gap-1"
        >
          <motion.span
            key={liked ? "on" : "off"}
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 600, damping: 14 }}
            className="inline-flex"
          >
            <Heart
              className={`size-3.5 transition-colors ${
                liked
                  ? "fill-rose-500 text-rose-500"
                  : "fill-rose-500/40 text-rose-400 group-hover:text-rose-300"
              }`}
            />
          </motion.span>
          {post.likes + (liked ? 1 : 0)}
        </button>
        <span className="inline-flex items-center gap-1">
          <MessageSquare className="size-3.5" />
          {post.comments}
        </span>
        <span className="inline-flex items-center gap-1">
          <Repeat2 className="size-3.5" />
          {post.reposts}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <SentimentChip sentiment={post.sentiment} />
        {post.assets.map((a) => (
          <AssetChip key={a} symbol={a} />
        ))}
        <span className="font-mono text-[0.7rem] text-muted-foreground underline decoration-dotted">
          +{post.extra}
        </span>
      </div>
    </motion.div>
  );
}

function SourceBadge({ source }: { source: FeedPost["source"] }) {
  if (source === "X") {
    return (
      <div className="grid size-5 place-items-center rounded-full bg-black">
        <span className="font-mono text-[0.55rem] font-bold text-white">𝕏</span>
      </div>
    );
  }
  if (source === "Reddit") {
    return (
      <div className="grid size-5 place-items-center rounded-full bg-[#FF4500]">
        <span className="font-mono text-[0.55rem] font-bold text-white">R</span>
      </div>
    );
  }
  return (
    <div className="grid size-5 place-items-center rounded-full bg-[#0088cc]">
      <span className="font-mono text-[0.55rem] font-bold text-white">T</span>
    </div>
  );
}

function AssetChip({ symbol }: { symbol: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2 py-1 font-mono text-[0.7rem] text-foreground/85">
      <CoinIcon symbol={symbol} size={12} />
      {symbol}
    </span>
  );
}

function BottomCTA({ coin }: { coin: FeedPost["coin"] }) {
  return (
    <motion.button
      key={coin.name}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.5 }}
      className="cta-orange mt-3 flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 font-mono text-[0.78rem] font-semibold uppercase tracking-wider"
    >
      View {coin.name} Info
      <ArrowRight className="size-3.5" />
    </motion.button>
  );
}

function PostDots({
  count,
  active,
  onSelect,
}: {
  count: number;
  active: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="absolute inset-x-0 bottom-[5rem] flex items-center justify-center gap-1.5">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`Show post ${i + 1}`}
          className={`h-1 rounded-full transition-all ${
            i === active ? "w-5 bg-[#FF8B3D]" : "w-1.5 bg-white/20 hover:bg-white/30"
          }`}
        />
      ))}
    </div>
  );
}

function DiscoverPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-3 px-3"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CoinIcon symbol="BTC" size={20} />
          <span className="font-mono text-[0.85rem] font-semibold">Bitcoin</span>
          <span className="font-mono text-[0.6rem] uppercase tracking-wider text-muted-foreground">
            BTC
          </span>
        </div>
        <Star className="size-4 text-muted-foreground" />
      </div>

      <div className="mt-1 font-mono text-[1.4rem] font-bold tracking-tight">
        $73,484.43
      </div>

      <div className="mt-2 rounded-xl border border-white/8 bg-white/[0.02] p-2.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.62rem] text-muted-foreground">
            1 day percentage change
          </span>
          <span className="rounded-md bg-rose-500/15 px-1.5 py-0.5 font-mono text-[0.62rem] text-rose-300">
            -8.7%
          </span>
        </div>
        <BTCChart />
        <div className="mt-1 flex items-center justify-between font-mono text-[0.55rem] text-muted-foreground">
          {["1D", "1W", "1M", "6M", "YTD", "1Y", "5Y", "All"].map((t, i) => (
            <span key={t} className={i === 0 ? "text-[#FF8B3D]" : ""}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <button className="cta-orange mt-2.5 flex w-full items-center justify-center gap-2 rounded-full px-3 py-2 font-mono text-[0.7rem] font-semibold uppercase tracking-wider">
        <Star className="size-3" />
        Add to Watchlist
      </button>

      <div className="mt-2.5 flex items-center gap-1 rounded-xl border border-white/8 bg-white/[0.02] p-1">
        {["Summary", "Community", "Financials"].map((t, i) => (
          <span
            key={t}
            className={`flex-1 rounded-lg py-1 text-center font-mono text-[0.62rem] ${
              i === 0
                ? "bg-[#1E5BD9] font-medium text-white"
                : "text-muted-foreground"
            }`}
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-2.5">
        <div className="flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-wider text-foreground/70">
          Sentiment Index
          <Info className="size-2.5 text-muted-foreground" />
        </div>
        <SentimentGauge value={28} />
      </div>
    </motion.div>
  );
}

function BTCChart() {
  const pts = Array.from({ length: 60 }, (_, i) => {
    const y =
      28 - Math.sin(i * 0.18) * 8 + Math.cos(i * 0.45) * 5 + (i < 30 ? -i * 0.18 : (i - 30) * 0.5);
    return `${(i / 59) * 280},${y + 12}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 280 60" className="mt-1 h-12 w-full" aria-hidden>
      <defs>
        <linearGradient id="btc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgb(255 139 61 / 0.35)" />
          <stop offset="100%" stopColor="rgb(255 139 61 / 0)" />
        </linearGradient>
      </defs>
      <polygon points={`0,60 ${pts} 280,60`} fill="url(#btc-fill)" />
      <polyline
        points={pts}
        fill="none"
        stroke="#FF8B3D"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SentimentGauge({ value }: { value: number }) {
  const angle = -90 + (value / 100) * 180;
  return (
    <div className="relative mt-1 flex justify-center">
      <svg viewBox="0 0 200 110" className="w-full max-w-[180px]" aria-hidden>
        <defs>
          <linearGradient id="gauge-grad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#E8443A" />
            <stop offset="50%" stopColor="#F5B400" />
            <stop offset="100%" stopColor="#94EC62" />
          </linearGradient>
        </defs>
        <path
          d="M 18 100 A 82 82 0 0 1 182 100"
          fill="none"
          stroke="url(#gauge-grad)"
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
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="100" cy="100" r="10" fill="#94EC62" />
          <text
            x="100"
            y="103"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill="#0a0a0a"
            fontFamily="monospace"
          >
            -{value}
          </text>
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex justify-between px-3 font-mono text-[0.55rem]">
        <span className="text-rose-400">Bearish</span>
        <span className="text-emerald-400">Bullish</span>
      </div>
    </div>
  );
}

function WatchlistPanel() {
  const items = [
    { symbol: "BTC", price: "$73,484", delta: "+0.9%", up: true },
    { symbol: "ETH", price: "$3,418", delta: "+4.2%", up: true },
    { symbol: "SOL", price: "$167.40", delta: "+2.1%", up: true },
    { symbol: "ARB", price: "$0.83", delta: "-1.3%", up: false },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-3 px-3"
    >
      <div className="mb-3 font-mono text-[0.62rem] uppercase tracking-wider text-muted-foreground">
        Your Watchlist · 4 assets
      </div>
      <div className="space-y-1.5">
        {items.map((it, i) => (
          <motion.div
            key={it.symbol}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i }}
            className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.02] p-2.5"
          >
            <div className="flex items-center gap-2">
              <CoinIcon symbol={it.symbol} size={20} />
              <span className="font-mono text-[0.78rem]">{it.symbol}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[0.72rem] text-foreground/85">
                {it.price}
              </span>
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-[0.62rem] ${
                  it.up
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-rose-500/15 text-rose-300"
                }`}
              >
                {it.delta}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function PredictionsPanel() {
  const calls = [
    { asset: "ETH", target: "+12% · 7d", confidence: 78 },
    { asset: "TIA", target: "+24% · 14d", confidence: 64 },
    { asset: "ARB", target: "-8% · 7d", confidence: 71 },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-3 px-3"
    >
      <div className="mb-3 font-mono text-[0.62rem] uppercase tracking-wider text-muted-foreground">
        Active model calls
      </div>
      <div className="space-y-1.5">
        {calls.map((c, i) => (
          <motion.div
            key={c.asset}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i }}
            className="rounded-xl border border-white/8 bg-white/[0.02] p-2.5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CoinIcon symbol={c.asset} size={18} />
                <span className="font-mono text-[0.78rem]">{c.asset}</span>
              </div>
              <span className="font-mono text-[0.7rem] text-foreground/85">
                {c.target}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2 font-mono text-[0.62rem] text-muted-foreground">
              <span>conf {c.confidence}%</span>
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/8">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${c.confidence}%` }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.7 }}
                  className="h-full rounded-full bg-[#A78BFA]"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function BottomTabBar({
  active,
  setActive,
}: {
  active: BottomTab;
  setActive: (t: BottomTab) => void;
}) {
  const tabs: {
    Icon: typeof FeedTabIcon;
    label: BottomTab;
    color: string;
  }[] = [
    { Icon: FeedTabIcon, label: "Feed", color: "#FF8B3D" },
    { Icon: DiscoverTabIcon, label: "Discover", color: "#FF8B3D" },
    { Icon: StarTabIcon, label: "Watchlist", color: "#FF8B3D" },
    { Icon: FireTabIcon, label: "Predictions", color: "#FF8B3D" },
  ];
  return (
    <div className="glass-button absolute inset-x-3 bottom-3 flex items-center justify-around rounded-2xl px-2 py-2.5">
      {tabs.map(({ Icon, label, color }) => {
        const isActive = active === label;
        const tint = isActive ? color : "oklch(0.7 0.02 285)";
        return (
          <button
            key={label}
            type="button"
            onClick={() => setActive(label)}
            className="relative flex flex-1 flex-col items-center gap-0.5 py-0.5"
          >
            <Icon size={18} color={tint} />
            <span
              className="font-mono text-[0.6rem] transition-colors"
              style={{ color: tint }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Signal() {
  return (
    <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor" aria-hidden>
      <rect x="0" y="6" width="2.5" height="3" rx="0.5" />
      <rect x="3.5" y="4" width="2.5" height="5" rx="0.5" />
      <rect x="7" y="2" width="2.5" height="7" rx="0.5" />
      <rect x="10.5" y="0" width="2.5" height="9" rx="0.5" />
    </svg>
  );
}

function Wifi() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
      <path
        d="M7 2.5C9 2.5 10.8 3.2 12.2 4.4M7 5C8.4 5 9.6 5.5 10.5 6.3M7 7.5C7.6 7.5 8.1 7.7 8.5 8M7 7.5C6.4 7.5 5.9 7.7 5.5 8M7 5C5.6 5 4.4 5.5 3.5 6.3M7 2.5C5 2.5 3.2 3.2 1.8 4.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Battery() {
  return (
    <svg width="22" height="10" viewBox="0 0 22 10" fill="none" aria-hidden>
      <rect
        x="0.5"
        y="0.5"
        width="19"
        height="9"
        rx="2"
        stroke="currentColor"
        strokeOpacity="0.5"
      />
      <rect x="2" y="2" width="16" height="6" rx="1" fill="currentColor" />
      <rect x="20" y="3.5" width="1.5" height="3" rx="0.5" fill="currentColor" opacity="0.5" />
    </svg>
  );
}
