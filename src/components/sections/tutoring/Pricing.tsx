"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { tutoringPage } from "@/lib/content";

/**
 * Three cards, then the practical details as a proper four-item grid rather
 * than fine print underneath (doc line 935: hidden pricing is the top cause of
 * drop-off in tutoring enquiries, so this section treats transparency as the
 * asset it is).
 *
 * The weekly-tutoring card gets visual primacy — slightly larger, a brand
 * border — since it's the main service; doc line 921.
 */
export default function Pricing() {
  const { pricing } = tutoringPage;

  return (
    <section id="pricing" className="scroll-mt-24 py-16 tab:py-20 desk:py-[110px]">
      <Container>
        <motion.div {...reveal()} className="mb-10 flex max-w-[620px] flex-col gap-4 tab:mb-14">
          <Eyebrow>Pricing</Eyebrow>
          <SectionHeading size="md">
            Straightforward <Highlight>pricing</Highlight>.
          </SectionHeading>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 tab:grid-cols-3">
          {pricing.cards.map((card, i) => (
            <motion.div
              key={card.name}
              {...reveal(0.05 * i)}
              className={`flex flex-col gap-4 rounded-[var(--radius-card)] p-7 tab:p-8 ${
                card.primary
                  ? "border-2 border-[var(--color-brand)] bg-[var(--color-brand-light)] tab:-my-3 tab:py-9"
                  : "border border-[var(--color-border)] bg-[var(--color-surface)]"
              }`}
            >
              <p className="font-heading text-[28px] font-bold leading-[1.1] text-[var(--color-ink)] tab:text-[32px]">
                {card.price}
              </p>
              <h3 className="font-heading text-[19px] font-bold leading-[1.25] text-[var(--color-ink)]">
                {card.name}
              </h3>
              <p className="font-body text-[13px] leading-[1.5] font-semibold text-[var(--color-ink-muted)]">
                {card.meta}
              </p>
              <p className="mt-1 border-t border-[var(--color-ink)]/10 pt-4 font-body text-[15px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div {...reveal(0.2)} className="mt-14 tab:mt-16">
          <h3 className="mb-6 font-heading text-[19px] font-bold leading-[1.25] text-[var(--color-ink)]">
            {pricing.practicalHeading}
          </h3>
          <dl className="grid grid-cols-1 gap-x-8 gap-y-6 tab:grid-cols-2">
            {pricing.practical.map((item) => (
              <div key={item.term} className="flex flex-col gap-1.5">
                <dt className="font-heading text-[16px] font-bold text-[var(--color-ink)]">
                  {item.term}
                </dt>
                <dd className="font-body text-[15px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </Container>
    </section>
  );
}
