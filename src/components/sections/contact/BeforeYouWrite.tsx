"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import { reveal } from "@/lib/motion";
import { contactPage } from "@/lib/content";

/**
 * Its own narrow band between the form and the FAQs. Doc §2.4 puts "what helps"
 * in a sticky side rail; this keeps it as a standalone band instead, so nothing
 * is duplicated. It sits after the form so the fields — the page's one primary
 * action — are the first thing the reader reaches.
 */
export default function BeforeYouWrite() {
  const { beforeYouWrite } = contactPage;

  return (
    <section className="py-10 tab:py-12">
      <Container>
        <motion.div
          {...reveal()}
          className="mx-auto flex max-w-[620px] flex-col gap-3 rounded-[var(--radius-card)] bg-[var(--color-surface-alt)] p-6 tab:p-8"
        >
          <h2 className="font-heading text-[20px] font-bold leading-[1.25] text-[var(--color-ink)] tab:text-[24px]">
            {beforeYouWrite.heading}
          </h2>
          <p className="font-body text-[16px] leading-[1.6] font-medium text-[var(--color-ink-muted)]">
            {beforeYouWrite.body}
          </p>
          <p className="font-body text-[16px] leading-[1.6] font-medium text-[var(--color-ink-muted)]">
            {beforeYouWrite.reassurance}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
