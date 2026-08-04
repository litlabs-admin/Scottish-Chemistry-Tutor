"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import type { Variants } from "motion/react";
import { Check, FileText, FolderCheck } from "lucide-react";
import { easeOut } from "@/lib/motion";

/**
 * The three illustrations that sit beside the lesson accordion, one per item.
 *
 * All three are DOM, not images: the site owns no illustration set, and a mocked
 * artefact built from the same tokens as the rest of the page stays sharp at any
 * width and cannot drift out of sync with the brand the way an exported PNG
 * would. The lesson-notes panel in particular is a stand-in for the real thing
 * the brief calls the highest-value image on the site — an anonymised export of
 * the notes Lisa builds live in session. **Swap it for a genuine export before
 * launch.** The other two describe things that have no artefact to export.
 *
 * Each panel is one idea shown as an object a pupil would recognise: the
 * messages they sent before the lesson, the page of notes being written during
 * it, the folder those pages pile up in afterwards. They are built to a shared
 * beat so the swap between them reads as one thing changing rather than three
 * unrelated graphics — a status bar lands, the artefact under it lands, then its
 * contents fill in on a ladder. About 1.8s in total, comfortably inside the
 * accordion's 8s dwell, so each panel plays once and then sits still.
 */
const T_HEADER = 0;
const T_CARD = 0.3;
const T_CONTENT = 0.6;

/**
 * The one place on the site that uses elevation. Card.tsx's rule — depth comes
 * from a flat fill plus a 1px border, never a shadow — assumes a flat surface
 * behind the card. These sit on a photographic gradient, where a #e5e5e6
 * hairline is invisible and a shadow is the only thing separating a white card
 * from a pale backdrop.
 */
const cardShadow =
  "shadow-[0_12px_32px_-14px_rgba(3,1,13,0.22),0_2px_8px_-4px_rgba(3,1,13,0.10)]";

const cardClass = `rounded-[var(--radius-card)] bg-white p-5 tab:p-6 ${cardShadow}`;

const headerLabel = "font-heading text-[13px] font-bold text-[var(--color-ink)]";
const headerMeta = "font-body text-[12px] font-semibold text-[var(--color-ink-muted)]";
const blockLabel = "font-body text-[10px] font-bold tracking-[0.08em] uppercase";

/* ── motion helpers ────────────────────────────────────────────────────── */

/** Fade-and-rise for the structural elements of each panel. */
function rise(reduced: boolean, delay: number, y = 12) {
  if (reduced) return {};
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: easeOut },
  };
}

/** Parent of a ladder of contents inside a card. */
function stack(reduced: boolean, delay = T_CONTENT, step = 0.1) {
  if (reduced) return {};
  return {
    initial: "hidden" as const,
    animate: "show" as const,
    variants: {
      hidden: {},
      show: { transition: { delayChildren: delay, staggerChildren: step } },
    } satisfies Variants,
  };
}

const settle: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOut } },
};

/** Ladder children opt out of variants entirely when motion is unwanted. */
function item(reduced: boolean, variants: Variants = settle) {
  return reduced ? {} : { variants };
}

/* ── shared shells ─────────────────────────────────────────────────────── */

/**
 * The white status bar every panel opens with. Pill-shaped rather than a card so
 * it reads as a label on the artefact below it, not a second artefact.
 */
function PanelHeader({ reduced, children }: { reduced: boolean; children: ReactNode }) {
  return (
    <motion.div
      {...rise(reduced, T_HEADER, 8)}
      className={`flex items-center justify-between gap-3 rounded-[var(--radius-pill)] bg-white px-4 py-2.5 ${cardShadow}`}
    >
      {children}
    </motion.div>
  );
}

/* ── 1. "We start with what's on your mind" ────────────────────────────── */

/**
 * The pupil's own words arriving before the lesson, and the plan those words
 * turn into. Two voices, warm against cool: the pupil speaks in cream, the reply
 * is a white card. Showing the handover is the point — the copy claims the pupil
 * sets the agenda, and a list of topics would only assert it.
 */
const PUPIL_MESSAGES = [
  { text: "Le Chatelier didn’t land in class at all", width: "max-w-[86%]" },
  { text: "and prelim Q4(b) — I got 1 out of 3", width: "max-w-[74%]" },
  { text: "can we start there?", width: "max-w-[52%]" },
];

const PLAN_ROWS = [
  "Le Chatelier, from zero",
  "Kc — one worked example",
  "Prelim Q4(b), properly",
];

