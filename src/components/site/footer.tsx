import Link from "next/link";

import { Logo } from "@/components/site/logo";
import { SocialIcon } from "@/components/site/social-icons";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Market Feed", href: "#products" },
      { label: "Coin Insights", href: "#products" },
      { label: "Watchlist", href: "#products" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "Methodology", href: "#" },
      { label: "Changelog", href: "#" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];

const SOCIAL = [
  { label: "X", href: "https://x.com" },
  { label: "Telegram", href: "https://t.me" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "OpenSea", href: "https://opensea.io" },
];

export function Footer() {
  return (
    <footer className="relative mt-12 border-t border-white/8 pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 text-center md:grid-cols-[1.6fr_repeat(3,1fr)] md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Unified Market Intelligence for Web3. Turn fragmented data into
              decision-ready signal.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <SocialIcon source={s.label} size={30} mono />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <div className="text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                {col.title}
              </div>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-[0.72rem] text-muted-foreground">
          <strong className="text-foreground/80">Disclaimer.</strong> We do not
          provide financial, investment, or trading advice. Cryptocurrency
          markets involve risk. Information on Nodiens is for research and
          informational purposes only.
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Nodiens. All rights reserved.</div>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="hover:text-foreground">
              Terms
            </Link>
            <Link href="#" className="hover:text-foreground">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
