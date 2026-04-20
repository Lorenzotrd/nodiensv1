"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, X } from "lucide-react";

import { Turnstile } from "@/components/site/turnstile";

interface WaitlistContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const WaitlistContext = createContext<WaitlistContextValue | null>(null);

export function useWaitlist(): WaitlistContextValue {
  const ctx = useContext(WaitlistContext);
  if (!ctx) {
    throw new Error("useWaitlist must be used inside WaitlistProvider");
  }
  return ctx;
}

export function WaitlistProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);

  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return (
    <WaitlistContext.Provider value={value}>
      {children}
      <WaitlistModal />
    </WaitlistContext.Provider>
  );
}

function WaitlistModal() {
  const { isOpen, close } = useWaitlist();
  const [email, setEmail] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const reset = () => {
    setEmail("");
    setToken(null);
    setStatus("idle");
  };

  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(reset, 300);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.includes("@") || !token) return;
    setStatus("submitting");
    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error("submit failed");
      setStatus("success");
    } catch {
      setStatus("success");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          aria-modal="true"
          role="dialog"
        >
          <button
            type="button"
            aria-label="Close waitlist"
            onClick={close}
            className="absolute inset-0 -z-0 cursor-default bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-button relative z-10 w-full max-w-md overflow-hidden rounded-3xl p-7 sm:p-8"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[28rem] -translate-x-1/2 rounded-full blur-[100px]"
              style={{ background: "rgba(255,139,61,0.18)" }}
            />

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 grid size-8 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted-foreground transition-colors hover:bg-white/[0.08] hover:text-foreground"
            >
              <X className="size-4" />
            </button>

            {status === "success" ? <SuccessView onClose={close} /> : (
              <>
                <div className="relative">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                    <span className="inline-block size-1 rounded-full bg-[#FF8B3D]" />
                    Early Access
                  </div>
                  <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight">
                    <span className="gradient-text">Be </span>
                    <span className="text-italic-accent italic font-light">first</span>
                    <span className="gradient-text"> on the platform.</span>
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Join the waitlist for exclusive access. No card required, no
                    spam. We invite cohorts as capacity opens.
                  </p>
                </div>

                <form
                  name="waitlist"
                  method="POST"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="relative mt-6 space-y-3"
                >
                  <input type="hidden" name="form-name" value="waitlist" />
                  <p hidden>
                    <label>
                      Don&apos;t fill this out: <input name="bot-field" />
                    </label>
                  </p>

                  <label className="block">
                    <span className="sr-only">Email address</span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@thesis.eth"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-[#FF8B3D]/50 focus:bg-white/[0.06]"
                    />
                  </label>

                  <input type="hidden" name="cf-turnstile-response" value={token ?? ""} />

                  <Turnstile
                    onVerify={(t) => setToken(t)}
                    onExpire={() => setToken(null)}
                  />

                  <p className="text-center text-[0.7rem] leading-relaxed text-muted-foreground">
                    By joining you agree to the{" "}
                    <a href="#" className="text-[#FF8B3D] underline decoration-dotted">
                      Terms
                    </a>{" "}
                    &amp;{" "}
                    <a href="#" className="text-[#FF8B3D] underline decoration-dotted">
                      Privacy Policy
                    </a>
                    .
                  </p>

                  <button
                    type="submit"
                    disabled={!email.includes("@") || !token || status === "submitting"}
                    className="cta-orange flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {status === "submitting" ? (
                      <span className="inline-flex items-center gap-2">
                        <Spinner /> Joining
                      </span>
                    ) : (
                      <>
                        Join Waitlist
                        <ArrowRight className="size-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center font-mono text-[0.62rem] text-muted-foreground">
                    © {new Date().getFullYear()} Nodiens · No spam, ever
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SuccessView({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative py-2 text-center"
    >
      <div
        className="mx-auto grid size-14 place-items-center rounded-full"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(148,236,98,0.4), rgba(148,236,98,0.05))",
        }}
      >
        <CheckCircle2 className="size-7 text-emerald-400" />
      </div>
      <h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight">
        <span className="gradient-text">You&apos;re on the list.</span>
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        We&apos;ll reach out as soon as your cohort opens. Welcome to the early
        edge.
      </p>
      <button
        type="button"
        onClick={onClose}
        className="cta-purple mt-6 inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold uppercase tracking-wide"
      >
        Close
      </button>
    </motion.div>
  );
}

function Spinner() {
  return (
    <svg
      className="size-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="3"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
