"use client";

// Reading analytics on top of Vercel Web Analytics page views.
// Sends custom events so the dashboard shows:
//   "Section reached"  – which sections people get to (drop-off funnel)
//   "Scroll depth"     – 25 / 50 / 75 / 100 % milestones
//   "Time on page"     – bucketed, sent when the visitor leaves
//   "Most read section" – the section they spent longest on
// Sections are named by their id, or their first heading if they have none.
import { track } from "@vercel/analytics";
import { useEffect } from "react";

function label(el: Element) {
  if (el.id) return el.id;
  const h = el.querySelector("h1, h2");
  const t = h?.textContent?.replace(/\s+/g, " ").trim();
  return t ? t.slice(0, 40) : null;
}

function bucket(s: number) {
  if (s < 10) return "<10s";
  if (s < 30) return "10-30s";
  if (s < 60) return "30-60s";
  if (s < 180) return "1-3m";
  if (s < 600) return "3-10m";
  return "10m+";
}

export default function Tracker() {
  useEffect(() => {
    if (location.pathname !== "/") return;
    const start = Date.now();
    const seen = new Set<string>();
    const dwell = new Map<string, number>();
    const visibleSince = new Map<string, number>();
    const depths = new Set<number>();
    let sent = false;

    const sections = Array.from(document.querySelectorAll("main section")).filter((s) => label(s));
    const io = new IntersectionObserver(
      (entries) => {
        const now = Date.now();
        for (const e of entries) {
          const name = label(e.target)!;
          if (e.isIntersecting) {
            visibleSince.set(name, now);
            if (!seen.has(name)) {
              seen.add(name);
              track("Section reached", { section: name, order: seen.size });
            }
          } else if (visibleSince.has(name)) {
            dwell.set(name, (dwell.get(name) ?? 0) + now - visibleSince.get(name)!);
            visibleSince.delete(name);
          }
        }
      },
      { threshold: 0.35 },
    );
    sections.forEach((s) => io.observe(s));

    const onScroll = () => {
      const doc = document.documentElement;
      const pct = ((window.scrollY + window.innerHeight) / doc.scrollHeight) * 100;
      for (const m of [25, 50, 75, 100]) {
        if (pct >= m - 2 && !depths.has(m)) {
          depths.add(m);
          track("Scroll depth", { percent: m });
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const flush = () => {
      if (sent) return;
      sent = true;
      const now = Date.now();
      visibleSince.forEach((t, name) => dwell.set(name, (dwell.get(name) ?? 0) + now - t));
      track("Time on page", { duration: bucket((now - start) / 1000), sections: seen.size });
      let top: [string, number] | null = null;
      dwell.forEach((ms, name) => { if (!top || ms > top[1]) top = [name, ms]; });
      if (top) track("Most read section", { section: top[0], duration: bucket(top[1] / 1000) });
    };
    const onHide = () => document.visibilityState === "hidden" && flush();
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", flush);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", flush);
    };
  }, []);
  return null;
}
