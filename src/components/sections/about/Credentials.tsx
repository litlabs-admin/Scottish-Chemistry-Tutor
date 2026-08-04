"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { aboutPage } from "@/lib/content";

/**
 * Compact bordered grid, 3×2 at desk and 2×3 below. Deliberately plain — no
 * icons, no accent fills, no cards. It sits between two reading sections and
 * the restraint is the point: a list of real qualifications doesn't need
 * decorating, and decorating it would make it look like it did.
 *
 * A <dl> because that is exactly what it is: terms and their details.
 */
export default function Credentials() {
  const { credentials } = aboutPage;

  return (
    <section className="py-16 tab:py-20 desk:py-[100px]">
      <Container>
        <motion.div {...reveal()} className="mb-8 flex flex-col gap-4 tab:mb-12">
          <Eyebrow>{credentials.eyebrow}</Eyebrow>
          <SectionHeading size="md">
            Background <Highlight>at a glance</Highlight>.
          </SectionHeading>
        </motion.div>

        <motion.dl
          {...reveal(0.1)}
          className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-border)] tab:grid-cols-2 desk:grid-cols-3"
        >
          {credentials.items.map((item) => (
            <div
              key={item.term}
              className="flex flex-col gap-1.5 bg-[var(--color-surface)] px-6 py-7"
            >
              <dt className="font-heading text-[19px] font-bold leading-[1.25] text-[var(--color-ink)]">
                {item.term}
              </dt>
              <dd className="font-body text-[15px] leading-[1.5] font-medium text-[var(--color-ink-muted)]">
                {item.detail}
              </dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
