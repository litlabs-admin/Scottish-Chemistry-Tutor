"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useReducedMotionSafe } from "@/lib/motion";

/**
 * Scroll-linked, word-by-word heading reveal.
 *
 * Every other reveal on this page fires once and is over. This one is scrubbed:
 * each word is drawn twice and stacked, a muted copy in normal flow plus an
 * absolutely-positioned full-ink copy wiped in left-to-right by a `clip-path`
 * inset that is driven straight from scroll position. Word `i` owns the
 * `[i/n, (i+1)/n]` slice of the section's scroll range, so the stagger falls out
 * of the mapping rather than being a timed delay, and the sentence fills at
 * exactly the rate the reader is moving.
 *
 * It renders no element of its own beyond a `span`, so the size ramp, weight
 * and semantics stay owned by whatever heading wraps it.
 */
export default function WordScrollReveal({
  text,
  mutedColor = "color-mix(in srgb, var(--color-ink) 30%, transparent)",
  activeColor = "var(--color-ink)",
  highlight,
  highlightColor = "var(--color-brand)",
  startOffset = 0.2,
  endOffset = 0.5,
}: {
  text: string;
  mutedColor?: string;
  activeColor?: string;
  /** A trailing/leading run of words within `text` (matched ignoring punctuation
   *  and case) that wipes in `highlightColor` instead of `activeColor` — the
   *  scroll-reveal equivalent of wrapping a phrase in `<Highlight>`. */
  highlight?: string;
  highlightColor?: string;
  /** Progress hits 0 when the block's top reaches (1 - startOffset) down the viewport. */
  startOffset?: number;
  /** Progress hits 1 when the block's bottom reaches endOffset down the viewport. */
  endOffset?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const revealed = useReducedMotionSafe();
  const words = text.split(" ");
  const highlightRange = findHighlightRange(words, highlight);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${1 - startOffset}`, `end ${endOffset}`],
  });

  return (
    // `whitespace-pre-wrap` is load-bearing, not cosmetic. Each word is an
    // inline-block, and two adjacent inline-blocks give the browser no line-break
    // opportunity; the separating space lives inside each word's own box and
    // would be collapsed away under `normal`, forcing the heading onto one line.
    <span ref={ref} className="inline-block w-full whitespace-pre-wrap">
      {words.map((word, i) => (
        <Word
          key={`${i}-${word}`}
          word={i === words.length - 1 ? word : `${word} `}
          scrollYProgress={scrollYProgress}
          start={i / words.length}
          end={(i + 1) / words.length}
          mutedColor={mutedColor}
          activeColor={
            highlightRange && i >= highlightRange[0] && i < highlightRange[1]
              ? highlightColor
              : activeColor
          }
          revealed={revealed}
        />
      ))}
    </span>
  );
}

/** Finds the contiguous slice of `words` that spells out `highlight`, comparing
 *  words with trailing punctuation stripped so a heading's closing "." doesn't
 *  break the match. Returns `[start, end)` word indices, or null if not found. */
function findHighlightRange(words: string[], highlight?: string): [number, number] | null {
  if (!highlight) return null;
  const clean = (w: string) => w.replace(/[.,!?;:]+$/, "").toLowerCase();
  const target = highlight.trim().split(" ").map(clean);
  if (target.length === 0) return null;

  for (let i = 0; i <= words.length - target.length; i++) {
    let matches = true;
    for (let j = 0; j < target.length; j++) {
      if (clean(words[i + j]) !== target[j]) {
        matches = false;
        break;
      }
    }
    if (matches) return [i, i + target.length];
  }
  return null;
}

function Word({
  word,
  scrollYProgress,
  start,
  end,
  mutedColor,
  activeColor,
  revealed,
}: {
  word: string;
  scrollYProgress: MotionValue<number>;
  start: number;
  end: number;
  mutedColor: string;
  activeColor: string;
  revealed: boolean;
}) {
  const progress = useTransform(scrollYProgress, [start, end], [0, 1]);
  const clipPath = useTransform(progress, (v) => `inset(0 ${100 - v * 100}% 0 0)`);

  return (
    <span className="relative inline-block" style={{ color: mutedColor }}>
      {word}
      {/* The overlay is decorative duplication: hidden from assistive tech so the
          sentence is announced once. Under reduced motion the clip is dropped
          rather than the element, which keeps server and client markup identical. */}
      <motion.span
        aria-hidden="true"
        className="absolute top-0 left-0"
        style={{ color: activeColor, clipPath: revealed ? "none" : clipPath }}
      >
        {word}
      </motion.span>
    </span>
  );
}
