import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { WaitlistProvider } from "@/components/site/waitlist-modal";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nodiens · Unified Market Intelligence for Web3",
  description:
    "One platform for the signals others miss. Nodiens transforms fragmented Web3 data into decision-ready intelligence across market, risk, fundamentals, and community trends.",
  metadataBase: new URL("https://www.nodiens.com"),
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/brand/nodiens-webclip.png",
  },
  openGraph: {
    title: "Nodiens · Unified Market Intelligence",
    description:
      "Cut through the noise. 4000+ assets, one intelligence layer. Built for traders, analysts, funds, and research teams.",
    type: "website",
    images: ["/favicon.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nodiens · Unified Market Intelligence",
    description:
      "Cut through the noise. 4000+ assets, one intelligence layer.",
    images: ["/favicon.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative overflow-x-hidden">
        <form
          name="waitlist"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          hidden
          aria-hidden
        >
          <input type="text" name="email" />
          <input type="text" name="bot-field" />
        </form>
        <WaitlistProvider>{children}</WaitlistProvider>
      </body>
    </html>
  );
}
