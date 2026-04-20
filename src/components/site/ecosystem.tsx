"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const PARTNERS = [
  { name: "MICA", src: "/brand/partners/mica.svg", height: 34 },
  { name: "Ripple", src: "/brand/partners/ripple.svg", height: 30 },
  { name: "Hedera", src: "/brand/partners/hedera.svg", height: 32 },
  {
    name: "Exponential Science",
    src: "/brand/partners/exponential-science.svg",
    height: 42,
  },
];

export function Ecosystem() {
  const track = [...PARTNERS, ...PARTNERS, ...PARTNERS];
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[0.7rem] uppercase tracking-[0.25em] text-muted-foreground"
        >
          Trusted by the ecosystem
        </motion.p>

        <div className="relative mt-10 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-background to-transparent" />

          <div className="flex w-max animate-marquee items-center gap-16 px-4 sm:gap-24">
            {track.map((p, i) => (
              <div
                key={`${p.name}-${i}`}
                className="flex shrink-0 items-center opacity-55 transition-opacity duration-300 hover:opacity-95"
                style={{ height: p.height }}
              >
                <Image
                  src={p.src}
                  alt={p.name}
                  width={220}
                  height={p.height}
                  style={{
                    height: p.height,
                    width: "auto",
                    filter: "brightness(0) invert(1)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
