"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useTransform,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import LessonPanel from "@/components/sections/LessonPanels";
import { panelSwap, reveal, revealImage, useReducedMotionSafe } from "@/lib/motion";
import { howLessonsWork } from "@/lib/content";

/**
 * Was five numbered steps down a hairline timeline, beside one static artefact.
 * The list was fine to read once and gave nothing back on a second pass, and the
 * artefact illustrated step 2 while the reader was on step 5.
 *
 * Now it is a three-item accordion that advances itself, paired with an
 * illustration that changes to match whichever item is open, so the picture is
 * always describing the sentence being read. The five steps lost nothing in the
 * collapse to three; see the note on `howLessonsWork` in lib/content.ts.
 */
const DWELL_MS = 8000;

export default function HowLessonsWork() {
  const items = howLessonsWork.items;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const reduced = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(sectionRef, { amount: 0.3 });

  /**
   * The panels animate their contents in on mount. Mounting them with the page
   * would spend that choreography above the fold, on nobody, and leave a reader
   * who scrolls down here a minute later looking at a still image. So the first
   * panel waits for the section to arrive — and, unlike `inView`, never goes
   * back, so scrolling away and returning doesn't replay it.
   */
  const entered = useInView(sectionRef, { amount: 0.3, once: true });

  /**
   * One source of truth for both the dwell timer and the progress underline.
   * Driving the bar off its own tween, and the advance off a separate interval,
   * is the obvious approach and the wrong one: the two desynchronise the moment
   * either pauses. A motion value advanced by frame delta keeps them identical
   * and, because reading it never re-renders, costs one state update per 8s
   * rather than one per frame.
   */
  const progress = useMotionValue(0);
  const width = useTransform(progress, (p) => `${p * 100}%`);

  useAnimationFrame((_, delta) => {
    if (reduced || paused || !inView) return;

    const next = progress.get() + delta / DWELL_MS;
    if (next >= 1) {
      progress.set(0);
      setActive((current) => (current + 1) % items.length);
    } else {
      progress.set(next);
    }
  });

  const select = useCallback(
    (index: number) => {
      progress.set(0);
      setActive(index);
    },
    [progress],
  );

  /** Roving arrow keys: three items are faster to skim than to tab through. */
  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const moves: Record<string, number> = {
      ArrowDown: (index + 1) % items.length,
      ArrowUp: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    };

    const next = moves[event.key];
    if (next === undefined) return;

    event.preventDefault();
    select(next);
    buttonsRef.current[next]?.focus();
  };

  const activeItem = items[active];

  return (
    <section
      ref={sectionRef}
      id="how-lessons-work"
      className="scroll-mt-24 py-16 tab:py-20 desk:py-[120px]"
    >
      <Container>
        <div className="grid gap-12 desk:grid-cols-2 desk:items-center desk:gap-[90px]">
          <div className="flex flex-col gap-10">
            <motion.div {...reveal()} className="flex flex-col gap-5">
              <Eyebrow>Inside a lesson</Eyebrow>
              <SectionHeading>
                What actually happens in <Highlight>an hour</Highlight>.
              </SectionHeading>
              <p className="font-body text-[17px] leading-[1.55] font-medium text-[var(--color-ink-muted)] tab:text-[18px]">
                {howLessonsWork.intro}
              </p>
              <Link
                href={howLessonsWork.cta.href}
                className="group inline-flex w-fit items-center gap-2 font-heading text-[16px] font-bold text-[var(--color-brand)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:text-[var(--color-brand-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)]"
              >
                {howLessonsWork.cta.label}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:translate-x-1"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              </Link>
            </motion.div>

            <motion.div
              {...reveal(0.1)}
              className="flex flex-col border-t border-[var(--color-border)]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
            >
              {items.map((item, i) => {
                const isActive = i === active;
                return (
                  <div key={item.id} className="relative border-b border-[var(--color-border)]">
                    <h3>
                      <button
                        type="button"
                        ref={(node) => {
                          buttonsRef.current[i] = node;
                        }}
                        id={`lesson-step-${item.id}`}
                        aria-expanded={isActive}
                        aria-controls={`lesson-step-body-${item.id}`}
                        onClick={() => select(i)}
                        onKeyDown={(event) => onKeyDown(event, i)}
                        className={`w-full pt-5 text-left font-heading text-[19px] font-bold leading-[1.25] transition-[color,padding-bottom] duration-[var(--dur-base)] ease-[var(--ease-out)] tab:text-[21px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)] ${
                          isActive
                            ? "pb-2 text-[var(--color-ink)]"
                            : "pb-5 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                        }`}
                      >
                        {item.title}
                      </button>
                    </h3>

                    {/*
                      Grid rows 0fr → 1fr animates open and closed without ever
                      measuring the content, so it survives a font swap or a
                      re-wrap that a fixed max-height would not.
                    */}
                    <div
                      id={`lesson-step-body-${item.id}`}
                      role="region"
                      aria-labelledby={`lesson-step-${item.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-[var(--dur-base)] ease-[var(--ease-out)] ${
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 font-body text-[16px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
                          {item.body}
                        </p>
                      </div>
                    </div>

                    {/* Overlays the hairline border rather than sitting under it. */}
                    {isActive && !reduced && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-px block h-px overflow-hidden"
                      >
                        <motion.span
                          style={{ width }}
                          className="block h-full bg-[var(--color-brand)]"
                        />
                      </span>
                    )}
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/*
            Decorative: every claim the panels make is already carried in words by
            the accordion beside them, so announcing the mock UI as well would
            only read the section out twice.
          */}
          <motion.div
            {...revealImage(0.15)}
            aria-hidden="true"
            className="relative h-[540px] overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-brand-light)] px-6 pt-8 tab:px-8 tab:pt-10"
          >
            {/*
              A portrait gradient in a landscape box, so it is cropped from the
              sides; the offset centre keeps the pale diagonal band running
              through the middle of the panel rather than stranded in a corner.
              The brand-light fill on the frame is what shows before it loads.
            */}
            <Image
              src="/images/panel-gradient.jpg"
              alt=""
              fill
              sizes="(max-width: 1199px) 100vw, 50vw"
              className="pointer-events-none object-cover object-[50%_35%]"
            />
            {/*
              That pale band is exactly where the cards sit, and white on
              near-white is nothing. This wash is heaviest over the pale corner
              and almost absent over the saturated one, so the field is even
              enough to carry white without flattening the gradient.
            */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, rgba(38,88,168,0.20) 0%, rgba(38,88,168,0.05) 55%, rgba(38,88,168,0.10) 100%)",
              }}
            />
            <div className="relative h-full">
              <AnimatePresence mode="wait">
                {entered && (
                  <motion.div key={activeItem.id} {...(reduced ? {} : panelSwap)}>
                    <LessonPanel id={activeItem.id} reduced={reduced} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
