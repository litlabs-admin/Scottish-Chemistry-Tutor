"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { aboutPage } from "@/lib/content";

/**
 * Five numbered blocks in a single column. Not cards and not a grid: doc §2.2 is
 * explicit that this is a reading section, and a grid would cut each principle
 * down to a sentence when the argument is what persuades.
 *
 * The numeral uses `--color-brand-light` rather than an alpha step on brand
 * blue. It's a real token and literally "a light tint" as the doc asks, where
 * `/15` would invent a value outside the system. It's `aria-hidden` — the <h3>
 * carries the meaning and the number is pure wayfinding.
 *
 * White, not tinted. It sits between a grey Story and a grey Testimonials, and
 * the white `Credentials` band that used to break that run has been folded into
 * the hero. The hairline dividers between principles also read cleaner on white.
 */
export default function Approach() {
  const { approach } = aboutPage;

  return (
    <section className="py-16 tab:py-20 desk:py-[110px]">
      <Container>
        <motion.div
          {...reveal()}
          className="mx-auto mb-10 flex max-w-[620px] flex-col items-center gap-4 text-center tab:mb-14"
        >
          <Eyebrow>{approach.eyebrow}</Eyebrow>
          <SectionHeading size="md" align="center">
            How <Highlight>I teach</Highlight>.
          </SectionHeading>
          <p className="font-body text-[17px] leading-[1.55] font-medium text-[var(--color-ink-muted)] tab:text-[18px]">
            {approach.intro}
          </p>
        </motion.div>

        <div className="mx-auto flex max-w-[820px] flex-col">
          {approach.principles.map((principle, i) => (
            <motion.div
              key={principle.title}
              {...reveal(0.05 * i)}
              className="flex flex-col gap-3 border-t border-[var(--color-border)] py-8 tab:flex-row tab:gap-10 tab:py-10"
            >
              <span
                aria-hidden="true"
                className="font-heading text-[44px] leading-[0.9] font-black text-[var(--color-brand-light)] tab:w-[90px] tab:shrink-0 tab:text-[64px]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="flex flex-col gap-3">
                <h3 className="font-heading text-[21px] font-bold leading-[1.25] text-[var(--color-ink)] tab:text-[24px]">
                  {principle.title}
                </h3>
                <p className="font-[family-name:var(--font-reading)] text-[16px] leading-[1.7] font-normal text-[var(--color-ink-muted)] tab:text-[17px]">
                  {principle.body}
                </p>
              </div>
            </motion.div>
          ))}

          {/* An exit to action for readers convinced before the quote wall, so
              they don't have to scroll the whole thing to reach a next step. */}
          <motion.div
            {...reveal(0.1)}
            className="border-t border-[var(--color-border)] pt-8 tab:pt-10"
          >
            <Button href={approach.inlineCta.href} variant="secondary">
              {approach.inlineCta.label}
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
