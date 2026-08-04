"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { Highlight, eyebrowClass } from "@/components/ui/SectionHeading";
import { fadeUp, stagger } from "@/lib/motion";
import { tutoringPage } from "@/lib/content";

/**
 * Compact by design. Doc §2.3: this page is reached by people who already want
 * detail, so they shouldn't have to scroll past a tall hero to reach it. No
 * floating tiles here either — that motif belongs to the homepage, and the
 * images behind it are the placeholder stock that has to be replaced.
 */
export default function TutoringHero() {
  const { hero } = tutoringPage;

  return (
    <section className="pt-8 pb-14 tab:pt-12 tab:pb-20 desk:pt-16 desk:pb-[90px]">
      <Container>
        <motion.div
          variants={stagger()}
          initial="hidden"
          animate="show"
          className="mx-auto flex max-w-[820px] flex-col items-center gap-6 text-center tab:gap-7"
        >
          <motion.p variants={fadeUp} className={eyebrowClass}>
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-heading text-[34px] font-bold leading-[1.1] tracking-tight text-balance text-[var(--color-ink)] tab:text-[50px] desk:text-[62px]"
          >
            Chemistry tutoring built around <Highlight>one pupil at a time</Highlight>.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-[620px] font-[family-name:var(--font-reading)] text-[17px] leading-[1.65] font-normal text-[var(--color-ink-muted)] tab:text-[18px]"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex w-full flex-col items-center gap-3 tab:w-auto tab:flex-row tab:gap-4"
          >
            <Button href={hero.primaryCta.href} className="w-full tab:w-auto">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" className="w-full tab:w-auto">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="font-body text-[14px] font-medium text-[var(--color-ink-muted)]"
          >
            {hero.microLine}
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}
