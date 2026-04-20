"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useWaitlist } from "@/components/site/waitlist-modal";

export function CTA() {
  const waitlist = useWaitlist();

  return (
    <section id="cta" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-button relative overflow-hidden rounded-[2.4rem] px-6 py-14 text-center sm:px-10 sm:py-20"
        >
          <div
            aria-hidden
            className="absolute -top-32 left-1/2 h-[22rem] w-[40rem] -translate-x-1/2 rounded-full blur-[120px]"
            style={{ background: "rgba(255,135,81,0.12)" }}
          />
          <div aria-hidden className="absolute inset-0 grid-bg opacity-60" />

          <h2 className="relative font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            <span className="gradient-text">Get the </span>
            <span className="text-italic-accent italic font-light">edge</span>
            <span className="gradient-text"> before it&apos;s consensus.</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
            Join the waitlist for early access. No card required, just your
            thesis and a sharper lens on the market.
          </p>

          <div className="relative mt-8 flex justify-center">
            <Button
              type="button"
              size="lg"
              onClick={waitlist.open}
              className="cta-orange h-11 rounded-full px-7 text-sm font-semibold uppercase tracking-wide transition-transform hover:scale-[1.02]"
            >
              Get Early Access
              <ArrowRight className="size-4" />
            </Button>
          </div>

          <div className="relative mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs text-muted-foreground">
            <span>Built for institutions, priced for traders</span>
            <span className="opacity-40">·</span>
            <span>No spam, ever</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
