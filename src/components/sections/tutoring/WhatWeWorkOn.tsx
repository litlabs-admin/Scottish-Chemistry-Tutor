"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { tutoringPage } from "@/lib/content";

/**
 * A tight two-column checklist between two reading sections — doc §2.3 wants
 * this deliberately compact, a scan section rather than another wall of prose.
 *
 * The `border-b` is structural, not decoration: brand-light `ProjectSupport`
 * follows this grey band, and #f8f8f8 against #eaf1fb is too small a step to
 * register as a boundary on its own.
 */
export default function WhatWeWorkOn() {
  const { focus } = tutoringPage;

  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-surface-alt)] py-14 tab:py-16 desk:py-20">
      <Container>
        <motion.div {...reveal()} className="mb-8 flex max-w-[620px] flex-col gap-4 tab:mb-10">
          <Eyebrow>What we work on</Eyebrow>
          <SectionHeading size="sm">
            What we <Highlight>work on</Highlight>.
          </SectionHeading>
          <p className="font-body text-[16px] leading-[1.5] font-medium text-[var(--color-ink-muted)]">
            {focus.intro}
          </p>
        </motion.div>

        <motion.ul {...reveal(0.1)} className="grid grid-cols-1 gap-x-8 gap-y-4 tab:grid-cols-2">
          {focus.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-light)]"
              >
                <Check className="h-3.5 w-3.5 text-[var(--color-brand)]" strokeWidth={3} />
              </span>
              <span className="font-body text-[16px] leading-[1.5] font-medium text-[var(--color-ink)]">
                {item}
              </span>
            </li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
