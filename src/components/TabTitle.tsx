"use client";

// Changes the browser tab title to match the section on screen,
// and shows a short "come back" line when the visitor switches tabs.
// Titles are kept short so they still read in a crowded tab bar.
import { useEffect } from "react";

export default function TabTitle({ titles, away, awayIcon }: { titles: Record<string, string>; away: string; awayIcon?: string }) {
  useEffect(() => {
    if (location.pathname !== "/") return;
    let current = titles.top ?? document.title;
    document.title = current;
    const els = Object.keys(titles)
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => !!e);
    const onScroll = () => {
      let pick = "top";
      for (const el of els) if (el.getBoundingClientRect().top < window.innerHeight * 0.45) pick = el.id;
      const t = titles[pick] ?? titles.top;
      if (t && t !== current && !document.hidden) document.title = current = t;
    };
    // Optional: swap the favicon while the tab is in the background, restore it on return.
    const icons = [...document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]')];
    const original = icons.map((l) => l.href);
    const awayHref = awayIcon ? `data:image/svg+xml,${encodeURIComponent(awayIcon)}` : null;
    const onVis = () => {
      document.title = document.hidden ? away : current;
      if (awayHref) icons.forEach((l, i) => { l.href = document.hidden ? awayHref : original[i]; });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [titles, away, awayIcon]);
  return null;
}
