"use client";

// Marks the header nav link for the section on screen (data-active + aria-current). Styling lives in CSS.
import { useEffect } from "react";

export default function NavSpy({ selector = "header nav a[href^='#']" }: { selector?: string }) {
  useEffect(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>(selector)];
    const targets = links.map((a) => document.querySelector(a.getAttribute("href") || "")).filter(Boolean) as HTMLElement[];
    if (!targets.length) return;
    const tick = () => {
      const line = innerHeight * 0.4;
      let current: string | null = null;
      for (const t of targets) if (t.getBoundingClientRect().top <= line && t.getBoundingClientRect().bottom > line) current = "#" + t.id;
      for (const a of links) {
        const on = a.getAttribute("href") === current;
        a.toggleAttribute("data-active", on);
        if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      }
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    return () => window.removeEventListener("scroll", tick);
  }, [selector]);
  return null;
}
