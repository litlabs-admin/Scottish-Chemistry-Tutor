"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { privacyPage } from "@/lib/content";

/** Centered, unlike this site's other left-aligned page heroes — a one-off for a reference document people arrive at looking for the date and the point, not a pitch. */
export default function PrivacyHero() {
  return (
    <section className="pt-8 pb-10 tab:pt-12 tab:pb-12 desk:pt-16 desk:pb-14">
      <Container>
        <motion.div
          {...reveal()}
          className="mx-auto flex max-w-[680px] flex-col items-center gap-4 text-center"
        >
          <Eyebrow>{privacyPage.eyebrow}</Eyebrow>
          <h1 className="font-heading text-[34px] font-bold leading-[1.12] tracking-tight text-[var(--color-ink)] tab:text-[48px] desk:text-[56px]">
            {privacyPage.heading}
          </h1>
          <p className="font-body text-[14px] font-semibold text-[var(--color-ink-muted)]">
            {privacyPage.updated}
          </p>
          <p className="font-[family-name:var(--font-reading)] text-[17px] leading-[1.65] font-normal text-[var(--color-ink-muted)] tab:text-[18px]">
            {privacyPage.intro}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
