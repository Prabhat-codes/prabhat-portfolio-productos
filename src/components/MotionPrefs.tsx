"use client";

// Site-wide: when the visitor asks for reduced motion, motion animations drop transforms and keep fades.
import { MotionConfig } from "motion/react";

export default function MotionPrefs({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
