"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PenLine, TextSearch, TrendingDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading, { Eyebrow } from "@/components/ui/SectionHeading";
import WordScrollReveal from "@/components/ui/WordScrollReveal";
import { reveal, spring, useReducedMotionSafe } from "@/lib/motion";
import { problem } from "@/lib/content";

/**
 * The page's argument, in three beats: claim, taxonomy, resolution.
 *
 * The claim used to be two paragraphs of prose on a tinted band. The first of
 * those paragraphs was already a list — three distinct ways a pupil who
 * understands chemistry still loses marks — so it is now three cards that name
 * each failure and hold the answer back until you reach for it. Prose states;
 * cards let a reader who only skims still leave with the taxonomy.
 */
/**
 * Each glyph has to name the failure, not the subject. A question mark says
 * "question" and stops there; `TextSearch` is a lens over lines of prose, which
 * is the actual failure — reading the words and not extracting the ask.
 * `SpellCheck` was worse than generic, it was wrong: it means "check my
 * spelling", where the card is about phrasing an answer a marker will accept,
 * so `PenLine` writes instead. `TrendingDown` stays; a falling line is the one
 * shape that reads as "was fine, now isn't" without a face or a broken heart.
 */
const icons: Record<string, LucideIcon> = {
  question: TextSearch,
  wording: PenLine,
  confidence: TrendingDown,
};

export default function Problem() {
  return (
    // White, not the old brand-light band: the hairline card strip needs a white
    // ground. The hairline below does the job the tint was doing at the boundary
    // with Levels, which is also white.
    <section className="border-b border-[var(--color-border)] py-16 tab:py-20 desk:py-[120px]">
      <Container>
        <div className="flex flex-col items-center gap-10 tab:gap-14 desk:gap-[72px]">
          <div className="flex w-full max-w-[760px] flex-col items-center gap-5 text-center">
            <motion.div {...reveal()}>
              <Eyebrow>Why marks go missing</Eyebrow>
            </motion.div>

            {/* Deliberately not wrapped in `reveal()`. The wipe is this heading's
                entrance, and a y:30 transform on an ancestor would shift the
                rect `useScroll` measures against. */}
            <SectionHeading size="md" align="center">
              <WordScrollReveal text={problem.heading} />
            </SectionHeading>

            <motion.p
              {...reveal(0.1)}
              className="font-[family-name:var(--font-reading)] text-[17px] leading-[1.7] font-normal text-[var(--color-ink-muted)] tab:text-[18px]"
            >
              {problem.body}
            </motion.p>
          </div>

          <div className="grid w-full grid-cols-1 gap-4 tab:grid-cols-2 desk:grid-cols-3 desk:gap-6">
            {problem.gaps.map((gap, i) => (
              <GapCard
                key={gap.kicker}
                icon={icons[gap.icon]}
                kicker={gap.kicker}
                title={gap.title}
                answer={gap.answer}
                delay={i * 0.1}
                // At `tab` the third card spans both columns rather than leaving
                // a hole. Cards auto-height there, so a double-width card is
                // simply shorter, not lopsided.
                className={i === 2 ? "tab:col-span-2 desk:col-span-1" : ""}
              />
            ))}
          </div>

          <motion.p
            {...reveal(0.25)}
            className="text-center font-heading text-[21px] font-bold leading-[1.3] text-[var(--color-brand)] tab:text-[24px]"
          >
            {problem.kicker}
          </motion.p>
        </div>
      </Container>
    </section>
  );
}

const ANSWER_CLS =
  "font-[family-name:var(--font-reading)] text-[15px] leading-[1.6] font-normal text-[var(--color-ink-muted)] tab:text-[16px]";

/**
 * At rest the card shows the icon and the failure, with the icon pinned to the
 * top of a fixed box and the text sitting at the bottom. On hover the answer
 * *mounts*, so the text group grows and pushes the kicker and title upward — the
 * card doesn't reveal a hidden layer, it makes room for a new one.
 *
 * Only the text group animates its size; its children use `layout="position"`
 * so they opt out of the inverse-scale correction that would otherwise smear the
 * type mid-flight. Below `desk` there is no hover to speak of, so the answer is
 * simply always visible and the card auto-heights.
 */
