"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Accordion from "@/components/ui/Accordion";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { pricingPage, business } from "@/lib/content";

/**
 * `TutoringFaqs`' layout: sticky heading on the left, accordion on the right,
 * every item closed. Only cost questions live here. Lesson and getting-started
 * questions stay on Chemistry Tutoring rather than being reprinted.
 */
export default function PricingFaqs() {
  return (
    <section id="faqs" className="scroll-mt-24 py-16 tab:py-20 desk:py-[120px]">
      <Container>
        <div className="flex flex-col gap-10 desk:flex-row desk:items-start desk:gap-[90px]">
          <motion.div {...reveal()} className="flex flex-col gap-5 desk:sticky desk:top-28 desk:w-[38%]">
            <Eyebrow>Questions</Eyebrow>
            <SectionHeading size="md">
              Questions about <Highlight>cost</Highlight>.
            </SectionHeading>
            <p className="font-body text-[16px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
              Anything not covered here, just ask. I&rsquo;d rather answer it before you book
              than after.
            </p>
          </motion.div>

          <motion.div {...reveal(0.1)} className="flex flex-col gap-10 desk:flex-1">
            <Accordion items={pricingPage.faqs} defaultOpenIndex={null} />

            <p className="font-body text-[15px] font-medium text-[var(--color-ink-muted)]">
              Still unsure?{" "}
              <a
                href={`mailto:${business.email}`}
                className="font-semibold text-[var(--color-brand)] underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:decoration-[var(--color-brand)]"
              >
                Email me directly
              </a>
              .
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
