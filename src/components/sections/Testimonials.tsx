"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Carousel from "@/components/ui/Carousel";
import TestimonialCard from "@/components/ui/TestimonialCard";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import {
  allTestimonials,
  featuredTestimonial,
  supportingTestimonials,
  testimonialsCta,
} from "@/lib/content";

/**
 * The featured quote leads the track, then the supporting five follow. Flatten
 * them into one list so the carousel has a single source of truth. The
 * previous 1-big-2-small grid could only ever show three of the six reviews the
 * client actually has.
 *
 * `pupilLine` is the only thing that still distinguishes the lead quote. It used
 * to also carry a blue card fill, which read as an arbitrary highlight rather
 * than a ranking — three cards side by side, one tinted for no reason a visitor
 * could infer. Every card is now the same white panel on the tinted band; the
 * pupil pull-quote does the emphasis on its own.
 */
const curated = [
  {
    quote: featuredTestimonial.quote,
    pupilLine: featuredTestimonial.pupilLine,
    attribution: featuredTestimonial.attribution,
    type: "parent" as const,
  },
  ...supportingTestimonials.map((t) => ({ ...t, pupilLine: undefined })),
];

/** Every quote in the client's brief, for the About page. */
const full = allTestimonials.map((t) => ({ ...t, pupilLine: t.pullLine }));

/**
 * Sized to sit inside one viewport at 1080p rather than the ~1100px the section
 * used to run: `md` heading instead of `lg` (48 vs 64 at desk), 80px section
 * padding instead of 120, and the watermark glyph moved out of the card's flow
 * into the top-right corner, which alone took ~50px off every card.
 *
 * `showAll` is what separates the two call sites. The homepage runs the curated
 * six and points at About with "Read more reviews →"; About honours that promise
 * by running every quote in the brief, and drops the link because it would
 * point at itself.
 */
export default function Testimonials({ showAll = false }: { showAll?: boolean }) {
  const items = showAll ? full : curated;

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-[var(--color-surface-alt)] py-14 tab:py-16 desk:py-20"
    >
      <Container>
        <motion.div
          {...reveal()}
          className="mb-8 flex flex-col items-center gap-3 text-center tab:mb-10"
        >
          <Eyebrow className="flex-col gap-1">
            <span className="flex items-center gap-1" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((n) => (
                // 12px, down from 14: without the pill's padding the stars now
                // sit directly against 13px uppercase type and were overhanging
                // its cap height top and bottom.
                <Star key={n} className="h-3 w-3 fill-current" strokeWidth={0} />
              ))}
            </span>
            Rated 5 out of 5 on First Tutors
          </Eyebrow>
          <SectionHeading align="center" size="md" className="max-w-[620px]">
            What pupils &amp; <Highlight>parents say</Highlight>.
          </SectionHeading>

          {/* Text-weight rather than a button, and inside the heading block
              rather than below the track: this section is deliberately tuned to
              sit inside one viewport at 1080p, and the carousel arrows already
              occupy the space underneath. */}
          {!showAll && (
            <Button href={testimonialsCta.href} variant="tertiary" size="sm">
              {testimonialsCta.label}
            </Button>
          )}
        </motion.div>

        <motion.div {...reveal(0.1)}>
          <Carousel ariaLabel="Testimonials" controlsAlign="center" controlsClassName="mt-8">
            {items.map((t, i) => (
              <li
                key={`${i}-${t.attribution}`}
                /* Three across at desk, derived from the track so the last
                   card never clips against the container edge. */
                className="w-[290px] shrink-0 snap-start tab:w-[360px] desk:w-[calc((100%-48px)/3)]"
              >
                <TestimonialCard
                  quote={t.quote}
                  attribution={t.attribution}
                  type={t.type}
                  pullLine={t.pupilLine}
                />
              </li>
            ))}
          </Carousel>
        </motion.div>
      </Container>
    </section>
  );
}
