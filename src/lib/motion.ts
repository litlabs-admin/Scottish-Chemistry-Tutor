"use client";

import { useSyncExternalStore } from "react";
import type { Transition, Variants } from "motion/react";

/**
 * Shared motion vocabulary.
 *
 * The reference design animates its entire page on a single spring
 * (stiffness 300 / damping 60 / mass 1) with exactly two recipes: a fade-up
 * for text and a scale-in for imagery, separated by a 0.1s stagger ladder.
 * That restraint is a large part of why it reads as designed rather than
 * assembled, so this file is the only place a transition is defined; sections
 * import from here instead of redeclaring the spring (it was previously
 * copy-pasted verbatim into eight component files).
 */
export const spring: Transition = {
  type: "spring",
  damping: 60,
  stiffness: 300,
  mass: 1,
};

/**
 * The CSS `--ease-out` token as a motion cubic-bezier array, for the handful of
 * places a duration reads better than the spring: cross-fades and anything
 * whose timing has to line up with a CSS transition on a sibling element.
 */
export const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Standard scroll-reveal viewport. Fires once, slightly before the element lands. */
export const viewport = { once: true, margin: "-80px" } as const;

/**
 * Swap one panel for another in the same box. Used by the lesson illustrations,
 * which change as the accordion beside them advances. Deliberately a duration
 * and not the spring: an AnimatePresence `mode="wait"` handoff needs a known
 * exit length so the incoming panel's own choreography starts on time.
 */
export const panelSwap = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: easeOut } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.3, ease: easeOut } },
};

/**
 * Text and card reveal. y:30 matches the reference design; the previous build
 * used y:20, which reads as a twitch rather than a movement.
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: spring },
};

/**
 * Imagery reveal. Photographs and photo-bearing tiles scale in rather than
 * sliding. The reference design never slides an image, and mixing the two
 * recipes is what gives the page motion variety instead of one global fade.
 */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: spring },
};

/** Parent wrapper driving the 0.1s ladder used across the hero. */
export const stagger = (staggerChildren = 0.1): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren } },
});

/** Delayed variant of `fadeUp`, for grid children that reveal in sequence. */
export const fadeUpDelayed = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { ...spring, delay } },
});

/** Delayed variant of `scaleIn`. */
export const scaleInDelayed = (delay: number): Variants => ({
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { ...spring, delay } },
});

/**
 * Standard scroll-reveal props. Spread onto any element to get the shared
 * reveal without repeating four attributes each time.
 */
export const reveal = (delay = 0) => ({
  variants: fadeUpDelayed(delay),
  initial: "hidden" as const,
  whileInView: "show" as const,
  viewport,
});

/** Imagery equivalent of `reveal`. */
export const revealImage = (delay = 0) => ({
  variants: scaleInDelayed(delay),
  initial: "hidden" as const,
  whileInView: "show" as const,
  viewport,
});

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * SSR-safe reduced-motion flag.
 *
 * motion's own `useReducedMotion()` returns `null` on the server but the real
 * value on the client's very first render, because it fills its module-level
 * cache during render rather than in an effect. Anything that uses it to decide
 * what to *render* therefore hydrates differently to the server for exactly the
 * users who asked for less motion.
 *
 * `useSyncExternalStore` is the fix rather than a mounted flag: React reads the
 * server snapshot during both SSR and hydration, so the two passes always agree,
 * then re-renders with the real value immediately afterwards. It also picks up
 * changes to the OS setting mid-session, which a mount-once flag never would.
 *
 * Use motion's raw hook when the value only feeds motion props (`layout`,
 * `transition`); use this one whenever it changes markup, className or style.
 */
export function useReducedMotionSafe() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}