function GapCard({
  icon: Icon,
  kicker,
  title,
  answer,
  delay,
  className = "",
}: {
  icon: LucideIcon;
  kicker: string;
  title: string;
  answer: string;
  delay: number;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotionSafe();

  return (
    <motion.article
      {...reveal(delay)}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      transition={spring}
      // `relative` is required rather than decorative: popLayout positions the
      // exiting paragraph against its offsetParent, and `overflow-hidden` clips
      // it while the title springs back over it.
      // The fixed desktop height is what stops a hovered card shoving its
      // neighbours around, so it has to clear the tallest card with its answer
      // mounted. Card three is the worst case (its title runs longest). The
      // number to check is the gap `justify-between` leaves between the icon and
      // the text group on that card while hovered: at 340px it was 0 and the
      // copy clipped, at 372px it is 19px. Keep it comfortably positive — the
      // slack also absorbs reflow while the webfont swaps in. Lengthen a title
      // or an answer and re-measure rather than assuming it still fits.
      // The whole card flips to brand on hover, so every colour inside it has to
      // move together — tile, icon, kicker, title, answer. They all share
      // `--dur-base`/`--ease-out` so the flip reads as one surface changing
      // rather than five elements recolouring at their own pace.
      //
      // `hover:` here, not `group-hover:`, even though this element carries the
      // `group`. `group-hover` compiles to a descendant selector — roughly
      // `:where(.group):hover *` — and an element is not a descendant of
      // itself, so `group-hover` on the group never matches. The children below
      // are descendants and do use it.
      className={`group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-white p-6 transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)] tab:p-7 desk:h-[372px] desk:justify-center desk:p-8 desk:hover:border-[var(--color-brand)] desk:hover:bg-[var(--color-brand)] ${className}`}
    >
      {/* `h-px flex-1` forces this column to fill the fixed card height so
          `justify-between` has something to push apart. Without it the column
          shrink-wraps and nothing moves. */}
      <div className="relative flex w-full flex-none flex-col items-start gap-7 desk:h-px desk:flex-1 desk:justify-between desk:gap-0">
        {/* The card's colour flip is the affordance for the hidden answer — the
            only hint that the card is worth hovering. Pure CSS, and it doesn't
            fire on touch, which is right: below `desk` the answer is already
            there. Against the brand card the tile can't stay brand-light or it
            would read as a hole, so it drops to a translucent white that lets
            the card colour through and keeps the tile's silhouette. */}
        <span className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[var(--radius-card-sm)] bg-[var(--color-brand-light)] transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)] desk:h-[68px] desk:w-[68px] desk:group-hover:bg-white/15">
          <Icon
            className="h-7 w-7 text-[var(--color-brand)] transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)] desk:h-8 desk:w-8 desk:group-hover:text-white"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </span>

        <motion.div
          layout={!reduce}
          transition={spring}
          className="flex w-full flex-none flex-col items-start gap-2.5"
        >
          <motion.p
            layout={reduce ? false : "position"}
            transition={spring}
            className="font-body text-[12px] font-bold tracking-[0.1em] text-[var(--color-ink-muted)] uppercase transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)] desk:group-hover:text-white/70"
          >
            {kicker}
          </motion.p>

          <motion.h3
            layout={reduce ? false : "position"}
            transition={spring}
            className="font-heading text-[19px] font-bold leading-[1.25] text-balance text-[var(--color-ink)] transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)] tab:text-[21px] desk:group-hover:text-white"
          >
            {title}
          </motion.h3>

          {/* Stays in the accessibility tree at every width. Visible below `desk`;
              at `desk` it collapses to sr-only — absolutely positioned, so it
              leaves the flow without leaving the tree — and the animated copy
              below carries the pixels. */}
          {/* The hover colour has to be on this copy too, not just the animated
              one below. Under reduced motion this paragraph is the one that
              stays mounted at `desk`, and without the override it would sit
              muted grey on a brand-blue card. */}
          <p
            className={
              reduce
                ? `${ANSWER_CLS} transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)] desk:group-hover:text-white/85`
                : `${ANSWER_CLS} desk:sr-only`
            }
          >
            {answer}
          </p>

          {!reduce && (
            // popLayout takes the exiting paragraph out of flow immediately, so
            // hover-out springs the title back at once instead of waiting on the
            // fade to finish.
            <AnimatePresence mode="popLayout">
              {hovered && (
                <motion.p
                  key="answer"
                  aria-hidden="true"
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={spring}
                  // Only ever painted at `desk`, and only while hovered, so it
                  // can go straight to white without a transition — it fades in
                  // over the card that is already turning brand.
                  className={`hidden will-change-[opacity,transform] desk:block desk:text-white/85 ${ANSWER_CLS}`}
                >
                  {answer}
                </motion.p>
              )}
            </AnimatePresence>
          )}
        </motion.div>
      </div>
    </motion.article>
  );
}
