"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { faqs, faqsCta, hero, business } from "@/lib/content";

/**
 * Asymmetric split: heading anchored left, accordion right. The column widths
 * previously summed to 104% at tablet and only held together because flex-shrink
 * absorbed the overflow; they now sum correctly.
 */
export default function FAQ() {
  return (
    <section id="faqs" className="scroll-mt-24 py-16 tab:py-20 desk:py-[120px]">
      <Container>
        <div className="flex flex-col gap-10 desk:flex-row desk:items-start desk:gap-[90px]">
          <motion.div {...reveal()} className="flex flex-col gap-5 desk:sticky desk:top-28 desk:w-[38%]">
            <Eyebrow>Before you ask</Eyebrow>
            <SectionHeading size="md">
              Questions parents <Highlight>usually ask</Highlight>.
            </SectionHeading>
            <p className="font-body text-[16px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
              Anything not covered here, just ask. I&rsquo;d rather answer it before you book than
              after.
            </p>
            <Button href={hero.primaryCta.href} variant="secondary" className="mt-2 w-fit">
              Ask a question
            </Button>
          </motion.div>

          <motion.div {...reveal(0.1)} className="flex flex-col gap-4 desk:flex-1">
            <Accordion items={faqs} defaultOpenIndex={0} />

            <Button href={faqsCta.href} variant="tertiary" size="sm" className="mt-2 w-fit">
              {faqsCta.label}
            </Button>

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
