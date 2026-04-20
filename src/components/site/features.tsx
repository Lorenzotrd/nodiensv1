"use client";

import { motion } from "framer-motion";
import {
  Filter,
  LayoutGrid,
  Radar,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Pillar {
  icon: LucideIcon;
  title: string;
  body: string;
  accent: string;
}

const NODIENS_ACCENT = "from-[#FF8B3D] to-[#FFB84D]";

const PILLARS: Pillar[] = [
  {
    icon: LayoutGrid,
    title: "Unified View",
    body: "Market, on-chain behaviour, and narrative data combined into one actionable interface.",
    accent: NODIENS_ACCENT,
  },
  {
    icon: Filter,
    title: "Noise Filtering",
    body: "Proprietary models clean Web3 social data from spam, bots, and coordinated manipulation.",
    accent: NODIENS_ACCENT,
  },
  {
    icon: ShieldCheck,
    title: "Trusted Signals",
    body: "Methodology-backed market and community indicators you can build a thesis on.",
    accent: NODIENS_ACCENT,
  },
  {
    icon: Radar,
    title: "Early Insight",
    body: "Detect behavioural shifts before price moves, so you can act while the edge is still available.",
    accent: NODIENS_ACCENT,
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          eyebrow="Why Nodiens"
          title="One platform for the signals others miss."
          subtitle="Built for traders navigating speed, volatility, and narrative noise in crypto markets."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <PillarCard key={p.title} pillar={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarCard({ pillar, index }: { pillar: Pillar; index: number }) {
  const Icon = pillar.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div className="glass-button group relative flex h-full flex-col items-center overflow-hidden rounded-3xl p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-[#FF8B3D]/40 md:items-start md:text-left">
        <div
          className={`absolute -inset-24 -z-10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-50 bg-gradient-to-br ${pillar.accent}`}
        />
        <div
          className={`inline-grid size-11 place-items-center rounded-xl bg-gradient-to-br ${pillar.accent} text-[#2A1300] shadow-[0_8px_24px_-8px_rgba(255,139,61,0.55)]`}
        >
          <Icon className="size-5" />
        </div>
        <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight">
          {pillar.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {pillar.body}
        </p>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF8B3D]/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground"
      >
        <span className="size-1 rounded-full bg-[#FF8B3D]" />
        {eyebrow}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05, duration: 0.6 }}
        className="mt-4 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
      >
        <span className="gradient-text">{title}</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mx-auto mt-4 max-w-xl text-balance text-base text-muted-foreground"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
