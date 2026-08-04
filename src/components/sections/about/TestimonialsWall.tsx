"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import TestimonialCard from "@/components/ui/TestimonialCard";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { aboutPage, allTestimonials, type Testimonial } from "@/lib/content";

const parents = allTestimonials.filter((t) => t.type === "parent");
const pupils = allTestimonials.filter((t) => t.type === "pupil");

/** Doc §2.2 asks for 6–8 visible before the expander. 5 + 3 = 8. */
const PARENTS_SHOWN = 5;
const PUPILS_SHOWN = 3;
const HIDDEN_COUNT =
  parents.length - PARENTS_SHOWN + (pupils.length - PUPILS_SHOWN);

/**
 * A wall, not a carousel. The volume of quotes is itself the argument, and
 * hiding them in a slider destroys that — doc §2.2 rules the carousel out here
 * explicitly.
 *
 * CSS multi-column rather than a grid: these quotes run from one line to eight,
 * and a grid stretches every card in a row to match its tallest sibling, leaving
 * large dead gaps. Multicol flows top-to-bottom then across, so visual order
 * differs from DOM order — fine for an unordered wall, and the DOM order that
 * assistive tech follows stays correct.
 */
function Wall({ items, hover = false }: { items: Testimonial[]; hover?: boolean }) {
  return (
    <div className="columns-1 gap-6 tab:columns-2">
      {items.map((t) => (
        <div key={t.attribution + t.quote.slice(0, 24)} className="mb-6 break-inside-avoid">
          <TestimonialCard
            quote={t.quote}
            attribution={t.attribution}
            type={t.type}
            pullLine={t.pullLine}
            hover={hover}
          />
        </div>
      ))}
    </div>
  );
}

export default function TestimonialsWall() {
  const [expanded, setExpanded] = useState(false);
  const headingRef = useRef<HTMLDivElement>(null);
  const { testimonials } = aboutPage;

  const shownParents = expanded ? parents : parents.slice(0, PARENTS_SHOWN);
  const shownPupils = expanded ? pupils : pupils.slice(0, PUPILS_SHOWN);

  function toggle() {
    // On collapse the page shortens under the reader, who would otherwise be
    // left somewhere below the section entirely.
    if (expanded) headingRef.current?.scrollIntoView({ block: "start" });
    setExpanded((v) => !v);
  }

  return (
    <section id="testimonials" className="scroll-mt-24 py-16 tab:py-20 desk:py-[110px]">
      <Container>
        <motion.div
          {...reveal()}
          ref={headingRef}
          className="mb-10 flex max-w-[620px] flex-col gap-4 tab:mb-14"
        >
          <Eyebrow>{testimonials.eyebrow}</Eyebrow>
          <SectionHeading size="md">
            In <Highlight>their own words</Highlight>.
          </SectionHeading>
          {/* "shared anonymously", never "shared with permission" — see the
              consent hold on `allTestimonials` in content.ts. */}
          <p className="font-body text-[17px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
            {testimonials.intro}
          </p>
        </motion.div>

        {/* The group wrapper animates, not the cards. Transforms on
            `break-inside-avoid` children fragment inside a multicol container in
            some engines, and fourteen staggered reveals would contradict the
            restrained-motion brief anyway. */}
        <motion.div {...reveal(0.1)} className="flex flex-col gap-10 tab:gap-14">
          <div>
            <h3 className="mb-6 font-heading text-[15px] font-bold tracking-[0.1em] text-[var(--color-ink-muted)] uppercase">
              {testimonials.parentsLabel}
            </h3>
            <Wall items={shownParents} />
          </div>

          <div>
            <h3 className="mb-6 font-heading text-[15px] font-bold tracking-[0.1em] text-[var(--color-ink-muted)] uppercase">
              {testimonials.pupilsLabel}
            </h3>
            <Wall items={shownPupils} />
          </div>
        </motion.div>

        {HIDDEN_COUNT > 0 && (
          <motion.div {...reveal(0.1)} className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={toggle}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-border)] px-6 pt-[15px] pb-[14px] font-heading text-[16px] font-bold text-[var(--color-ink)] transition-colors duration-[var(--dur-fast)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)]"
            >
              {expanded
                ? testimonials.collapseLabel
                : `${testimonials.expandLabel} (${HIDDEN_COUNT} more)`}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-[var(--dur-fast)] ${expanded ? "rotate-180" : ""}`}
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </button>
          </motion.div>
        )}
      </Container>
    </section>
  );
}
