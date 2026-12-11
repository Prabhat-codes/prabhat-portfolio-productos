"use client";

import { setTheme } from "./ThemeSwitch";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

type Cmd = { id: string; label: string; hint: string; group: string; run: () => void };

export default function CommandPalette({ email, resume, links }: { email: string; resume: string; links: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const cmds: Cmd[] = useMemo(
    () => [
      { id: "overview", label: "Overview", hint: "Hero", group: "Navigate", run: () => go("top") },
      { id: "cases", label: "Case studies (PRDs)", hint: "Problem → outcome", group: "Navigate", run: () => go("cases") },
      { id: "changelog", label: "Changelog", hint: "Career timeline", group: "Navigate", run: () => go("changelog") },
      { id: "builds", label: "Shipped builds", hint: "Side projects", group: "Navigate", run: () => go("builds") },
      { id: "bench", label: "Benchmarks", hint: "Awards & ranks", group: "Navigate", run: () => go("benchmarks") },
      { id: "plans", label: "Say hello", hint: "Contact", group: "Navigate", run: () => go("plans") },
      { id: "blog", label: "Read the blog", hint: "/blog", group: "Navigate", run: () => (window.location.href = "/blog") },
      {
        id: "copy", label: "Copy email address", hint: email, group: "Actions",
        run: () => { navigator.clipboard?.writeText(email); setToast("Email copied ✓"); },
      },
      { id: "terminal", label: "Open terminal", hint: "or press `", group: "Actions", run: () => window.dispatchEvent(new Event("open-terminal")) },
      { id: "shortcuts", label: "Keyboard shortcuts", hint: "or press ?", group: "Actions", run: () => window.dispatchEvent(new Event("open-shortcuts")) },
      { id: "theme", label: "Toggle appearance", hint: "Light / dark", group: "Actions", run: () => setTheme(!document.documentElement.classList.contains("light")) },
      { id: "mail", label: "Send an email", hint: "Opens mail app", group: "Actions", run: () => (window.location.href = `mailto:${email}`) },
      { id: "resume", label: "Download résumé", hint: "PDF", group: "Actions", run: () => window.open(resume, "_blank") },
      ...links.filter((l) => !l.href.startsWith("mailto")).map((l) => ({
        id: l.label, label: `Open ${l.label}`, hint: l.href.replace(/^https?:\/\//, ""), group: "Links", run: () => window.open(l.href, "_blank"),
      })),
    ],
    [email, resume, links],
  );

  const filtered = cmds.filter((c) => (c.label + c.hint).toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-palette", onOpen); };
  }, []);
  useEffect(() => { if (open) { setQ(""); setIdx(0); setTimeout(() => inputRef.current?.focus(), 20); } }, [open]);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(null), 1800); return () => clearTimeout(t); } }, [toast]);

  const exec = (c?: Cmd) => { if (!c) return; setOpen(false); setTimeout(c.run, 60); };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              className="border-gradient w-full max-w-[560px] overflow-hidden rounded-2xl bg-[#0e1013] shadow-2xl"
              initial={{ scale: 0.96, y: -8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-[var(--line)] px-4">
                <span className="text-[var(--muted)]">⌕</span>
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => {
                    if (e.target.value === ">") { setOpen(false); window.dispatchEvent(new Event("open-terminal")); return; }
                    setQ(e.target.value); setIdx(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, filtered.length - 1)); }
                    if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
                    if (e.key === "Enter") exec(filtered[idx]);
                  }}
                  placeholder="Search, or type > for the terminal…"
                  className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-[#5d626c]"
                />
                <span className="kbd">esc</span>
              </div>
              <div className="max-h-[52vh] overflow-y-auto p-2">
                {filtered.length === 0 && <p className="px-3 py-6 text-center text-sm text-[var(--muted)]">No results. Try &ldquo;email&rdquo;.</p>}
                {Array.from(new Set(filtered.map((c) => c.group))).map((g) => (
                  <div key={g} className="mb-1">
                    <p className="px-3 pb-1 pt-2 text-[11px] font-medium uppercase tracking-wider text-[#5d626c]">{g}</p>
                    {filtered.filter((c) => c.group === g).map((c) => {
                      const active = filtered.indexOf(c) === idx;
                      return (
                        <button
                          key={c.id}
                          onMouseEnter={() => setIdx(filtered.indexOf(c))}
                          onClick={() => exec(c)}
                          className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-sm transition ${active ? "bg-white/[0.07] text-white" : "text-[#c9cdd5]"}`}
                        >
                          <span>{c.label}</span>
                          <span className="truncate font-mono text-xs text-[#5d626c]">{c.hint}</span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 border-t border-[var(--line)] px-4 py-2.5 text-[11px] text-[#5d626c]">
                <span><span className="kbd">↑</span> <span className="kbd">↓</span> navigate</span>
                <span><span className="kbd">↵</span> select</span>
                <span className="ml-auto">Prabhat OS</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} className="fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 rounded-full border border-white/10 bg-[#15181d] px-4 py-2 text-sm shadow-xl">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function PaletteButton({ className = "" }: { className?: string }) {
  return (
    <button
      onClick={() => window.dispatchEvent(new Event("open-palette"))}
      className={`flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-[var(--muted)] transition hover:border-white/20 hover:text-white ${className}`}
    >
      <span>Search</span>
      <span className="kbd hidden sm:inline">Ctrl K</span>
    </button>
  );
}
