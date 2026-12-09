"use client";

import type { ReactNode, MouseEvent } from "react";

export default function Spot({ children, className = "", href }: { children: ReactNode; className?: string; href?: string }) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  const cls = `spot border-gradient relative overflow-hidden rounded-2xl bg-[var(--card)] ${className}`;
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" onMouseMove={onMove} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <div onMouseMove={onMove} className={cls}>
      {children}
    </div>
  );
}
