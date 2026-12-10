"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const EMOJI = ["belt", "mountain", "rocket", "sparkle", "trophy", "pen", "pingpong", "bolt"];

/** Small delights: a console hello for curious devs, a Konami easter egg, and a thank-you when you reach the end. */
export default function Extras({ email }: { email: string }) {
  const [party, setParty] = useState(0);
  const [endToast, setEndToast] = useState(false);

  useEffect(() => {
    console.log(
      "%cHey, you opened the console%c\nI like people who look under the hood. Try the Konami code (↑↑↓↓←→←→BA).\nOr just say hi: " + email,
      "font: 700 16px system-ui; color: #ff7a45",
      "font: 13px system-ui",
    );
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      i = e.key === KONAMI[i] ? i + 1 : e.key === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) { i = 0; setParty((p) => p + 1); }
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
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("scroll", onScroll); };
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
    </>
  );
}
