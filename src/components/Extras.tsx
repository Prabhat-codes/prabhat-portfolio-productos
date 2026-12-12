"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const EMOJI = ["belt", "mountain", "rocket", "sparkle", "trophy", "pen", "pingpong", "bolt"];

/** Small delights: a console hello for curious devs, a Konami easter egg, a thank-you when you reach the end,
 *  and a one-time "before you go" card when the mouse heads for the tab bar (desktop, after 15 s, once per session). */
export default function Extras({ email, resumeUrl }: { email: string; resumeUrl?: string }) {
  const [party, setParty] = useState(0);
  const [endToast, setEndToast] = useState(false);
  const [exitCard, setExitCard] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mailCopied, setMailCopied] = useState(false);
  useEffect(() => {
    if (!exitCard) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setExitCard(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exitCard]);

  useEffect(() => {
    console.log(
      "%cHey, you opened the console%c\nI like people who look under the hood. Try the Konami code (↑↑↓↓←→←→BA), or just type 'hire'.\nOr just say hi: " + email,
      "font: 700 16px system-ui; color: #ff7a45",
      "font: 13px system-ui",
    );
    let i = 0;
    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      i = e.key === KONAMI[i] ? i + 1 : e.key === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) { i = 0; setParty((p) => p + 1); }
      // Typing "hire" anywhere (outside a text field) also starts the party.
      const t = e.target;
      if (t instanceof Element && t.closest("input, textarea, [contenteditable]")) return;
      if (e.key.length === 1) {
        typed = (typed + e.key.toLowerCase()).slice(-4);
        if (typed === "hire") { typed = ""; setParty((p) => p + 1); }
      }
    };
    let shown = false;
    const onScroll = () => {
      if (shown) return;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atEnd && window.scrollY > 1500) {
        shown = true;
        setEndToast(true);
        setTimeout(() => setEndToast(false), 5000);
      }
    };
    // Any email link also copies the address (mailto does nothing on laptops without a mail app).
    const onMail = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="mailto:"]') as HTMLAnchorElement | null;
      if (!a) return;
      navigator.clipboard?.writeText(a.href.replace("mailto:", "").split("?")[0]).then(() => {
        setMailCopied(true);
        setTimeout(() => setMailCopied(false), 2200);
      }).catch(() => {});
    };
    document.addEventListener("click", onMail, true);
    const born = Date.now();
    const onLeave = (e: MouseEvent) => {
      if (e.relatedTarget || e.clientY > 8 || shown || Date.now() - born < 15000) return;
      if (!matchMedia("(pointer: fine)").matches || sessionStorage.getItem("exit-card")) return;
      sessionStorage.setItem("exit-card", "1");
      setExitCard(true);
      setTimeout(() => setExitCard(false), 8000);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("scroll", onScroll); document.removeEventListener("mouseout", onLeave); document.removeEventListener("click", onMail, true); };
  }, [email]);

  useEffect(() => {
    if (!party) return;
    const t = setTimeout(() => setParty(0), 4200);
    return () => clearTimeout(t);
  }, [party]);

  return (
    <>
      <AnimatePresence>
        {party > 0 && (
          <motion.div key={party} className="pointer-events-none fixed inset-0 z-[200] overflow-hidden" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {Array.from({ length: 40 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute text-3xl"
                style={{ left: `${(i * 37) % 100}%` }}
                initial={{ y: -60, rotate: 0 }}
                animate={{ y: "110vh", rotate: (i % 2 ? 1 : -1) * 360 }}
                transition={{ duration: 2.4 + (i % 5) * 0.35, delay: (i % 10) * 0.08, ease: "easeIn" }}
              >
                <Icon name={EMOJI[i % EMOJI.length]} size={34} className="text-[var(--accent)]" />
              </motion.span>
            ))}
            <motion.p
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl px-6 py-4 text-center text-lg font-bold shadow-2xl"
              style={{ background: "var(--fg)", color: "var(--bg)" }}
            >
              You found the easter egg<br />
              <span className="text-sm font-medium opacity-80">Curiosity is a PM superpower. Let&apos;s talk.</span>
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {endToast && (
          <motion.a
            href={`mailto:${email}`}
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-24 left-1/2 z-[150] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-2xl border px-5 py-4 text-sm shadow-2xl"
            style={{ background: "var(--bg)", color: "var(--fg)", borderColor: "var(--line)" }}
          >
            <b className="flex items-center gap-2"><Icon name="thanks" size={20} className="text-[var(--accent)]" />You read all the way down. Thank you.</b>
            <span className="mt-1 block" style={{ color: "var(--muted)" }}>That&apos;s rarer than you&apos;d think. Tap to say hi →</span>
          </motion.a>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {mailCopied && (
          <motion.div
            role="status"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-24 left-1/2 z-[170] -translate-x-1/2 rounded-full border px-4 py-2 text-xs font-semibold shadow-xl"
            style={{ background: "var(--fg)", color: "var(--bg)", borderColor: "var(--line)" }}
          >
            Email copied: {email}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {exitCard && (
          <motion.div
            role="status"
            initial={{ y: -90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -90, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="fixed left-1/2 top-4 z-[160] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border px-5 py-4 text-sm shadow-2xl"
            style={{ background: "var(--bg)", color: "var(--fg)", borderColor: "var(--line)" }}
          >
            <button type="button" aria-label="Close" onClick={() => setExitCard(false)} className="absolute right-3 top-2.5 text-lg opacity-50 transition hover:opacity-100">×</button>
            <b className="block">Before you go</b>
            <span className="mt-1 block" style={{ color: "var(--muted)" }}>Take the one-page version with you, or keep my email for later.</span>
            <span className="mt-3 flex flex-wrap gap-2">
              {resumeUrl && (
                <a href={resumeUrl} target="_blank" className="rounded-full px-3.5 py-1.5 text-xs font-semibold" style={{ background: "var(--fg)", color: "var(--bg)" }}>Résumé (PDF)</a>
              )}
              <button
                type="button"
                onClick={() => { navigator.clipboard?.writeText(email); setCopied(true); }}
                className="rounded-full border px-3.5 py-1.5 text-xs font-semibold"
                style={{ borderColor: "var(--line)" }}
              >
                {copied ? "Copied" : "Copy email"}
              </button>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
