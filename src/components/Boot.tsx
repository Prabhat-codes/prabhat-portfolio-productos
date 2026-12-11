"use client";

// Opening boot sequence: once per browser session, about 1.5 s, skippable with any click or key.
// layout.tsx adds html.boot before paint when this session hasn't booted yet, so there is no flash.
import { useEffect, useState } from "react";

const LINES = [
  "[ ok ] mounting /engineering  (Wells Fargo, 2 yrs)",
  "[ ok ] loading /mba            (XLRI, 2025–27)",
  "[ ok ] linking user research → roadmap",
  "[ ok ] starting product-sense daemon",
];


export default function Boot() {
  const [n, setN] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const h = document.documentElement;
    if (!h.classList.contains("boot")) return;
    sessionStorage.setItem("booted", "1");
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setLeaving(true);
      setTimeout(() => h.classList.remove("boot"), 520);
    };
    const timers = LINES.map((_, i) => setTimeout(() => setN(i + 1), 180 + i * 230));
    timers.push(setTimeout(finish, 180 + LINES.length * 230 + 380));
    const skip = () => finish();
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => { timers.forEach(clearTimeout); window.removeEventListener("pointerdown", skip); window.removeEventListener("keydown", skip); };
  }, []);

  return (
    <div aria-hidden className={`boot-screen fixed inset-0 z-[500] flex-col items-center justify-center bg-[#07080a] px-6 transition-[transform,opacity] duration-500 ease-[cubic-bezier(.7,0,.3,1)] ${leaving ? "-translate-y-full opacity-0" : ""}`}>
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[#8b7bff] to-[#4c3df0] font-bold text-white">P</span>
          <span className="text-lg font-medium text-[#f4f5f7]">Prabhat<span className="text-[#8b909a]"> OS</span></span>
          <span className="ml-auto font-mono text-xs text-[#8b909a]">v27.0</span>
        </div>
        <div className="h-[108px] font-mono text-[12px] leading-[27px]">
          {LINES.slice(0, n).map((l) => (
            <p key={l} className="boot-line text-[#aeb3bc]"><span className="text-[#c8f53c]">{l.slice(0, 6)}</span>{l.slice(6)}</p>
          ))}
        </div>
        <div className="mt-5 h-[3px] overflow-hidden rounded-full bg-[#1c1f25]">
          <div className="h-full rounded-full bg-gradient-to-r from-[#8b7bff] to-[#c8f53c] transition-[width] duration-300" style={{ width: `${(n / LINES.length) * 100}%` }} />
        </div>
        <p className="mt-4 text-center text-[11px] text-[#5d626c]">click anywhere to skip</p>
      </div>
    </div>
  );
}
