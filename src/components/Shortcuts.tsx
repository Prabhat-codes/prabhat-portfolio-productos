"use client";

// Keyboard shortcuts, like a real app: "?" opens the sheet, T flips appearance, G then a letter jumps.
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { setTheme } from "./ThemeSwitch";

const JUMPS: Record<string, [string, string]> = {
  c: ["#cases", "Case studies"],
  l: ["#changelog", "Changelog"],
  b: ["#builds", "Builds"],
  m: ["#metric-tree", "Metric tree"],
  f: ["#flags", "Feature flags"],
  h: ["#plans", "Say hello"],
};
const ROWS: [string[], string][] = [
  [["Ctrl", "K"], "Command palette"],
  [["`"], "Terminal"],
  [["T"], "Light / dark appearance"],
  [["?"], "This sheet"],
  ...Object.entries(JUMPS).map(([k, [, label]]) => [["G", k.toUpperCase()], `Go to ${label.toLowerCase()}`] as [string[], string]),
];

export default function Shortcuts() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    let g = 0;
    const flash = (t: string) => { setToast(t); setTimeout(() => setToast(""), 1200); };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (e.key === "?") { e.preventDefault(); setOpen((o) => !o); track("Shortcuts opened"); return; }
      if (e.key === "Escape") { setOpen(false); return; }
      if (Date.now() - g < 900 && JUMPS[k]) {
        g = 0;
        document.querySelector(JUMPS[k][0])?.scrollIntoView({ behavior: "smooth" });
        setOpen(false);
        flash(`→ ${JUMPS[k][1]}`);
        return;
      }
      if (k === "g") { g = Date.now(); return; }
      if (k === "t") {
        const light = !document.documentElement.classList.contains("light");
        setTheme(light, innerWidth - 60, 30);
        flash(light ? "Light appearance" : "Dark appearance");
      }
    };
    const openIt = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-shortcuts", openIt);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-shortcuts", openIt); };
  }, []);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              role="dialog"
              aria-label="Keyboard shortcuts"
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 16, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 16, scale: 0.97 }}
              className="w-full max-w-md rounded-2xl border border-white/10 bg-[var(--card)] p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Keyboard shortcuts</p>
                <button type="button" onClick={() => setOpen(false)} className="kbd" aria-label="Close">Esc</button>
              </div>
              <ul className="mt-4 divide-y divide-white/[0.06]">
                {ROWS.map(([keys, label]) => (
                  <li key={label} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="text-[var(--muted)]">{label}</span>
                    <span className="flex gap-1">{keys.map((k) => <kbd key={k} className="kbd">{k}</kbd>)}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="fixed bottom-6 left-1/2 z-[260] -translate-x-1/2 rounded-full border border-white/10 bg-[var(--card)] px-4 py-2 font-mono text-xs shadow-xl">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
