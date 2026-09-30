"use client";

/**
 * Motion runtime for UI state (menus, filters, tabs, hover springs).
 * Features (domMax = animations + gestures + layout) load async right after
 * hydration — `m.*` elements render their initial styles until then.
 * Use `m.div` etc. from "motion/react" inside the app — not `motion.div`
 * (that would pull every feature back into the shared bundle).
 */
import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Shared easing/spring tokens for Motion (mirror the CSS tokens) */
export const ease = {
  out: [0.23, 1, 0.32, 1] as const,
  expo: [0.19, 1, 0.22, 1] as const,
  apple: [0.28, 0.11, 0.32, 1] as const,
  sheet: [0.32, 0.72, 0, 1] as const,
  wipe: [0.77, 0, 0.175, 1] as const,
};
export const spring = {
  press: { type: "spring", visualDuration: 0.2, bounce: 0 },
  ui: { type: "spring", visualDuration: 0.35, bounce: 0.1 },
  card: { type: "spring", visualDuration: 0.5, bounce: 0.15 },
  magnetic: { type: "spring", stiffness: 300, damping: 20, mass: 0.5 },
} as const;
