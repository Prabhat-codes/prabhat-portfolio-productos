"use client";

// Highlight a sentence (10–280 characters) and a small bubble offers "Copy quote" or "Share".
// Desktop pointers only; ignores inputs, code and the terminal.
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";

export default function SelectShare({ name }: { name: string }) {
  const [pos, setPos] = useState<{ x: number; y: number; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const onUp = () => {
      setTimeout(() => {
        const sel = window.getSelection();
        const text = sel?.toString().trim().replace(/\s+/g, " ") ?? "";
        const node = sel?.anchorNode?.parentElement;
        if (!sel || sel.rangeCount === 0 || text.length < 10 || text.length > 280 || node?.closest("input,textarea,pre,code,[data-noshare],[role=dialog]")) {
          setPos(null);
          return;
        }
        const r = sel.getRangeAt(0).getBoundingClientRect();
        at = scrollY;
        setCopied(false);
        setPos({ x: Math.min(Math.max(r.left + r.width / 2, 110), innerWidth - 110), y: r.top, text });
      }, 10);
    };
    let at = 0;
    const onDown = () => { at = scrollY; };
    const hide = () => { if (Math.abs(scrollY - at) > 40) setPos(null); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    window.addEventListener("scroll", hide, { passive: true });
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("mouseup", onUp); window.removeEventListener("scroll", hide); };
  }, []);

  const quote = pos ? `“${pos.text}” — ${name}, ${location.origin}` : "";
  const copy = () => { navigator.clipboard?.writeText(quote); setCopied(true); track("Quote copied"); setTimeout(() => setPos(null), 900); };
  const share = () => {
    track("Quote shared");
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(location.origin)}`, "_blank", "noopener,width=600,height=640");
    setPos(null);
  };

  return (
    <AnimatePresence>
      {pos && (
        <motion.div
          data-noshare
          onMouseUp={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 6, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          className="fixed z-[300] flex -translate-x-1/2 -translate-y-full items-center gap-1 rounded-full p-1 text-xs font-semibold shadow-2xl"
          style={{ left: pos.x, top: pos.y - 10, background: "var(--fg)", color: "var(--bg)" }}
        >
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={copy} className="rounded-full px-3 py-1.5 transition hover:opacity-80">{copied ? "Copied" : "Copy quote"}</button>
          <span className="h-4 w-px opacity-30" style={{ background: "var(--bg)" }} />
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={share} className="rounded-full px-3 py-1.5 transition hover:opacity-80">Share on LinkedIn</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
