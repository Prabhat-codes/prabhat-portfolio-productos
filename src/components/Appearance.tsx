"use client";

// V2's theme switch: an OS-style "Appearance" segmented control (moon | sun).
import { Moon, Sun } from "@phosphor-icons/react/dist/ssr";
import { motion } from "motion/react";
import { useTheme } from "./ThemeSwitch";

export default function Appearance() {
  const { light, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={(e) => toggle(e)}
      aria-label={light ? "Switch to dark appearance" : "Switch to light appearance"}
      title="Appearance"
      className="relative flex h-8 items-center gap-0.5 rounded-lg border border-white/10 bg-white/[0.03] p-0.5"
    >
      <motion.span
        className="absolute top-0.5 h-[26px] w-[30px] rounded-md bg-white/10"
        initial={false}
        animate={{ left: light ? 32 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
      />
      <span className={`relative grid h-[26px] w-[30px] place-items-center ${light ? "text-[var(--muted)]" : "text-white"}`}><Moon size={14} weight="fill" /></span>
      <span className={`relative grid h-[26px] w-[30px] place-items-center ${light ? "text-[#f59e0b]" : "text-[var(--muted)]"}`}><Sun size={15} weight="fill" /></span>
    </button>
  );
}