function AgendaPanel({ reduced }: { reduced: boolean }) {
  return (
    <>
      <PanelHeader reduced={reduced}>
        <span className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-brand)]"
          />
          <span className={headerLabel}>Before the lesson</span>
        </span>
        <span className={`${headerMeta} shrink-0`}>Tue, 19:42</span>
      </PanelHeader>

      <div className="mt-4 flex flex-col gap-2.5">
        {PUPIL_MESSAGES.map((message, i) => (
          <motion.p
            key={message.text}
            {...rise(reduced, 0.15 + i * 0.3, 8)}
            className={`${message.width} rounded-[18px] rounded-tl-[6px] bg-[var(--color-accent-cream)] px-4 py-3 font-[family-name:var(--font-reading)] text-[14px] leading-[1.5] text-[var(--color-ink)]`}
          >
            &ldquo;{message.text}&rdquo;
          </motion.p>
        ))}
      </div>

      <motion.div {...rise(reduced, 1.15)} className={`mt-4 ${cardClass}`}>
        <motion.div {...stack(reduced, 1.45, 0.09)}>
          <motion.p
            {...item(reduced)}
            className={`${blockLabel} text-[var(--color-brand)]`}
          >
            Today&rsquo;s plan
          </motion.p>

          <div className="mt-3.5 flex flex-col gap-3">
            {PLAN_ROWS.map((row, i) => (
              <motion.div key={row} {...item(reduced)} className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-light)] font-heading text-[13px] font-bold text-[var(--color-brand)]">
                  {i + 1}
                </span>
                <span className="font-heading text-[14px] font-semibold text-[var(--color-ink)]">
                  {row}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            {...item(reduced)}
            className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3.5"
          >
            <span className={headerMeta}>Set by the pupil</span>
            <span className={headerMeta}>60 min</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
}

/* ── 2. "We build the understanding, then apply it" ────────────────────── */

function BuildPanel({ reduced }: { reduced: boolean }) {
  return (
    <>
      <PanelHeader reduced={reduced}>
        <span className="flex items-center gap-2.5">
          <FileText
            className="h-4 w-4 shrink-0 text-[var(--color-brand)]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className={headerLabel}>Building notes, live</span>
        </span>
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[var(--color-brand)]"
        />
      </PanelHeader>

      <motion.div {...rise(reduced, T_CARD)} className={`mt-4 ${cardClass}`}>
        <motion.div {...stack(reduced)}>
          <motion.div
            {...item(reduced)}
            className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] pb-3.5"
          >
            <p className="font-heading text-[13px] font-bold text-[var(--color-brand)]">
              Higher Chemistry &middot; Unit 2
            </p>
            <span className={headerMeta}>Session notes</span>
          </motion.div>

          <motion.h3
            {...item(reduced)}
            className="mt-4 font-heading text-[17px] font-bold text-[var(--color-ink)]"
          >
            Equilibrium &amp; K<sub className="text-[0.7em]">c</sub> calculations
          </motion.h3>

          {/* The phrase that earns the mark, marked the way a teacher marks it. */}
          <motion.p
            {...item(reduced)}
            className="mt-2.5 font-[family-name:var(--font-reading)] text-[13px] leading-[1.7] text-[var(--color-ink-muted)]"
          >
            Heating shifts equilibrium in the{" "}
            <span className="rounded-[3px] bg-[var(--color-accent-cream)] px-1 py-0.5 font-semibold text-[var(--color-ink)]">
              endothermic
            </span>{" "}
            direction.
          </motion.p>

          <motion.div
            {...item(reduced)}
            className="mt-3.5 rounded-[var(--radius-card-sm)] bg-[var(--color-brand-light)] p-4"
          >
            <p className={`${blockLabel} text-[var(--color-brand)]`}>Worked example</p>
            <p className="mt-2.5 font-mono text-[13px] leading-[1.7] text-[var(--color-ink)]">
              N<sub>2</sub>(g) + 3H<sub>2</sub>(g) &#8652; 2NH<sub>3</sub>(g)
              <br />K<sub>c</sub> = [NH<sub>3</sub>]&sup2; / [N<sub>2</sub>][H<sub>2</sub>]&sup3;
              {/* The one looping animation in the section, and what sells "live". */}
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[13px] w-[2px] translate-y-[2px] animate-pulse bg-[var(--color-brand)] align-middle"
              />
            </p>
          </motion.div>

          <motion.div
            {...item(reduced)}
            className="mt-4 flex items-center gap-2.5 border-t border-[var(--color-border)] pt-3.5"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-light)]">
              <Check
                className="h-3.5 w-3.5 text-[var(--color-brand)]"
                strokeWidth={3}
                aria-hidden="true"
              />
            </span>
            <p className={headerMeta}>SQA 2019 &middot; Q4(b) &middot; 3 marks</p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Overlaps the card's corner rather than stacking under it, so it reads
          as something stuck on afterwards. */}
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 14, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={reduced ? { duration: 0 } : { duration: 0.5, delay: 1.3, ease: easeOut }}
        className={`relative z-10 -mt-5 ml-auto mr-1 w-[84%] rounded-[var(--radius-card-sm)] bg-[var(--color-accent-cream)] p-4 ${cardShadow}`}
      >
        <p className={`${blockLabel} text-[var(--color-ink-muted)]`}>Marker&rsquo;s note</p>
        <p className="mt-2 font-[family-name:var(--font-reading)] text-[12px] leading-[1.6] text-[var(--color-ink)]">
          State the <em>direction</em> of the shift and <em>why</em>. &ldquo;Moves right&rdquo;
          scores nothing.
        </p>
      </motion.div>
    </>
  );
}

