"use client";

// "Feature flags" for the site itself: real toggles that change the page live.
// Recruiter mode hides the nice-to-have sections (marked data-extra),
// compact mode tightens spacing, confetti makes clicks burst, appearance flips the theme.
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { track } from "@vercel/analytics";
import { setTheme, useTheme } from "./ThemeSwitch";

type Flag = { key: string; label: string; desc: string; rollout: string };
const FLAGS: Flag[] = [
  { key: "recruiter_mode", label: "Recruiter mode", desc: "Hide the extras. Keep PRDs, changelog, builds and contact.", rollout: "Recommended if busy" },
  { key: "compact_layout", label: "Compact layout", desc: "Less air between sections. Same content.", rollout: "Beta" },
  { key: "click_confetti", label: "Click confetti", desc: "Every click ships a tiny celebration.", rollout: "Experimental" },
  { key: "light_appearance", label: "Light appearance", desc: "Same OS, daylight edition.", rollout: "GA" },
];

function burst(x: number, y: number) {
  const colors = ["#8b7bff", "#c8f53c", "#ff7a45", "#38bdf8", "#f472b6"];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("span");
    const a = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
    const d = 40 + Math.random() * 50;
    s.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:6px;height:${4 + Math.random() * 6}px;background:${colors[i % 5]};border-radius:2px;pointer-events:none;z-index:400`;
    document.body.appendChild(s);
    s.animate(
      [{ transform: "translate(-50%,-50%) rotate(0)", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 30}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }],
      { duration: 700 + Math.random() * 300, easing: "cubic-bezier(.2,.8,.3,1)" },
    ).onfinish = () => s.remove();
  }
}

export default function FeatureFlags() {
  const { light } = useTheme();
  const [on, setOn] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try { setOn(JSON.parse(sessionStorage.getItem("flags") || "{}")); } catch {}
  }, []);

  useEffect(() => {
    const h = document.documentElement;
    h.classList.toggle("recruiter", !!on.recruiter_mode);
    h.classList.toggle("compact", !!on.compact_layout);
    sessionStorage.setItem("flags", JSON.stringify(on));
    if (!on.click_confetti) return;
    const click = (e: MouseEvent) => burst(e.clientX, e.clientY);
    window.addEventListener("click", click);
    return () => window.removeEventListener("click", click);
  }, [on]);

  const value = (k: string) => (k === "light_appearance" ? light : !!on[k]);
  const flip = (k: string, e: React.MouseEvent) => {
    const next = !value(k);
    if (k === "light_appearance") setTheme(next, e.clientX, e.clientY);
    else setOn((o) => ({ ...o, [k]: next }));
    track("Flag toggled", { flag: k, on: next });
  };
  const live = FLAGS.filter((f) => value(f.key)).length;

  return (
    <section id="flags" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Feature flags</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Configure this site.</h2>
        </div>
        <p className="font-mono text-xs text-[var(--muted)]">
          <span className="pulse-dot mr-2 inline-block h-2 w-2 rounded-full bg-[var(--lime)]" />
          {live} of {FLAGS.length} flags on · production
        </p>
      </div>
      <div className="border-gradient mt-8 overflow-hidden rounded-2xl bg-[var(--card)]">
        {FLAGS.map((f, i) => {
          const v = value(f.key);
          return (
            <button
              key={f.key}
              type="button"
              role="switch"
              aria-checked={v}
              onClick={(e) => flip(f.key, e)}
              className={`group flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-white/[0.03] md:px-6 ${i ? "border-t border-white/[0.06]" : ""}`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{f.label}</span>
                  <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-[var(--muted)]">{f.key}</code>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-[var(--muted)]">{f.rollout}</span>
                </div>
                <p className="mt-1 text-sm text-[var(--muted)]">{f.desc}</p>
              </div>
              <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${v ? "bg-[var(--accent)]" : "bg-white/15"}`}>
                <motion.span
                  className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow"
                  style={{ backgroundColor: "#fff" }}
                  initial={false}
                  animate={{ left: v ? 22 : 2 }}
                  transition={{ type: "spring", stiffness: 600, damping: 34 }}
                />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
