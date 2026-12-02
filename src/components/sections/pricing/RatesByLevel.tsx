"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { pricingPage } from "@/lib/content";

/**
 * The detail this page exists for: one row per level, price on the right.
 *
 * A list of rows rather than a `<table>`: there are only two real columns and
 * the second is a single figure, so a header row would just say "Level" and
 * "Price" above content that already says both. Each row is a self-contained
 * `<li>` that stacks cleanly on a phone, where a table would have to scroll
 * sideways or collapse anyway.
 *
 * Type sizes are the `Pricing` cards' exactly (19/20px names, 15px
 * descriptions, 34/40px figures, phrase-sized "By arrangement"), because those
 * cards render one section below on this page. Anything smaller here reads as
 * the less important of the two, when this is the section the page is for.
 */
export default function RatesByLevel() {
  const { rates } = pricingPage;

  return (
    <section
      id="rates"
      className="scroll-mt-24 border-y border-[var(--color-border)] bg-[var(--color-surface-alt)] py-14 tab:py-16 desk:py-20"
    >
      <Container>
        <div className="flex flex-col gap-10 desk:flex-row desk:items-start desk:gap-[90px]">
          <motion.div {...reveal()} className="flex flex-col gap-5 desk:sticky desk:top-28 desk:w-[36%]">
            <Eyebrow>{rates.eyebrow}</Eyebrow>
            <SectionHeading size="md">
              Rates by <Highlight>level</Highlight>.
            </SectionHeading>
            <p className="font-body text-[16px] leading-[1.55] font-medium text-[var(--color-ink-muted)] tab:text-[17px]">
              {rates.intro}
            </p>
          </motion.div>

          <motion.div {...reveal(0.1)} className="flex flex-col gap-5 desk:flex-1">
            <ul className="flex flex-col gap-3">
              {rates.rows.map((row) => (
                <li
                  key={row.name}
                  className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 tab:flex-row tab:items-center tab:justify-between tab:gap-8 desk:px-8"
                >
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-heading text-[19px] font-bold leading-[1.25] text-[var(--color-ink)] tab:text-[20px]">
                      {row.name}
                    </h3>
                    <p className="font-body text-[15px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
                      {row.detail}
                    </p>
                    {row.link && (
                      <Link
                        href={row.link.href}
                        className="mt-1 self-start font-body text-[15px] font-semibold text-[var(--color-brand)] underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:decoration-[var(--color-brand)]"
                      >
                        {row.link.label}
                      </Link>
                    )}
                  </div>

                  <p className="flex shrink-0 items-baseline gap-1.5 tab:justify-end">
                    <span
                      className={`font-heading font-bold leading-[1.05] tracking-tight whitespace-nowrap text-[var(--color-ink)] ${
                        row.period ? "text-[34px] desk:text-[40px]" : "text-[21px] desk:text-[23px]"
                      }`}
                    >
                      {row.price}
                    </span>
                    {row.period && (
                      <span className="font-body text-[14px] font-semibold text-[var(--color-ink-muted)]">
                        {row.period}
                      </span>
                    )}
                  </p>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-1.5">
              {rates.notes.map((note) => (
                <p key={note} className="font-body text-[15px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
                  {note}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
