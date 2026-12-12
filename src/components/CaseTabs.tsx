"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { CaseStudy } from "@/content/types";

const tabs = [
  ["problem", "Problem"],
  ["approach", "Approach"],
  ["outcome", "Outcome"],
] as const;

function CopyMd({ cs }: { cs: CaseStudy }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    const md = [
      `# ${cs.title}`,
      `${cs.org} · ${cs.year} · ${cs.kind}`,
      `## Problem\n${cs.problem}`,
      `## Approach\n${cs.approach}`,
      `## Outcome\n${cs.outcome}`,
      cs.metrics?.length ? `## Metrics\n${cs.metrics.map((m) => `- ${Object.values(m).join(": ")}`).join("\n")}` : "",
      `Source: ${location.origin}/#cases`,
    ].filter(Boolean).join("\n\n");
    try { await navigator.clipboard.writeText(md); setDone(true); setTimeout(() => setDone(false), 1600); } catch {}
  };
  return (
    <button type="button" onClick={copy} className="ml-auto inline-flex min-h-[32px] items-center rounded-md border border-[var(--line)] px-2 font-mono text-[11px] text-[var(--muted)] transition hover:text-[var(--fg)]">
      {done ? "Copied" : "Copy as Markdown"}
    </button>
  );
}

/** Rough reading time from all the text in a case study (230 words a minute). */
function readTime(cs: unknown) {
  const words = JSON.stringify(cs).replace(/"[a-zA-Z]+":/g, " ").split(/\s+/).filter(Boolean).length;
  const secs = Math.round((words / 230) * 60 / 5) * 5;
  return secs < 60 ? `${Math.max(15, secs)} sec read` : `${Math.round(secs / 60)} min read`;
}

export default function CaseTabs({ cases }: { cases: CaseStudy[] }) {
  const [active, setActive] = useState(0);
  const [tab, setTab] = useState<(typeof tabs)[number][0]>("problem");
  const cs = cases[active];

  return (
    <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
      {/* list */}
      <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-col">
        {cases.map((c, i) => (
          <button
            key={c.slug}
            onClick={() => { setActive(i); setTab("problem"); }}
            className={`group relative rounded-xl border p-3 text-left transition md:p-4 ${i === active ? "border-white/15 bg-white/[0.05]" : "border-transparent hover:bg-white/[0.03]"}`}
          >
            {i === active && <motion.span layoutId="case-bar" className="absolute bottom-3 left-0 top-3 w-[2px] rounded bg-[var(--accent)]" />}
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">PRD-{String(i + 1).padStart(3, "0")} · {c.org}</p>
            <p className={`mt-1.5 text-[13px] leading-snug md:text-[15px] ${i === active ? "text-white" : "text-[#b9bec7]"}`}>{c.title}</p>
          </button>
        ))}
      </div>

      {/* doc */}
      <div className="border-gradient relative overflow-hidden rounded-2xl bg-[var(--card)]">
        <div className="flex items-center gap-2 border-b border-[var(--line)] px-5 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate font-mono text-xs text-[var(--muted)]">prd/{cs.slug}.md · {readTime(cs)}</span>
          <CopyMd cs={cs} />
          <span className="ml-2 hidden rounded-full bg-[var(--lime)]/10 px-2 py-0.5 font-mono text-[11px] text-[var(--lime)] sm:inline">● Shipped</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={cs.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
              <span className="rounded-md border border-white/10 px-2 py-0.5">{cs.kind}</span>
              <span className="rounded-md border border-white/10 px-2 py-0.5">{cs.year}</span>
              <span className="rounded-md border border-white/10 px-2 py-0.5">Owner: Prabhat</span>
            </div>
            <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight md:text-4xl">{cs.title}</h3>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {cs.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-white/[0.06] bg-black/30 p-4">
                  <p className="text-2xl font-semibold tracking-tight text-white md:text-4xl">{m.value}</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">{m.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 inline-flex rounded-lg border border-white/10 bg-black/30 p-1">
              {tabs.map(([k, l]) => (
                <button key={k} onClick={() => setTab(k)} className="relative rounded-md px-4 py-1.5 text-sm">
                  {tab === k && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-md bg-white/10" transition={{ type: "spring", stiffness: 500, damping: 35 }} />}
                  <span className={`relative ${tab === k ? "text-white" : "text-[var(--muted)]"}`}>{l}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.p key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-5 max-w-2xl text-lg leading-relaxed text-[#cfd3da]">
                {cs[tab]}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
