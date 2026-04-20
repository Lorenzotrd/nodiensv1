"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AppFeedPreview } from "@/components/site/app-feed-preview";
import { useWaitlist } from "@/components/site/waitlist-modal";

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.1 + i * 0.08,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Hero() {
  const waitlist = useWaitlist();
  return (
    <section
      id="top"
      className="relative pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <motion.div
              initial="hidden"
              animate="show"
              custom={0}
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground backdrop-blur"
            >
              <span className="relative grid size-1.5 place-items-center">
                <span className="absolute inline-flex size-1.5 rounded-full bg-[#FF8B3D] animate-pulse-ring" />
                <span className="inline-flex size-1.5 rounded-full bg-[#FFB84D]" />
              </span>
              <span>Introducing Nodiens · the Web3 Super-App</span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              custom={1}
              variants={fadeUp}
              className="font-heading text-balance text-5xl leading-[1.04] font-semibold tracking-tight sm:text-6xl lg:text-[3.75rem] xl:text-[4.25rem]"
            >
              <span className="text-italic-accent italic font-light">Unified</span>{" "}
              <span className="gradient-text">market</span>
              <br />
              <span className="gradient-text">intelligence.</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              custom={2}
              variants={fadeUp}
              className="mt-6 max-w-xl text-balance text-base text-muted-foreground"
            >
              Nodiens turns fragmented Web3 data into unified, decision-ready
              intelligence across market signals, risk, fundamentals, and
              community trends.
            </motion.p>

            <motion.p
              initial="hidden"
              animate="show"
              custom={2.5}
              variants={fadeUp}
              className="mt-4 font-heading text-lg font-semibold tracking-tight sm:text-xl"
            >
              <span className="italic" style={{ color: "#A78BFA" }}>
                All in one Super-App.
              </span>
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              custom={3}
              variants={fadeUp}
              className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <Button
                size="lg"
                type="button"
                onClick={waitlist.open}
                className="cta-orange relative h-11 overflow-hidden rounded-full px-6 text-sm font-semibold uppercase tracking-wide transition-transform hover:scale-[1.02]"
              >
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  Get Early Access
                  <ArrowUpRight className="size-4" />
                </span>
                <span className="absolute inset-0 animate-shine" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground lg:justify-start"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block size-1 rounded-full bg-[#00BAFF]" />
                No card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block size-1 rounded-full bg-[#A78BFA]" />
                4000+ assets tracked
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block size-1 rounded-full bg-[#FF8B3D]" />
                Built for traders & analysts
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[300px] lg:mx-0 lg:ml-auto lg:max-w-[300px] xl:max-w-[320px]"
          >
            <div className="absolute inset-0 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,rgba(255,139,61,0.18),transparent_65%)] blur-3xl" />
            <AppFeedPreview />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
