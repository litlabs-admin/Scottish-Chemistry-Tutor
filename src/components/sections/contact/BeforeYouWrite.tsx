"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import { reveal } from "@/lib/motion";
import { contactPage } from "@/lib/content";

/**
 * Its own narrow band above the form. Doc §2.4 puts "what helps" in a sticky
 * side rail, but the section-order list (line 947) puts it at position 2 —
 * above the form. A band up here satisfies both: nothing is duplicated, and on
 * mobile the reader still meets it in the doc's stated order before the fields.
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
