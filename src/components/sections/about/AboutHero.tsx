"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal, revealImage } from "@/lib/motion";
import { aboutPage } from "@/lib/content";

/**
 * Portrait-led split: large image left, headline right.
 *
 * Deliberately not a full-bleed background photo with text over it — doc §2.2
 * calls that out as both harder to read and generic. It borrows the layout
 * skeleton of `AboutPreview` on the homepage without sharing a component: that
 * one carries a stats row and an h2, this one an h1 and no stats, so a shared
 * version would be all props and no substance.
 */
export default function AboutHero() {
  const { hero } = aboutPage;

  return (
    <section className="pt-8 pb-14 tab:pt-12 tab:pb-20 desk:pt-16 desk:pb-[100px]">
      <Container>
        <div className="flex flex-col gap-10 desk:flex-row desk:items-center desk:gap-[90px]">
          <motion.div {...revealImage()} className="relative desk:w-[44%] desk:shrink-0">
            <div className="relative h-[360px] w-full overflow-hidden rounded-[var(--radius-card)] tab:h-[480px] desk:aspect-[0.85] desk:h-auto">
              <Image
                src="/images/lisa-headshot.jpg"
                alt="Lisa McCulloch, Scottish Chemistry Tutor"
                fill
                priority
                sizes="(min-width: 1200px) 500px, 90vw"
                className="object-cover object-[center_15%]"
              />
            </div>

            <div className="absolute bottom-4 left-4 max-w-[240px] rounded-[var(--radius-card)] bg-white p-5 tab:bottom-7 tab:left-7 tab:p-6">
              <p className="font-heading text-[24px] font-bold leading-[1.1] text-[var(--color-brand)]">
                {hero.credential.headline}
              </p>
              <p className="mt-2 font-body text-[14px] font-medium text-[var(--color-ink-muted)]">
                {hero.credential.caption}
              </p>
            </div>
          </motion.div>

          <motion.div {...reveal(0.1)} className="flex flex-col gap-5 desk:flex-1">
            <Eyebrow>{hero.eyebrow}</Eyebrow>

            <h1 className="font-heading text-[32px] font-bold leading-[1.12] tracking-tight text-balance text-[var(--color-ink)] tab:text-[44px] desk:text-[52px]">
              Twelve years teaching it. Thirteen years tutoring it.{" "}
              <Highlight>One subject</Highlight>.
            </h1>

            <p className="max-w-[520px] font-[family-name:var(--font-reading)] text-[17px] leading-[1.7] font-normal text-[var(--color-ink-muted)] tab:text-[18px]">
              {hero.subtitle}
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
