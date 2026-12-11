"use client";

// A real little shell for Prabhat OS. Open with the backtick key (`),
// from the command palette ("Open terminal"), or by typing ">" there.
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import type { SiteContent } from "@/content/types";
import { setTheme } from "./ThemeSwitch";

type Line = { kind: "in" | "out" | "err" | "ok"; text: string };
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function Terminal({ c }: { c: SiteContent }) {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [val, setVal] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);

  const banner: Line[] = [
    { kind: "ok", text: "Prabhat OS 27.0 · tty1" },
    { kind: "out", text: "Type `help` to see what this machine can do." },
  ];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "`" && !/INPUT|TEXTAREA/.test(t.tagName) && !t.isContentEditable) { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-terminal", onOpen);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-terminal", onOpen); };
  }, []);
  useEffect(() => {
    if (!open) return;
    if (!lines.length) setLines(banner);
    track("Terminal opened");
    setTimeout(() => input.current?.focus(), 30);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [lines]);

  const builds = c.builds.map((b) => ({ ...b, key: slug(b.name) }));
  const run = (raw: string): Line[] => {
    const [cmd, ...rest] = raw.trim().split(/\s+/);
    const arg = rest.join(" ").toLowerCase();
    const out = (text: string): Line => ({ kind: "out", text });
    switch ((cmd || "").toLowerCase()) {
      case "": return [];
      case "help": return [
        out("whoami           who runs this machine"),
        out("ls [builds|prds] list things I've made"),
        out("open <build>     open a build in a new tab"),
        out("cat principles   how I work"),
        out("skills           what's installed"),
        out("hire             the important one"),
        out("theme light|dark change appearance"),
        out("clear · exit"),
      ];
      case "whoami": return [out(`${c.name} · ${c.location}`), out(c.headline), out(c.openTo)];
      case "ls":
        if (arg.startsWith("prd") || arg.startsWith("case")) return c.caseStudies.map((s) => out(`${slug(s.org)}/${s.slug}.md   ${s.title}`));
        if (!arg || arg.startsWith("build")) return builds.map((b) => out(`${b.key.padEnd(18)} ${b.tagline}`));
        return [{ kind: "err", text: `ls: ${arg}: no such directory. Try \`ls builds\`.` }];
      case "open": case "cd": {
        const b = builds.find((x) => x.key.startsWith(slug(arg)) && arg);
        if (!b) return [{ kind: "err", text: `open: '${arg || "?"}' not found. Run \`ls builds\`.` }];
        if (!b.href) return [out(`${b.name} runs offline only, so there's nothing to open. It's private by design.`)];
        window.open(b.href, "_blank");
        return [{ kind: "ok", text: `→ launching ${b.name}…` }];
      }
      case "cat":
        if (arg.startsWith("princ")) return c.principles.map((p, i) => out(`${String(i + 1).padStart(2, "0")}  ${p.title}`));
        return [{ kind: "err", text: `cat: ${arg || "?"}: try \`cat principles\`` }];
      case "skills": return c.skills.map((s) => out(`${s.group.padEnd(10)} ${s.items.join(", ")}`));
      case "hire": case "sudo":
        if (cmd === "sudo" && !arg.includes("hire")) return [{ kind: "err", text: "Nice try. The only sudo command here is `sudo hire prabhat`." }];
        track("Terminal hire");
        setTimeout(() => { setOpen(false); document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" }); }, 900);
        return [{ kind: "ok", text: "Permission granted. Opening the conversation…" }, out(`Or write directly: ${c.email}`)];
      case "theme":
        if (arg === "light" || arg === "dark") { setTheme(arg === "light"); return [{ kind: "ok", text: `appearance → ${arg}` }]; }
        return [{ kind: "err", text: "usage: theme light|dark" }];
      case "rm": return [{ kind: "err", text: "rm: permission denied. Shipped things stay shipped." }];
      case "exit": setTimeout(() => setOpen(false), 150); return [out("bye. Come back soon.")];
      default: return [{ kind: "err", text: `${cmd}: command not found. Type \`help\`.` }];
    }
  };

  const submit = () => {
    const v = val;
    setVal(""); setHi(-1);
    if (v.trim()) setHist((h) => [v, ...h].slice(0, 30));
    if (v.trim().toLowerCase() === "clear") return setLines([]);
    setLines((l) => [...l, { kind: "in", text: v }, ...run(v)]);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[120] flex items-end justify-center bg-black/50 p-3 backdrop-blur-sm md:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div
            role="dialog"
            aria-label="Terminal"
            className="w-full max-w-[680px] overflow-hidden rounded-xl border border-[#2a2e36] bg-[#0b0d10] font-mono text-[13px] text-[#d6d9df] shadow-2xl"
            initial={{ y: 30, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            onClick={(e) => { e.stopPropagation(); input.current?.focus(); }}
          >
            <div className="flex items-center gap-2 border-b border-[#1c1f25] px-4 py-2.5">
              <button type="button" aria-label="Close terminal" onClick={() => setOpen(false)} className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs text-[#6b717c]">guest@prabhat-os: ~</span>
            </div>
            <div ref={box} className="h-[46vh] max-h-[420px] overflow-y-auto px-4 py-3 leading-relaxed">
              {lines.map((l, i) => (
                <div key={i} className={`whitespace-pre-wrap ${l.kind === "err" ? "text-[#ff8a80]" : l.kind === "ok" ? "text-[#c8f53c]" : l.kind === "in" ? "text-white" : "text-[#aeb3bc]"}`}>
                  {l.kind === "in" && <span className="text-[#8b7bff]">❯ </span>}{l.text}
                </div>
              ))}
              <div className="flex items-center">
                <span className="text-[#8b7bff]">❯&nbsp;</span>
                <input
                  ref={input}
                  value={val}
                  onChange={(e) => setVal(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submit();
                    if (e.key === "ArrowUp") { e.preventDefault(); const n = Math.min(hi + 1, hist.length - 1); if (n >= 0) { setHi(n); setVal(hist[n]); } }
                    if (e.key === "ArrowDown") { e.preventDefault(); const n = hi - 1; setHi(n); setVal(n >= 0 ? hist[n] : ""); }
                  }}
                  aria-label="Terminal input"
                  autoCapitalize="off" autoCorrect="off" spellCheck={false}
                  className="flex-1 bg-transparent text-white caret-[#c8f53c] outline-none"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2 border-t border-[#1c1f25] px-4 py-2">
              {["whoami", "ls builds", "ls prds", "hire"].map((s) => (
                <button key={s} type="button" onClick={() => setLines((l) => [...l, { kind: "in", text: s }, ...run(s)])} className="rounded-md border border-[#2a2e36] px-2 py-0.5 text-[11px] text-[#aeb3bc] transition hover:border-[#8b7bff] hover:text-white">
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
