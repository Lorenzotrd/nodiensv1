"use client";

import { useState } from "react";

interface CoinIconProps {
  symbol: string;
  size?: number;
  className?: string;
}

const FALLBACK_STYLES: Record<
  string,
  { bg: string; fg: string; glyph: string }
> = {
  BTC: { bg: "#F7931A", fg: "#fff", glyph: "₿" },
  ETH: { bg: "#627EEA", fg: "#fff", glyph: "Ξ" },
  SOL: { bg: "linear-gradient(135deg,#9945FF,#14F195)", fg: "#fff", glyph: "◎" },
  DOGE: { bg: "#C2A633", fg: "#fff", glyph: "Ð" },
  BLUR: { bg: "#FF8800", fg: "#000", glyph: "B" },
  BASE: { bg: "#0052FF", fg: "#fff", glyph: "B" },
  DYM: { bg: "#FFD6A3", fg: "#0b1120", glyph: "D" },
  W: { bg: "linear-gradient(135deg,#171D27,#3E6BCB)", fg: "#fff", glyph: "W" },
  EIGEN: { bg: "#1A0C2A", fg: "#fff", glyph: "E" },
  ZRO: { bg: "#111", fg: "#fff", glyph: "Z" },
};

function defaultFallback(symbol: string) {
  return {
    bg: "linear-gradient(135deg,#9929FF,#00BAFF)",
    fg: "#fff",
    glyph: symbol[0].toUpperCase(),
  };
}

const LOCAL_CRYPTO = new Set([
  "arb", "tia", "ondo", "ena", "pyth", "jup", "strk", "tao",
  "wif", "bonk", "pepe", "shib", "akt", "rune", "kas",
]);

const SOURCES = [
  (s: string) =>
    LOCAL_CRYPTO.has(s)
      ? `/brand/crypto/${s}.png`
      : `https://assets.coincap.io/assets/icons/${s}@2x.png`,
  (s: string) => `https://assets.coincap.io/assets/icons/${s}@2x.png`,
  (s: string) =>
    `https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@latest/128/color/${s}.png`,
];

export function CoinIcon({ symbol, size = 24, className = "" }: CoinIconProps) {
  const key = symbol.toUpperCase();
  const [sourceIndex, setSourceIndex] = useState(0);
  const [exhausted, setExhausted] = useState(false);
  const style = FALLBACK_STYLES[key] ?? defaultFallback(key);

  if (exhausted) {
    return (
      <span
        className={`inline-grid shrink-0 place-items-center rounded-full font-semibold ${className}`}
        style={{
          width: size,
          height: size,
          background: style.bg,
          color: style.fg,
          fontSize: size * 0.5,
          lineHeight: 1,
        }}
        aria-label={symbol}
      >
        {style.glyph}
      </span>
    );
  }

  const src = SOURCES[sourceIndex](key.toLowerCase());

  return (
    <img
      src={src}
      alt={symbol}
      width={size}
      height={size}
      loading="lazy"
      onError={() => {
        if (sourceIndex < SOURCES.length - 1) {
          setSourceIndex(sourceIndex + 1);
        } else {
          setExhausted(true);
        }
      }}
      className={`inline-block shrink-0 rounded-full ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
