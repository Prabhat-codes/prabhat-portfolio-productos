"use client";

// The hero headline as a live A/B test. Flip between variants; the readout is honest about its sample size.
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { track } from "@vercel/analytics";

const VARIANTS = {
  A: "The PM who already knows how it gets built.",
  B: "Engineer by training. Product manager by choice.",
} as const;
type V = keyof typeof VARIANTS;

export default function HeroHeadline() {
  const [v, setV] = useState<V>("A");
  const [flips, setFlips] = useState(0);
  const pick = (n: V) => {
    if (n === v) return;
    setV(n); setFlips((f) => f + 1);
    track("Hero variant", { variant: n });
  };
  return (
    <>
      <div className="relative mx-auto mt-8 max-w-4xl">
        <AnimatePresence mode="wait" initial={false}>
          <motion.h1
            key={v}
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-gradient text-[13vw] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-7xl md:text-[88px]"
          >
            {VARIANTS[v]}
          </motion.h1>
        </AnimatePresence>
      </div>
      <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-3 pr-1 font-mono text-[11px] text-[var(--muted)]">
        <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[var(--lime)]" />
        experiment: hero_headline
        <span className="flex rounded-full bg-white/[0.05] p-0.5">
          {(Object.keys(VARIANTS) as V[]).map((k) => (
            <button key={k} type="button" onClick={() => pick(k)} aria-pressed={v === k} className={`rounded-full px-2.5 py-0.5 transition ${v === k ? "bg-[var(--accent)] text-white" : "hover:text-[var(--fg,#fff)]"}`}>
              {k}
            </button>
          ))}
        </span>
      </div>
      <AnimatePresence>
        {flips > 0 && (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-2 font-mono text-[11px] text-[var(--muted)]">
            n = 1 (you) · not significant · {flips > 2 ? "you clearly can't decide either" : "tell me which one worked on you"}
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}
