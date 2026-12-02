"use client";

import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading, {
  Highlight,
  Eyebrow,
  eyebrowClass,
} from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { tutoringPage, routes } from "@/lib/content";

/**
 * Three cards on one row with their inclusion lists aligned beneath them, then
 * the practical terms as a compact panel closing the section.
 *
 * The section used to dead-end: three prices, a two-column list of terms, and
 * nothing to click. A reader who had just decided the weekly rate was acceptable had no
 * next step. Every card now carries its own CTA, which is the substantive
 * change here — the rest is arrangement.
 *
 * Doc line 935: hidden pricing is the top cause of drop-off in tutoring
 * enquiries, so this section treats transparency as the asset it is. That's
 * also why `practical` stays inside `#pricing` rather than moving to the FAQs —
 * the FAQ's "Pricing & payment" group was deleted precisely because these four
 * rows exist (see the note above `faqGroups` in content.ts), so this is now the
 * only place on the site stating payment terms and the cancellation policy.
 *
 * The primary card's old `tab:-my-3 tab:py-9` overhang is gone. With a second
 * aligned row beneath, a card that lifts 12px out of the row pulls its own
 * checklist closer than its neighbours' — which breaks the column alignment the
 * new layout exists for. Emphasis survives on four signals without it: 2px
 * brand border against 1px grey, brand-light fill against white, the badge, and
 * a solid brand CTA against two outlined ones.
 */

/**
 * Explicit two-row placement from `tab` up: cards on row 1, each card's
 * checklist directly beneath it on row 2.
 *
 * DOM order is card → its own list → next card. That is the correct reading
 * order at every width and the only order that keeps a card joined to its list
 * when the grid collapses to one column, so the rows are stated outright rather
 * than left to auto-flow. Written out in full rather than built from the index
 * because Tailwind scans source text, and an interpolated `tab:col-start-${n}`
 * would never be emitted.
 *
 * Reordering the visual rows away from DOM order is only safe because the
 * checklists contain nothing focusable — tab order stays left-to-right across
 * the three CTAs. Put a link in a checklist and this breaks.
 */
const CARD_PLACEMENT = [
  "tab:col-start-1 tab:row-start-1",
  "tab:col-start-2 tab:row-start-1",
  "tab:col-start-3 tab:row-start-1",
];

const LIST_PLACEMENT = [
  "tab:col-start-1 tab:row-start-2",
  "tab:col-start-2 tab:row-start-2",
  "tab:col-start-3 tab:row-start-2",
];

/**
 * Rendered on two pages from one source. On Chemistry Tutoring it's the
 * `#pricing` section exactly as before. On /pricing the same cards and terms
 * appear as the booking options, introduced by props, with the link to
 * /pricing switched off since the reader is already there. The defaults
 * reproduce the tutoring page, so `<Pricing />` needs no props there.
 */
