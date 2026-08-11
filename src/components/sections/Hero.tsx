"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FloatingTile from "@/components/ui/FloatingTile";
import { Highlight, eyebrowClass } from "@/components/ui/SectionHeading";
import { fadeUp, scaleIn, stagger, viewport } from "@/lib/motion";
import { hero, heroMosaic } from "@/lib/content";

/**
 * Decorative cut-out tiles ringing the headline. Placed only from `desk` up.
 * Below that the headline needs the full measure and the tiles would crowd it.
 * Positions are deliberately uneven; a symmetrical ring reads as a border.
 */
const TILES = [
  { src: "/images/placeholder/badge-1.png", bg: "var(--color-accent-sky)", rotate: -10, className: "left-0 top-[12%]", delay: 0 },
  { src: "/images/placeholder/badge-2.png", bg: "var(--color-accent-peach)", rotate: 12, className: "right-0 top-[6%]", delay: 1.2 },
  { src: "/images/placeholder/badge-3.png", bg: "var(--color-pop-mint)", rotate: 9, className: "left-[4%] top-[62%]", delay: 2.1 },
  { src: "/images/placeholder/badge-4.png", bg: "var(--color-accent-cream)", rotate: -8, className: "right-[4%] top-[68%]", delay: 0.7 },
];

/**
 * Client-supplied pupil imagery, not placeholder stock. Ordered so the two
 * photos sharing a red check shirt sit at opposite ends — adjacent, the
 * repeated shirt is the first thing the eye catches and gives away the shoot.
 */
const AVATARS = [1, 2, 3, 4].map((n) => `/images/pupils/pupil-${n}.jpg`);

export default function Hero() {
  return (
    <section className="overflow-hidden pt-5 pb-14 tab:pt-7 tab:pb-20 desk:pt-10 desk:pb-[120px]">
      <Container>
        {/* Text block. `relative` anchors the floating tiles to the headline
            column rather than to the viewport, so they track the measure. */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-0 hidden desk:block">
            {TILES.map((tile) => (
              <FloatingTile
                key={tile.src}
                src={tile.src}
                bg={tile.bg}
                rotate={tile.rotate}
                delaySeconds={tile.delay}
                size={104}
                className={tile.className}
              />
            ))}
          </div>

          <motion.div
            variants={stagger()}
            initial="hidden"
            animate="show"
            className="relative mx-auto flex max-w-[880px] flex-col items-center gap-6 text-center tab:gap-7"
          >
            {/* Was a hand-copied duplicate of `Eyebrow`'s classes, which meant
                restyling the shared component silently desynced the hero. It now
                borrows the class string so there is one source of truth, while
                keeping `variants={fadeUp}` on the element that already had it.
                The dot drops 8px → 6px: outside a chip it was reading as a
                bullet against the smaller uppercase type. */}
            <motion.p variants={fadeUp} className={eyebrowClass}>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand)]" aria-hidden="true" />
              {hero.eyebrow}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-heading text-[36px] font-bold leading-[1.08] tracking-tight text-balance text-[var(--color-ink)] tab:text-[56px] desk:text-[72px]"
            >
              Chemistry, taught by someone who knows exactly{" "}
              <Highlight>how it&rsquo;s marked</Highlight>.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="max-w-[640px] font-[family-name:var(--font-reading)] text-[17px] leading-[1.6] font-normal text-[var(--color-ink-muted)] tab:text-[18px]"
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
              {hero.riskLine}
            </motion.p>
          </motion.div>
        </div>

        {/* Photo mosaic. Imagery scales in rather than sliding up, which is what
            separates it from the text reveal above and keeps the two groups
            from reading as one long fade. */}
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-12 grid gap-4 tab:mt-16 tab:grid-cols-2 desk:mt-[72px] wide:grid-cols-[1.25fr_1fr_0.8fr]"
        >
          <motion.div
            variants={scaleIn}
            className="relative h-[260px] overflow-hidden rounded-[var(--radius-card)] tab:h-[420px]"
          >
            <Image
              src="/images/online-lesson.jpg"
              alt="A pupil following a live online Chemistry lesson on a laptop, annotating notes on a tablet beside past-paper data sheets"
              fill
              priority
              sizes="(min-width: 1440px) 520px, (min-width: 810px) 50vw, 100vw"
              /* The card is portrait at `tab`, so a centred crop of this
                 landscape frame would drop the laptop out of the right half.
                 Biasing the crop right keeps the lesson on screen — the thing
                 that makes this read as tutoring — in shot at every breakpoint. */
              className="object-cover object-[60%_center]"
            />
          </motion.div>

          <motion.div variants={scaleIn} className="flex flex-col gap-4">
            <div className="flex flex-1 flex-col justify-between gap-5 rounded-[var(--radius-card)] bg-[var(--color-pop-coral)] p-6">
              <div className="flex -space-x-3" aria-hidden="true">
                {AVATARS.map((src) => (
                  <span
                    key={src}
                    className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-[var(--color-pop-coral)]"
                  >
                    <Image src={src} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                ))}
              </div>
              <p className="font-heading text-[19px] font-bold leading-[1.25] text-[var(--color-ink)]">
                {heroMosaic.stat.headline}
                <span className="block font-medium text-[var(--color-ink)]/70">
                  {heroMosaic.stat.caption}
                </span>
              </p>
            </div>

            <figure className="flex flex-1 flex-col justify-between gap-4 rounded-[var(--radius-card)] bg-[var(--color-pop-mint)] p-6">
              <blockquote className="font-heading text-[19px] font-bold leading-[1.3] text-[var(--color-ink)]">
                &ldquo;{heroMosaic.quote.text}&rdquo;
              </blockquote>
              <figcaption className="font-body text-[13px] font-semibold text-[var(--color-ink)]/70">
                {heroMosaic.quote.attribution}
              </figcaption>
            </figure>
          </motion.div>

          {/* Third image only earns its place once there is room for three
              columns; below `wide` it would squeeze the two cards. */}
          <motion.div
            variants={scaleIn}
            className="relative hidden overflow-hidden rounded-[var(--radius-card)] wide:block"
          >
            <Image
              src="/images/placeholder/hero-right.jpg"
              alt="A pupil working through Chemistry material on a tablet at home"
              fill
              /* Above the fold at this breakpoint, and Next flagged it as the
                 LCP element, so it must not be lazy-loaded. */
              priority
              sizes="340px"
              className="object-cover"
            />
          </motion.div>
        </motion.div>

        <p className="mt-6 text-center font-body text-[14px] font-medium text-[var(--color-ink-muted)]">
          {hero.microLine}
        </p>
      </Container>
    </section>
  );
}
