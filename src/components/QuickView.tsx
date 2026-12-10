"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { SiteContent } from "@/content/types";

type Props = Pick<SiteContent, "name" | "avatar" | "headline" | "heroStats" | "email" | "resumeUrl" | "links" | "openTo" | "location"> & {
  position?: "bottom-left" | "bottom-right" | "top-right" | "above-dock";
};

const why = [
  "Two years shipping software at Wells Fargo, so I know what engineers need from a PM",
  "Ran discovery → wireframes → launch myself, with 85% adoption",
  "MBA at XLRI for the business half: brand, growth and P&L",
  "Builds prototypes on weekends (5+ live products)",
];

/** A 30-second summary for recruiters in a hurry. Styled with the host site's CSS variables. */
export default function QuickView({ position = "bottom-left", ...c }: Props) {
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setNudge(true), 9000);
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => { clearTimeout(t); window.removeEventListener("keydown", k); };
  }, []);

  const pos = position === "bottom-right" ? "bottom-5 right-5" : position === "top-right" ? "top-16 right-4" : position === "above-dock" ? "bottom-[84px] left-4 md:bottom-6 md:left-6" : "bottom-5 left-5";
  const linkedin = c.links.find((l) => /linkedin/i.test(l.label));

  return (
    <>
      <motion.button
        onClick={() => { setOpen(true); setNudge(false); }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2 }}
        className={`fixed ${pos} z-[80] flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold shadow-lg backdrop-blur-md transition hover:scale-105`}
        style={{ background: "color-mix(in srgb, var(--bg) 82%, transparent)", color: "var(--fg)", borderColor: "var(--line)" }}
        aria-label="Open the 30-second summary"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: "var(--accent)" }} />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: "var(--accent)" }} />
        </span>
        <span className="sm:hidden">30-sec version</span>
        <span className="hidden sm:inline">In a hurry? 30-sec version</span>
        <AnimatePresence>
          {nudge && !open && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute -top-11 left-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-medium shadow-md"
              style={{ background: "var(--fg)", color: "var(--bg)" }}
            >
              Recruiter? Start here ↓
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="30-second summary"
              initial={{ y: 60, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-t-3xl border p-6 shadow-2xl sm:rounded-3xl sm:p-8"
              style={{ background: "var(--bg)", color: "var(--fg)", borderColor: "var(--line)" }}
            >
              <button onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-lg opacity-70 transition hover:opacity-100" style={{ background: "var(--card)" }}>✕</button>
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.avatar} alt="" className="h-16 w-16 rounded-2xl object-cover" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>The 30-second version</p>
                  <p className="text-xl font-bold">{c.name}</p>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>{c.location}</p>
                </div>
              </div>
              <p className="mt-5 text-lg font-semibold leading-snug">{c.headline}</p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {c.heroStats.map((s) => (
                  <div key={s.label} className="rounded-2xl p-3" style={{ background: "var(--card)" }}>
                    <p className="text-2xl font-bold">{s.value}</p>
                    <p className="text-xs leading-tight" style={{ color: "var(--muted)" }}>{s.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Why me for a PM role</p>
              <ul className="mt-3 space-y-2.5">
                {why.map((w) => (
                  <li key={w} className="flex gap-3 text-[15px] leading-snug">
                    <span style={{ color: "var(--accent)" }}>✓</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl px-4 py-3 text-sm font-medium" style={{ background: "var(--card)" }}>● {c.openTo}</p>
              <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                <a href={c.resumeUrl} target="_blank" className="rounded-2xl px-4 py-3 text-center text-sm font-bold" style={{ background: "var(--fg)", color: "var(--bg)" }}>Résumé (PDF)</a>
                <a href={`mailto:${c.email}?subject=Let%27s%20talk%20about%20a%20PM%20role`} className="rounded-2xl border px-4 py-3 text-center text-sm font-bold" style={{ borderColor: "var(--line)" }}>Email me</a>
                {linkedin && <a href={linkedin.href} target="_blank" rel="noreferrer" className="rounded-2xl border px-4 py-3 text-center text-sm font-bold" style={{ borderColor: "var(--line)" }}>LinkedIn ↗</a>}
              </div>
              <button onClick={() => setOpen(false)} className="mt-4 w-full text-center text-sm underline underline-offset-4" style={{ color: "var(--muted)" }}>
                Or keep scrolling for the full story →
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
