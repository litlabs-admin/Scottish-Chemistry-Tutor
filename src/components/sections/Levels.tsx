"use client";

import { motion } from "motion/react";
import { FlaskConical, GraduationCap, Award, Sparkles, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Carousel from "@/components/ui/Carousel";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { levels, levelsCta } from "@/lib/content";

const icons: Record<string, LucideIcon> = {
  flask: FlaskConical,
  cap: GraduationCap,
  award: Award,
  sparkles: Sparkles,
};

/** Accent name → token. Kept as a lookup so `content.ts` stays free of CSS. */
const accents: Record<string, string> = {
  sky: "var(--color-accent-sky)",
  mint: "var(--color-accent-mint)",
  peach: "var(--color-accent-peach)",
  cream: "var(--color-accent-cream)",
};

/**
 * The four levels, each on its own accent family.
 *
 * Previously a flat 2×2 grid of identical grey cards: the section that most
 * obviously read as a template. Giving each card its own background is the
 * cheapest way to make a set of options look considered, and the horizontal
 * track keeps the row reading as one line of thought rather than a block.
 */
export default function Levels() {
  return (
    <section id="tutoring" className="scroll-mt-24 py-16 tab:py-20 desk:py-[120px]">
      <Container>
        <motion.div
          {...reveal()}
          className="mb-10 flex flex-col gap-5 tab:mb-[60px] tab:max-w-[720px]"
        >
          <Eyebrow>What I teach</Eyebrow>
          <SectionHeading>
            Every level of Scottish <Highlight>Chemistry</Highlight>, under one roof.
          </SectionHeading>
          <p className="font-body text-[17px] leading-[1.55] font-medium text-[var(--color-ink-muted)] tab:text-[18px]">
            Support is tailored to the course and to the pupil, whether that means shoring up the
            basics or sharpening technique in the final weeks before an exam.
          </p>
        </motion.div>

        <motion.div {...reveal(0.1)}>
          <Carousel ariaLabel="Chemistry levels">
            {levels.map((level) => {
              const Icon = icons[level.icon];
              return (
                <li
                  key={level.name}
                  /* At desk the four cards must fit the track exactly, or the
                     last one clips against the container edge. Deriving the
                     width from the track (minus the three 24px gaps) keeps that
                     true at any container width instead of hardcoding a px
                     value that only works at 1440. */
                  className="w-[280px] shrink-0 snap-start tab:w-[320px] desk:w-[calc((100%-72px)/4)]"
                >
                  <div
                    className="flex h-full flex-col gap-5 rounded-[var(--radius-card)] p-6"
                    style={{ backgroundColor: accents[level.accent] }}
                  >
                    <span className="flex h-[54px] w-[54px] items-center justify-center rounded-[var(--radius-card-sm)] bg-white">
                      <Icon className="h-6 w-6 text-[var(--color-brand)]" strokeWidth={1.75} />
                    </span>

                    <div className="flex flex-1 flex-col gap-2.5">
                      <h3 className="font-heading text-[21px] font-bold leading-[1.2] text-[var(--color-ink)]">
                        {level.name}
                      </h3>
                      <p className="font-body text-[15px] leading-[1.55] font-medium text-[var(--color-ink)]/75">
                        {level.description}
                      </p>
                    </div>

                    <p className="border-t border-[var(--color-ink)]/10 pt-4 font-body text-[13px] font-semibold text-[var(--color-ink)]/60">
                      {level.meta}
                    </p>
                  </div>
                </li>
              );
            })}
          </Carousel>
        </motion.div>

        <motion.div {...reveal(0.15)} className="mt-10 flex justify-center tab:mt-12">
          <Button href={levelsCta.href} variant="secondary">
            {levelsCta.label}
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
