"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FloatingTile from "@/components/ui/FloatingTile";
import { reveal } from "@/lib/motion";
import { business, cta } from "@/lib/content";

/**
 * The closing panel, and each page's one saturated surface.
 *
 * The floating tiles from the homepage hero return here deliberately: the motif
 * bracketing the page is what makes it read as one designed thing rather than a
 * stack of sections. Every page that carries a CTA now shows them, so the
 * closing band is identical site-wide.
 *
 * ⚠️ Those tiles use images from /images/placeholder/, which are stock from the
 * reference template and are licence-infringing (see the README in that folder).
 * That dependency is now site-wide rather than homepage-only, so replacing
 * badge-1..4.png is a launch blocker for every page, not just `/`. Pass
 * `showTiles={false}` to opt a page out.
 */
const TILES = [
  { src: "/images/placeholder/badge-2.png", bg: "var(--color-accent-cream)", rotate: -12, className: "left-[3%] top-[14%]", delay: 0 },
  { src: "/images/placeholder/badge-4.png", bg: "var(--color-pop-coral)", rotate: 10, className: "right-[4%] top-[10%]", delay: 1.4 },
  { src: "/images/placeholder/badge-1.png", bg: "var(--color-pop-mint)", rotate: 8, className: "left-[7%] bottom-[12%]", delay: 2.2 },
  { src: "/images/placeholder/badge-3.png", bg: "var(--color-accent-peach)", rotate: -9, className: "right-[6%] bottom-[10%]", delay: 0.8 },
];

/** Defaults reproduce the homepage exactly, so `<CTA />` needs no props there. */
export default function CTA({
  id = "enquire",
  heading = cta.heading,
  body = cta.body,
  primaryCta = cta.primaryCta,
  secondaryCta,
  showTiles = true,
}: {
  id?: string;
  heading?: string;
  body?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  showTiles?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-10 tab:py-14">
      <Container>
        <motion.div
          {...reveal()}
          className="relative overflow-hidden rounded-[32px] bg-[var(--color-brand)] px-5 py-16 text-center tab:px-10 tab:py-20 desk:py-[110px]"
        >
          {showTiles && (
            <div className="pointer-events-none absolute inset-0 hidden desk:block">
              {TILES.map((tile) => (
                <FloatingTile
                  key={tile.className}
                  src={tile.src}
                  bg={tile.bg}
                  rotate={tile.rotate}
                  delaySeconds={tile.delay}
                  size={92}
                  className={tile.className}
                />
              ))}
            </div>
          )}

          <div className="relative mx-auto flex max-w-[640px] flex-col items-center gap-6">
            <h2 className="font-heading text-[32px] font-bold leading-[1.12] tracking-tight text-balance text-white tab:text-[44px] desk:text-[54px]">
              {heading}
            </h2>

            <p className="font-body text-[16px] leading-[1.6] font-medium text-white/85 tab:text-[17px]">
              {body}
            </p>

            <div className="mt-2 flex w-full flex-col items-center gap-3 tab:w-auto tab:flex-row">
              <Button href={primaryCta.href} variant="inverted" className="w-full tab:w-auto">
                {primaryCta.label}
              </Button>
              {secondaryCta && (
                <Button
                  href={secondaryCta.href}
                  variant="secondary"
                  className="w-full border-white/40 text-white hover:border-white hover:text-white tab:w-auto"
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>

            <p className="font-body text-[14px] font-medium text-white/70">
              Or email{" "}
              <a
                href={`mailto:${business.email}`}
                className="underline underline-offset-4 transition-colors hover:text-white"
              >
                {business.email}
              </a>
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
