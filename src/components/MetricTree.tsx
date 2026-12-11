"use client";

// Metric tree builder: pick the three input metrics that actually drive a north star.
// Tap a metric to place it (or drag it onto a slot); tap a placed one to send it back.
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { track } from "@vercel/analytics";

type Round = { product: string; star: string; good: string[]; pool: string[]; notes: Record<string, string> };
const ROUNDS: Round[] = [
  {
    product: "This portfolio",
    star: "Recruiters who reply",
    good: ["Visitors who open a PRD", "PRD read-through rate", "Contact clicks per reader"],
    pool: ["Page views", "Visitors who open a PRD", "Time on site", "PRD read-through rate", "GitHub stars", "Contact clicks per reader"],
    notes: {
      "Page views": "Vanity. A thousand views and zero replies is still zero.",
      "Time on site": "Ambiguous. Long can mean interested or lost.",
      "GitHub stars": "Nice, but recruiters rarely star repos.",
    },
  },
  {
    product: "Bhasadd (party card game)",
    star: "Cards generated per visitor",
    good: ["Visitors who start a game", "Rounds played per game", "Share link opens"],
    pool: ["Instagram followers", "Visitors who start a game", "Bounce rate", "Rounds played per game", "Share link opens", "Page load time"],
    notes: {
      "Instagram followers": "Lives off-site. Doesn't move cards played.",
      "Bounce rate": "A guardrail, not a driver. Watch it, don't steer by it.",
      "Page load time": "A guardrail too. Fix it if it's bad, then forget it.",
    },
  },
];

export default function MetricTree() {
  const [r, setR] = useState(0);
  const [slots, setSlots] = useState<(string | null)[]>([null, null, null]);
  const [checked, setChecked] = useState(false);
  const [drag, setDrag] = useState<string | null>(null);
  const round = ROUNDS[r];
  const placed = slots.filter(Boolean) as string[];
  const hits = placed.filter((m) => round.good.includes(m)).length;

  const place = (m: string, at?: number) => {
    if (checked) return;
    setSlots((s) => {
      const n = s.map((x) => (x === m ? null : x));
      const idx = at ?? n.findIndex((x) => x === null);
      if (idx < 0) return s;
      n[idx] = m;
      return n;
    });
  };
  const unplace = (i: number) => { if (!checked) setSlots((s) => s.map((x, k) => (k === i ? null : x))); };
  const check = () => { setChecked(true); track("Metric tree checked", { round: round.product, hits }); };
  const nextRound = () => { setR((x) => (x + 1) % ROUNDS.length); setSlots([null, null, null]); setChecked(false); };

  return (
    <section id="metric-tree" data-extra className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Metric tree</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Build the tree.</h2>
          <p className="mt-3 max-w-xl text-[var(--muted)]">Pick the three numbers that actually move the north star. Some of these are vanity.</p>
        </div>
        <div className="flex gap-1.5 font-mono text-xs">
          {ROUNDS.map((x, k) => (
            <span key={x.product} className={`rounded-full border px-3 py-1 ${k === r ? "border-[var(--accent)] text-[var(--fg,#fff)]" : "border-white/10 text-[var(--muted)]"}`}>{x.product}</span>
          ))}
        </div>
      </div>

      <div className="border-gradient mt-8 rounded-2xl bg-[var(--card)] p-5 md:p-8">
        {/* north star */}
        <div className="flex justify-center">
          <motion.div key={round.star} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="rounded-xl border border-[var(--accent)] bg-[var(--accent)]/10 px-5 py-3 text-center">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]">North star</p>
            <p className="mt-1 text-lg font-semibold">{round.star}</p>
          </motion.div>
        </div>
        {/* branches */}
        <svg viewBox="0 0 300 40" className="mx-auto block h-10 w-full max-w-3xl" preserveAspectRatio="none" aria-hidden>
          {[50, 150, 250].map((x, i) => (
            <path key={x} d={`M150 0 C150 22, ${x} 18, ${x} 40`} fill="none" strokeWidth="1.5" vectorEffect="non-scaling-stroke"
              className={slots[i] ? (checked ? (round.good.includes(slots[i]!) ? "stroke-[var(--lime)]" : "stroke-rose-400") : "stroke-[var(--accent)]") : "stroke-white/15"}
              strokeDasharray={slots[i] ? "0" : "4 4"} />
          ))}
        </svg>
        <div className="grid gap-3 md:grid-cols-3">
          {slots.map((m, i) => {
            const ok = m && round.good.includes(m);
            return (
              <button
                key={i}
                type="button"
                onClick={() => unplace(i)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => { if (drag) place(drag, i); setDrag(null); }}
                className={`min-h-[64px] rounded-xl border px-4 py-3 text-left text-sm transition ${m ? (checked ? (ok ? "border-[var(--lime)] bg-[var(--lime)]/10" : "border-rose-400/60 bg-rose-400/10") : "border-[var(--accent)]/60 bg-white/[0.03]") : "border-dashed border-white/15 text-[var(--muted)]"}`}
              >
                <AnimatePresence mode="wait">
                  <motion.span key={m ?? "empty"} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="block">
                    {m ?? `Input ${i + 1}: drop a metric here`}
                    {checked && m && !ok && <span className="mt-1 block text-xs text-[var(--muted)]">{round.notes[m]}</span>}
                  </motion.span>
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        {/* pool */}
        <div className="mt-8 flex flex-wrap gap-2">
          {round.pool.map((m) => {
            const used = slots.includes(m);
            return (
              <motion.button
                key={m}
                type="button"
                layout
                draggable={!checked}
                onDragStart={() => setDrag(m)}
                onClick={() => place(m)}
                whileTap={{ scale: 0.95 }}
                className={`rounded-full border px-3.5 py-2 font-mono text-xs transition ${used ? "border-white/5 text-white/25 line-through" : "border-white/15 hover:border-[var(--accent)]"}`}
              >
                {m}
              </motion.button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-5">
          <p className="font-mono text-xs text-[var(--muted)]">
            {checked ? `${hits} of 3 inputs drive it. ${hits === 3 ? "Ship the dashboard." : "Close. Swap the red ones."}` : `${placed.length} of 3 placed`}
          </p>
          <div className="flex gap-2">
            {checked ? (
              <>
                {hits < 3 && <button type="button" onClick={() => setChecked(false)} className="rounded-lg border border-white/15 px-4 py-2 text-sm">Fix it</button>}
                <button type="button" onClick={nextRound} className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white">Next product →</button>
              </>
            ) : (
              <button type="button" disabled={placed.length < 3} onClick={check} className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition disabled:opacity-30">Check my tree</button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