export default function Pricing({
  id = "pricing",
  eyebrow = "Pricing",
  heading = (
    <>
      Straightforward <Highlight>pricing</Highlight>.
    </>
  ),
  subtitle = tutoringPage.pricing.subtitle,
  showPricingPageLink = true,
}: {
  id?: string;
  eyebrow?: string;
  heading?: ReactNode;
  subtitle?: string;
  showPricingPageLink?: boolean;
}) {
  const { pricing } = tutoringPage;

  return (
    <section id={id} className="scroll-mt-24 py-16 tab:py-20 desk:py-[110px]">
      <Container>
        <motion.div
          {...reveal()}
          className="mx-auto mb-10 flex max-w-[680px] flex-col items-center gap-4 text-center tab:mb-14"
        >
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionHeading align="center" size="md">
            {heading}
          </SectionHeading>
          <p className="font-body text-[17px] leading-[1.6] font-medium text-[var(--color-ink-muted)] tab:text-[18px]">
            {subtitle}
          </p>
        </motion.div>

        {/* Below `tab` this is a single column and the `mb-4` on each list gives
            card→list 16px against list→next-card 32px. A 1:2 ratio reads as
            grouping on its own, so no divider is needed. */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-4 tab:grid-cols-3 tab:gap-y-8 desk:gap-x-6">
          {pricing.cards.map((card, i) => (
            // Fragment renders no DOM node, so the six children below stay
            // direct children of the grid.
            <Fragment key={card.name}>
              <motion.div
                {...reveal(0.05 * i)}
                className={`flex flex-col gap-4 rounded-[var(--radius-card)] p-6 desk:p-8 ${
                  CARD_PLACEMENT[i]
                } ${
                  card.primary
                    ? "border-2 border-[var(--color-brand)] bg-[var(--color-brand-light)]"
                    : "border border-[var(--color-border)] bg-[var(--color-surface)]"
                }`}
              >
                {card.badge ? (
                  <div className="flex min-h-[24px] items-start">
                    <span className="rounded-[var(--radius-pill)] bg-white px-2.5 py-1 font-body text-[11px] font-bold text-[var(--color-brand)]">
                      {card.badge}
                    </span>
                  </div>
                ) : (
                  /* Reserves the badge row on the cards that don't have one, so
                     all three names start on the same baseline — but only from
                     `tab` up, where the cards actually sit side by side. Stacked
                     on mobile there is nothing to align to, and the spacer plus
                     its `gap-4` would just be 40px of dead space at the top of
                     two of the three cards. `hidden` keeps it out of the flex
                     flow entirely, so it contributes no gap either. */
                  <div className="hidden min-h-[24px] tab:block" />
                )}

                <h3 className="font-heading text-[19px] font-bold leading-[1.25] text-[var(--color-ink)] tab:text-[20px]">
                  {card.name}
                </h3>

                <p className="font-body text-[15px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
                  {card.description}
                </p>

                {/* `mt-auto` pins the price and CTA to the card floor. The
                    `min-h` is what actually lines the three prices up: without
                    it the row is only as tall as its own text, so the weekly card
                    and the wordier "By arrangement" card sat on different
                    baselines. Reserving the tallest line box makes the number
                    the fixed point instead. */}
                <p
                  className={`mt-auto flex min-h-[38px] items-baseline gap-1.5 border-t pt-5 desk:min-h-[44px] ${
                    card.primary
                      ? "border-[var(--color-ink)]/10"
                      : "border-[var(--color-border)]"
                  }`}
                >
                  {/* Display size is for numbers. "By arrangement" is a phrase —
                      set at 34px it wrapped to two lines and shouted louder than
                      the two real prices. `period` is the tell: a card with no
                      "/ hour" isn't quoting a figure. */}
                  <span
                    className={`font-heading font-bold leading-[1.05] tracking-tight text-[var(--color-ink)] ${
                      card.period ? "text-[34px] desk:text-[40px]" : "text-[21px] desk:text-[23px]"
                    }`}
                  >
                    {card.price}
                  </span>
                  {card.period ? (
                    <span className="font-body text-[14px] font-semibold text-[var(--color-ink-muted)]">
                      {card.period}
                    </span>
                  ) : null}
                </p>

                {/* `whitespace-normal!` overrides the `whitespace-nowrap` in
                    Button's base class. At 810px a card leaves roughly 149px of
                    text room and "Enquire about project support" needs about
                    220, so without this the label overflows the card between
                    ~810 and ~900px. A full-width button wrapping to two centred
                    lines reads as deliberate; a clipped one doesn't. The `!` is
                    required — both utilities set the same property and Tailwind
                    v4 resolves by its own ordering, not className string order.

                    Shortening the labels instead would cost link clarity: three
                    links in this section share one destination, so each needs to
                    say which plan it belongs to.

                    `tab:min-h-[70px]` reserves two lines across the whole band
                    where wrapping is possible, so a card whose label happens to
                    fit on one line doesn't end up shorter than its neighbours
                    and drag its price up with it. Released at `desk`, where all
                    three labels fit on one line. */}
                <Button
                  href={card.cta.href}
                  size="sm"
                  variant={card.primary ? "primary" : "secondary"}
                  className="w-full text-center whitespace-normal! tab:min-h-[70px] desk:min-h-[48px]"
                >
                  {card.cta.label}
                </Button>
              </motion.div>

              <motion.div
                {...reveal(0.05 * i + 0.15)}
                className={`mb-4 tab:mb-0 ${LIST_PLACEMENT[i]}`}
              >
                {/* Hidden rather than dropped: at every width this list sits
                    directly under the card whose h3 names it, so a visible
                    heading would print the same name twice 30px apart. The
                    prefix keeps heading navigation from showing three duplicate
                    entries. */}
                <h4 className="sr-only">What&rsquo;s included with {card.name}</h4>
                <ul className="flex flex-col gap-2">
                  {card.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-[var(--radius-card-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-light)]"
                      >
                        <Check className="h-3 w-3 text-[var(--color-brand)]" strokeWidth={3} />
                      </span>
                      <span className="font-body text-[14px] leading-[1.45] font-medium text-[var(--color-ink)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Fragment>
          ))}
        </div>

        {/* These are terms, not selling points, so they're boxed and set in the
            eyebrow treatment: reference information rather than a fifth thing
            competing with the cards. The tint also gives the section a floor —
            `TutoringFaqs` below is white, and after a section this tall that
            boundary would otherwise turn to mush. */}
        <motion.div
          {...reveal(0.1)}
          className="mt-12 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-6 tab:mt-16 tab:p-8"
        >
          <h3 className={`${eyebrowClass} mb-5`}>{pricing.practicalHeading}</h3>
          <dl className="grid grid-cols-1 gap-x-8 gap-y-5 tab:grid-cols-2 desk:grid-cols-4">
            {pricing.practical.map((item) => (
              <div key={item.term} className="flex flex-col gap-1.5">
                <dt className="font-heading text-[15px] font-bold text-[var(--color-ink)]">
                  {item.term}
                </dt>
                <dd className="font-body text-[14px] leading-[1.5] font-medium text-[var(--color-ink-muted)]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {showPricingPageLink && (
          <motion.p {...reveal(0.1)} className="mt-6 text-center">
            <Link
              href={routes.pricing}
              className="font-body text-[15px] font-semibold text-[var(--color-brand)] underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:decoration-[var(--color-brand)]"
            >
              Full pricing details →
            </Link>
          </motion.p>
        )}
      </Container>
    </section>
  );
}
