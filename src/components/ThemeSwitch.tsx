"use client";

// Light/dark switch. The new theme grows out of the click point as a circle
// that covers the whole page (View Transitions API), with a plain swap as fallback.
// The choice is saved; layout.tsx applies it before first paint.
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";

type VT = { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };

export function setTheme(light: boolean, x?: number, y?: number) {
  const apply = () => {
    document.documentElement.classList.toggle("light", light);
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
    window.dispatchEvent(new CustomEvent("themechange", { detail: light }));
  };
  const d = document as unknown as VT;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!d.startViewTransition || reduce) return apply();
  const cx = x ?? innerWidth / 2;
  const cy = y ?? innerHeight / 2;
  const r = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
  d.startViewTransition(apply).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${r}px at ${cx}px ${cy}px)`] },
      { duration: 650, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" },
    );
  }).catch(() => {});
}

export function useTheme() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
    const on = (e: Event) => setLight((e as CustomEvent<boolean>).detail);
    window.addEventListener("themechange", on);
    return () => window.removeEventListener("themechange", on);
  }, []);
  const toggle = (e?: { clientX: number; clientY: number }) => {
    setTheme(!light, e?.clientX, e?.clientY);
    track("Theme switched", { to: light ? "dark" : "light" });
  };
  return { light, toggle };
}

export const themeScript =
  "try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}";
