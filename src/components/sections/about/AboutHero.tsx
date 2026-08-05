"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal, revealImage } from "@/lib/motion";
import { aboutPage } from "@/lib/content";

/**
 * Portrait as the centre column, credentials flanking it two per side, with the
 * delivery model as a full-width band beneath the three columns.
 *
 * This absorbs what used to be a separate `Credentials` section sitting two
 * blocks further down the page. Splitting them cost twice: the strongest proof
 * a hesitant parent is looking for sat below the fold, detached from the face it
 * belongs to, and the hero itself was a one-sided split with nothing to balance
 * the photograph against. Merging puts the claim, the person and the evidence in
 * a single glance.
 *
 * Still deliberately not a full-bleed background photo with text over it — doc
 * §2.2 calls that out as both harder to read and generic.
 *
 * The floating "First Class Honours" card that used to overlap the portrait is
 * gone: that exact credential is now the first flanking card, so keeping both
 * would state the degree twice in one section. The treatment itself survives on
 * the homepage in `AboutPreview`, which is now its only owner rather than one of
 * two copies.
 *
 * Two numbers here are measured rather than chosen. The portrait is a definite
 * `desk:h-[440px]` and not an `aspect-[…]`: it spans two rows, and grid's
 * default `align-items: stretch` makes the row heights of an auto-height
 * aspect-ratio item ambiguous. 440 is also what keeps the whole block — header,
 * portrait and both card rows — inside a 900px viewport, which is the point of
 * merging the two sections in the first place.
 *
 * Card text is `justify-center`, not bottom-aligned as in the reference. The
 * reference fills the top of each card with an icon; these carry no icon, so
 * bottom-aligning left every card visibly hollow at the top rather than looking
 * deliberate.
 *
 * Each card also carries a third line (`note`). The card's height is dictated by
 * the portrait beside it, not by its own contents, and term-plus-detail filled
 * 27% of it — which read as a rendering fault rather than as breathing room. The
 * budget is real: 208px of card less 48px of vertical padding leaves 160px, and
 * three wrapped lines of `note` sit at roughly 137px total. Lengthen that copy
 * much further and the row grows past the portrait it is supposed to match.
 */

/**
 * Explicit desk placement — cards 0–1 left of the portrait, 2–3 right, and card
 * 4 as a full-width band beneath all three columns.
 *
 * Auto-flow can't produce this: the portrait spans both rows of the middle
 * column, so the cards have to be told which side they're on. Written out in
 * full rather than built from the index because Tailwind scans source text, and
 * an interpolated `desk:col-start-${n}` would never be emitted.
 *
 * The fifth is a band rather than a fifth flanking slot because the portrait's
 * two-row span makes the sides hold exactly four: a fifth in a column would
 * leave a matching hole opposite it. Row 3 is implicit — `desk:grid-rows-2`
 * still sizes rows 1–2 against the portrait's fixed 440px, and the band gets
 * `auto`, which is what keeps it a shallow strip instead of a third 208px row.
 *
 * It is also the only centred card. Left-aligned across the full 1200px the
 * text would sit in the leftmost third with nothing opposite it, which reads as
 * a layout fault; centred, the band resolves the symmetry of the grid above it.
 * Its copy therefore has to stay short enough not to wrap — see the note in
 * `aboutPage.hero.highlights` about the height budget, which does not apply
 * here but the measure does.
 */
const PLACEMENT = [
  "desk:col-start-1 desk:row-start-1",
  "desk:col-start-1 desk:row-start-2",
  "desk:col-start-3 desk:row-start-1",
  "desk:col-start-3 desk:row-start-2",
  "tab:col-span-2 desk:col-start-1 desk:col-span-3 desk:row-start-3 desk:items-center desk:text-center",
];

export default function AboutHero() {
  const { hero } = aboutPage;

  return (
    <section className="pt-8 pb-16 tab:pt-12 tab:pb-20 desk:pt-16 desk:pb-[100px]">
      <Container>
        <motion.div
          {...reveal()}
          className="mx-auto flex max-w-[860px] flex-col items-center gap-5 text-center"
        >
          <Eyebrow>{hero.eyebrow}</Eyebrow>

          <h1 className="font-heading text-[32px] font-bold leading-[1.12] tracking-tight text-balance text-[var(--color-ink)] tab:text-[44px] desk:text-[52px]">
            Twelve years teaching it. Thirteen years tutoring it.{" "}
            <Highlight>One subject</Highlight>.
          </h1>

          <p className="max-w-[620px] font-[family-name:var(--font-reading)] text-[17px] leading-[1.7] font-normal text-[var(--color-ink-muted)] tab:text-[18px]">
            {hero.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 tab:mt-12 tab:grid-cols-2 tab:gap-6 desk:mt-14 desk:grid-cols-[1fr_minmax(0,400px)_1fr] desk:grid-rows-2">
          {/* First in the DOM at every width: it is the anchor, and the reading
              order should run heading → face → credentials rather than opening
              on two qualifications. */}
          <motion.div
            {...revealImage()}
            className="relative h-[340px] w-full overflow-hidden rounded-[var(--radius-card)] tab:col-span-2 tab:h-[460px] desk:col-span-1 desk:col-start-2 desk:row-span-2 desk:row-start-1 desk:h-[440px]"
          >
            <Image
              src="/images/lisa-headshot.jpg"
              alt="Lisa McCulloch, Scottish Chemistry Tutor"
              fill
              priority
              sizes="(min-width: 1200px) 400px, 92vw"
              className="object-cover object-[center_15%]"
            />
          </motion.div>

          {/* `display: contents` so the cards are grid items of the layout above
              while keeping the term/detail semantics this list has always had.
              The <dl> can't be the grid itself — an image wrapper is not valid
              content for one. */}
          <dl className="contents">
            {hero.highlights.map((item, i) => (
              <motion.div
                key={item.term}
                {...reveal(0.05 * (i + 1))}
                className={`flex flex-col justify-center gap-2 rounded-[var(--radius-card)] bg-[var(--color-surface-alt)] p-6 tab:p-7 desk:py-6 ${PLACEMENT[i]}`}
              >
                <dt className="font-heading text-[19px] font-bold leading-[1.25] text-[var(--color-ink)] tab:text-[20px]">
                  {item.term}
                </dt>
                <dd className="font-body text-[15px] leading-[1.5] font-medium text-[var(--color-ink-muted)]">
                  {item.detail}
                </dd>
                {/* A second <dd> rather than a <p> inside the first: one term is
                    allowed several details, and this is a different kind of
                    detail, not a continuation of the same one. Inter at a step
                    down separates the prose from the label above it — the two
                    would otherwise blur into one muted block. */}
                <dd className="mt-1 font-[family-name:var(--font-reading)] text-[14.5px] leading-[1.6] font-normal text-[var(--color-ink-muted)]">
                  {item.note}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
