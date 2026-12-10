"use client";

// Wraps a project card. Clicking it opens a pop-up card with a screenshot,
// the short story, the stack and the live link. Used by every site's
// projects section, so each site keeps its own card design.
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { track } from "@vercel/analytics";
import type { Build } from "@/content/types";
import Icon from "@/components/Icon";

export default function BuildPopup({ build, className, children }: { build: Build; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const show = () => {
    setOpen(true);
    track("Project opened", { project: build.name });
  };

  return (
    <>
      <button type="button" onClick={show} className={`block w-full text-left ${className ?? ""}`} aria-haspopup="dialog">
        {children}
      </button>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-[200] flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm sm:items-center sm:p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={build.name}
                  initial={{ y: 40, opacity: 0, scale: 0.97 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: 30, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-3xl border shadow-2xl"
                  style={{ background: "var(--bg)", color: "var(--fg)", borderColor: "var(--line)" }}
                >
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close"
                    className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/55 text-lg text-white backdrop-blur transition hover:bg-black/75"
                  >
                    ×
                  </button>
                  <div className="relative aspect-[16/10] w-full overflow-hidden" style={{ background: "var(--card)" }}>
                    {build.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={build.image} alt={`Screenshot of ${build.name}`} className="h-full w-full object-cover object-top" />
                    ) : (
                      <div className="grid h-full w-full place-items-center" style={{ color: "var(--accent)" }}>
                        <div className="text-center">
                          <Icon name="lock" size={44} />
                          <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>Runs offline on my laptop, so there's no live link.</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
                      <span>{build.category}</span>
                      <span>·</span>
                      <span>{build.year}</span>
                    </div>
                    <h3 className="mt-3 text-3xl font-bold tracking-tight">{build.name}</h3>
                    <p className="mt-1 text-lg" style={{ color: "var(--accent)" }}>{build.tagline}</p>
                    <p className="mt-4 leading-relaxed" style={{ color: "var(--muted)" }}>{build.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {build.stack.map((s) => (
                        <span key={s} className="rounded-full border px-3 py-1 text-xs" style={{ borderColor: "var(--line)" }}>{s}</span>
                      ))}
                    </div>
                    {build.href && (
                      <a
                        href={build.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => track("Project link clicked", { project: build.name })}
                        className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white transition hover:opacity-90"
                        style={{ background: "var(--accent)" }}
                      >
                        Open {build.name} ↗
                      </a>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
