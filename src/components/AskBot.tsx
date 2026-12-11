"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/content/types";
import Icon from "@/components/Icon";

type Msg = { from: "bot" | "me"; text: string };
type QA = { q: string; keys: string[]; a: (c: SiteContent) => string };

const QAS: QA[] = [
  { q: "Why product management?", keys: ["why", "pm", "product", "switch", "transition"], a: (c) => c.about[0] + " " + c.about[1] },
  { q: "What did you do at Wells Fargo?", keys: ["wells", "fargo", "engineer", "bank", "work", "experience"], a: () => "Two years as a Software Engineer (Aug '23 – Jun '25). I built UI screens for a vendor platform behind 68M customer data syncs, turned 40+ stakeholder inputs into 10 shipped features, and designed 2 user journeys that 85% of users adopted. I was fast-track promoted within a year." },
  { q: "What's your biggest impact?", keys: ["impact", "biggest", "proud", "achievement", "best"], a: (c) => `Probably ${c.caseStudies[0]?.title.toLowerCase()}. ${c.caseStudies[0]?.outcome}` },
  { q: "What are you best at?", keys: ["strength", "good at", "superpower", "skill"], a: () => "Translating. I can sit with engineers, users and business people and turn what they say into something shippable. And I prototype: if an idea needs proof, I'll build a clickable version over the weekend." },
  { q: "When can you join?", keys: ["join", "available", "start", "notice", "when", "graduat"], a: (c) => `I'm in the XLRI Jamshedpur batch of 2025–27, so I'm ${c.openTo.toLowerCase()}. Happy to chat about internships or projects before that.` },
  { q: "Do you still code?", keys: ["code", "coding", "tech", "build", "develop", "stack"], a: (c) => `Yes! On weekends. Recent builds include ${c.builds.slice(0, 3).map((b) => b.name).join(", ")}. React, Next.js, Python and Supabase are my usual tools.` },
  { q: "Something fun about you?", keys: ["fun", "hobby", "hobbies", "personal", "interest"], a: (c) => c.life.slice(0, 3).map((l) => `${l.title}: ${l.detail}`).join("  ·  ") },
  { q: "How do I reach you?", keys: ["contact", "reach", "email", "phone", "call", "hire"], a: (c) => `Email ${c.email} or call ${c.phone}. My résumé is at ${c.resumeUrl} and LinkedIn is in the footer.` },
];

function answer(input: string, c: SiteContent) {
  const t = input.toLowerCase();
  let best: QA | null = null;
  let score = 0;
  for (const qa of QAS) {
    const s = qa.keys.reduce((n, k) => n + (t.includes(k) ? 1 : 0), 0);
    if (s > score) { score = s; best = qa; }
  }
  return best ? best.a(c) : `Good question. That one's better answered over a quick call. Drop me a line at ${c.email} and I'll reply within a day.`;
}

export default function AskBot({ content, inline = false }: { content: SiteContent; inline?: boolean }) {
  const [open, setOpen] = useState(inline);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: `Hi! I'm ${content.shortName}'s pocket assistant. Pick a question or type your own.` }]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [asked, setAsked] = useState<string[]>([]);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inline || !open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inline, open]);
  useEffect(() => { const el = box.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" }); }, [msgs, typing]);

  const ask = (q: string) => {
    if (!q.trim() || typing) return;
    setMsgs((m) => [...m, { from: "me", text: q }]);
    setAsked((a) => [...a, q]);
    setInput("");
    setTyping(true);
    const reply = answer(q, content);
    setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { from: "bot", text: reply }]); }, 600 + Math.min(1400, reply.length * 8));
  };

  const chips = QAS.filter((q) => !asked.includes(q.q)).slice(0, 4);

  const panel = (
    <div className={`flex flex-col overflow-hidden ${inline ? "h-[460px] rounded-[28px]" : "h-[min(560px,75svh)] w-[min(380px,calc(100vw-2rem))] rounded-3xl shadow-2xl"} border`} style={{ background: "var(--bg)", color: "var(--fg)", borderColor: "var(--line)" }}>
      <div className="flex items-center gap-3 border-b px-4 py-3" style={{ borderColor: "var(--line)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={content.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
        <div className="flex-1">
          <p className="text-sm font-bold">Ask {content.shortName}</p>
          <p className="flex items-center gap-1.5 text-xs" style={{ color: "var(--muted)" }}><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Usually replies instantly</p>
        </div>
        {!inline && <button onClick={() => setOpen(false)} aria-label="Close chat" className="grid h-8 w-8 place-items-center rounded-full text-sm" style={{ background: "var(--card)" }}>✕</button>}
      </div>
      <div ref={box} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {msgs.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
            <p className="max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed" style={m.from === "me" ? { background: "var(--accent)", color: "#fff" } : { background: "var(--card)" }}>{m.text}</p>
          </motion.div>
        ))}
        {typing && (
          <div className="flex gap-1 rounded-2xl px-4 py-3" style={{ background: "var(--card)", width: "fit-content" }}>
            {[0, 1, 2].map((d) => <motion.span key={d} className="h-2 w-2 rounded-full" style={{ background: "var(--muted)" }} animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />)}
          </div>
        )}
      </div>
      {chips.length > 0 && (
        <div className="flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
          {chips.map((q) => (
            <button key={q.q} onClick={() => ask(q.q)} className="shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition hover:opacity-80" style={{ borderColor: "var(--line)" }}>{q.q}</button>
          ))}
        </div>
      )}
      <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-2 border-t p-3" style={{ borderColor: "var(--line)" }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything…" className="min-w-0 flex-1 rounded-full border bg-transparent px-4 py-2 text-sm outline-none" style={{ borderColor: "var(--line)" }} aria-label="Your question" />
        <button className="rounded-full px-4 py-2 text-sm font-bold" style={{ background: "var(--fg)", color: "var(--bg)" }}>Send</button>
      </form>
    </div>
  );

  if (inline) return panel;
  return (
    <div className="fixed bottom-5 right-5 z-[85] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.96 }} transition={{ type: "spring", stiffness: 340, damping: 28 }} style={{ transformOrigin: "bottom right" }}>
            {panel}
          </motion.div>
        )}
      </AnimatePresence>
      {!open && (
        <motion.button
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 3, type: "spring" }}
          onClick={() => setOpen(true)}
          className="grid h-14 w-14 place-items-center rounded-full text-2xl shadow-xl transition hover:scale-110"
          style={{ background: "var(--accent)", color: "#fff" }}
          aria-label={`Ask ${content.shortName} a question`}
        >
          <Icon name="chat" size={26} weight="fill" />
        </motion.button>
      )}
    </div>
  );
}
