"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import { reveal } from "@/lib/motion";
import { contactPage } from "@/lib/content";

/** Compact — the form is the page, this just names the destination. */
export default function ContactHero() {
  const { hero } = contactPage;

  return (
    <section className="pt-8 pb-10 tab:pt-12 tab:pb-12 desk:pt-16 desk:pb-14">
      <Container>
        <motion.div {...reveal()} className="mx-auto flex max-w-[680px] flex-col gap-4 text-center">
          <h1 className="font-heading text-[34px] font-bold leading-[1.12] tracking-tight text-[var(--color-ink)] tab:text-[48px] desk:text-[56px]">
            {hero.heading}
          </h1>
          <p className="font-[family-name:var(--font-reading)] text-[17px] leading-[1.65] font-normal text-[var(--color-ink-muted)] tab:text-[18px]">
            {hero.subtitle}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
