"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

import { SectionHeader } from "@/components/site/features";
import { cn } from "@/lib/utils";

const ITEMS = [
  {
    q: "Who is Nodiens built for?",
    a: "Crypto traders, analysts, market makers, funds, research teams, and institutional participants who need to cut through noise and identify early signals.",
  },
  {
    q: "How is Nodiens different from dashboards like Dune or Nansen?",
    a: "Nodiens combines on-chain, market, and social data into a single decision layer. We clean Web3 social signal at the source. Other tools surface data; we surface intent and narrative.",
  },
  {
    q: "Which assets and chains are covered?",
    a: "4,000+ assets across the major L1s and L2s, including EVM, Solana, Cosmos, and Move ecosystems. Coverage expands weekly based on liquidity and community demand.",
  },
  {
    q: "Do you provide investment advice?",
    a: "No. Nodiens does not provide financial, investment, or trading advice. Cryptocurrency markets involve risk. We provide data, structure, and signal.",
  },
  {
    q: "When can I get access?",
    a: "Early access is being rolled out in waves. Join the waitlist and we will invite cohorts as capacity opens.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeader
          eyebrow="FAQ"
          title="Answers, before you ask."
        />
        <div className="glass-button mt-12 divide-y divide-white/6 overflow-hidden rounded-3xl">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <button
                type="button"
                key={item.q}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  "group block w-full cursor-pointer px-5 py-5 text-left transition-colors hover:bg-white/[0.02]",
                  isOpen && "bg-white/[0.02]",
                )}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-heading text-base font-medium tracking-tight sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      "grid size-7 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] transition-transform duration-300",
                      isOpen && "rotate-45 border-[#FF8B3D]/40 bg-[#FF8B3D]/15",
                    )}
                  >
                    <Plus className="size-3.5" />
                  </span>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
