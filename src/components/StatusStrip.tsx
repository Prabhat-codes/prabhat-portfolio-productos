"use client";

// A status page for a person: everything operational, 90-day uptime bars, hover for a day.
import { motion } from "motion/react";

const SERVICES = [
  { name: "Open to PM roles", note: "Full-time, 2027" },
  { name: "Email replies", note: "Usually within 24 hours" },
  { name: "Coffee chats", note: "20 minutes, no slides" },
  { name: "Résumé", note: "Up to date" },
];

export default function StatusStrip() {
  const days = 45;
  return (
    <section id="status" className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
      <div className="border-gradient rounded-2xl bg-[var(--card)] p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2.5 font-medium">
            <span className="pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-[var(--lime)]" />
            All systems operational
          </p>
          <p className="font-mono text-xs text-[var(--muted)]">status.prabhat · updated today</p>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {SERVICES.map((s, si) => (
            <div key={s.name} className="rounded-xl border border-white/[0.06] p-3.5">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-medium">{s.name}</span>
                <span className="font-mono text-[11px] text-[var(--lime)]">Operational</span>
              </div>
              <p className="mt-0.5 text-xs text-[var(--muted)]">{s.note}</p>
              <div className="mt-3 flex h-6 items-end gap-[3px]" aria-hidden>
                {Array.from({ length: days }).map((_, d) => (
                  <motion.span
                    key={d}
                    title={`${days - d} days ago · operational`}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: si * 0.08 + d * 0.008, duration: 0.3 }}
                    className="h-full flex-1 origin-bottom rounded-[2px] bg-[var(--lime)] opacity-70 transition-opacity hover:opacity-100"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
