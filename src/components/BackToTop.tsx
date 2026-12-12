"use client";

// Phones only: a small "back to top" button above the chat button, after scrolling two screens.
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
          className="fixed bottom-[96px] right-[26px] z-[84] grid h-11 w-11 place-items-center rounded-full border text-lg shadow-lg backdrop-blur md:hidden"
          style={{ background: "color-mix(in oklab, var(--bg) 80%, transparent)", borderColor: "var(--line, rgba(127,127,127,.3))", color: "var(--fg)" }}
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  );
}
