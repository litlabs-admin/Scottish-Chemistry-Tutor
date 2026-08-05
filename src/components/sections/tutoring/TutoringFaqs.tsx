"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Accordion from "@/components/ui/Accordion";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { tutoringPage, business } from "@/lib/content";

/**
 * Same treatment as the homepage FAQ: heading anchored in a sticky left column,
 * accordion in the right. It previously stacked a full-width heading over a
 * centred 760px column on a `surface-alt` section — which also flattened the
 * accordion, since the `md` rows are `surface-alt` themselves and had nothing
 * to sit against. The section is back on the default surface so the panels read
 * as filled cards here exactly as they do on the homepage and Contact page.
 *
 * Doc §2.3: "Thirteen ungrouped items is a wall." The sub-headings are kept,
 * stacked inside the accordion column, and every item stays closed by default —
 * unlike the homepage's five, which open the first, because this list is long
 * enough that an opened item just pushes the rest further down before the reader
 * has chosen anything. Two groups now rather than the doc's three; see the note
 * on `faqGroups` in content.ts for why pricing left.
 */
export default function TutoringFaqs() {
  const { faqGroups } = tutoringPage;

  return (
    <section id="faqs" className="scroll-mt-24 py-16 tab:py-20 desk:py-[120px]">
      <Container>
        <div className="flex flex-col gap-10 desk:flex-row desk:items-start desk:gap-[90px]">
          <motion.div {...reveal()} className="flex flex-col gap-5 desk:sticky desk:top-28 desk:w-[38%]">
            <Eyebrow>Questions</Eyebrow>
            <SectionHeading size="md">
              Frequently <Highlight>asked questions</Highlight>.
            </SectionHeading>
            {/* This sentence names the groups rendered beside it, so it has to
                track `faqGroups` — it said "Lessons, pricing and getting
                started" while there was a pricing group. */}
            <p className="font-body text-[16px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
              Lessons and getting started. Anything not covered here, just ask. I&rsquo;d
              rather answer it before you book than after.
            </p>
            {/* No enquiry button here. It was the third `Enquire about lessons`
                → /contact on the page, and `CTA` renders immediately below with
                the same destination. The email link at the foot of the accordion
                column is the one out this section still offers. */}
          </motion.div>

          <motion.div {...reveal(0.1)} className="flex flex-col gap-10 tab:gap-12 desk:flex-1">
            {faqGroups.map((group) => (
              <div key={group.group} className="flex flex-col gap-4">
                <h3 className="font-heading text-[15px] font-bold tracking-[0.1em] text-[var(--color-brand)] uppercase">
                  {group.group}
                </h3>
                <Accordion items={group.items} defaultOpenIndex={null} />
              </div>
            ))}

            <p className="font-body text-[15px] font-medium text-[var(--color-ink-muted)]">
              Still unsure?{" "}
              <a
                href={`mailto:${business.email}`}
                className="font-semibold text-[var(--color-brand)] underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:decoration-[var(--color-brand)]"
              >
                Email me directly
              </a>
              .
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