/* ── 3. "Everything is saved, and it compounds" ────────────────────────── */

const SAVED_NOTES = [
  { name: "Wk 12 — Equilibrium & Kc.pdf", meta: "Saved today", latest: true },
  { name: "Wk 11 — Redox titrations.pdf", meta: "5 Sep", latest: false },
  { name: "Wk 10 — Bonding & properties.pdf", meta: "28 Aug", latest: false },
  { name: "Wk 09 — Mole calculations.pdf", meta: "21 Aug", latest: false },
];

function KeepPanel({ reduced }: { reduced: boolean }) {
  return (
    <>
      <PanelHeader reduced={reduced}>
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-mint)]">
            <FolderCheck
              className="h-3.5 w-3.5 text-[var(--color-ink)]"
              strokeWidth={2}
              aria-hidden="true"
            />
          </span>
          <span className={`${headerLabel} truncate`}>
            Higher Chemistry &mdash; pupil&rsquo;s folder
          </span>
        </span>
        <span className={`${headerMeta} shrink-0`}>24 files</span>
      </PanelHeader>

      <motion.div {...rise(reduced, T_CARD)} className="relative mt-9">
        {/* Two sheets peeking out behind, so the card reads as the top of a pile
            rather than the only page there is. */}
        <span
          aria-hidden="true"
          className="absolute inset-x-9 -top-6 h-16 rounded-[var(--radius-card)] bg-white/40"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-4.5 -top-3 h-16 rounded-[var(--radius-card)] bg-white/65"
        />

        <div className={`relative ${cardClass}`}>
          <motion.div {...stack(reduced)} className="flex flex-col gap-2">
            {SAVED_NOTES.map((note) => (
              <motion.div
                key={note.name}
                {...item(reduced)}
                className={`flex items-center gap-3 rounded-[var(--radius-card-sm)] px-2 py-1.5 ${
                  note.latest ? "bg-[var(--color-brand-light)]" : ""
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-card-sm)] bg-[var(--color-brand-light)]">
                  <FileText
                    className="h-4 w-4 text-[var(--color-brand)]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
                <span className="min-w-0 flex-1 truncate font-heading text-[14px] font-semibold text-[var(--color-ink)]">
                  {note.name}
                </span>
                {note.latest ? (
                  <span className="shrink-0 rounded-[var(--radius-pill)] bg-[var(--color-accent-mint)] px-2.5 py-1 font-body text-[11px] font-bold text-[var(--color-ink)]">
                    {note.meta}
                  </span>
                ) : (
                  <span className={`${headerMeta} shrink-0`}>{note.meta}</span>
                )}
              </motion.div>
            ))}

            <motion.div
              {...item(reduced)}
              className="mt-2 border-t border-[var(--color-border)] px-2 pt-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className={headerMeta}>Targeted practice, returned with feedback</p>
                <p className="shrink-0 font-heading text-[13px] font-bold text-[var(--color-brand)]">
                  18/25
                </p>
              </div>
              <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-[var(--color-brand-light)]">
                <motion.div
                  className="h-full rounded-full bg-[var(--color-brand)]"
                  initial={reduced ? undefined : { width: "0%" }}
                  animate={{ width: "72%" }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { duration: 0.85, delay: T_CONTENT + 0.5, ease: easeOut }
                  }
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}

/* ── dispatch ──────────────────────────────────────────────────────────── */

const PANELS = {
  agenda: AgendaPanel,
  build: BuildPanel,
  keep: KeepPanel,
} as const;

export type LessonPanelId = keyof typeof PANELS;

export default function LessonPanel({ id, reduced }: { id: LessonPanelId; reduced: boolean }) {
  const Panel = PANELS[id];
  // Capped so the artefact still reads as a designed object at tablet widths,
  // where the section is a single column and the panel would otherwise stretch
  // to the full container.
  return (
    <div className="mx-auto w-full max-w-[440px]">
      <Panel reduced={reduced} />
    </div>
  );
}
