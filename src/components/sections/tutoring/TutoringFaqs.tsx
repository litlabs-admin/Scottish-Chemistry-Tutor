"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { tutoringPage, business, routes } from "@/lib/content";

/**
 * Doc §2.3: "Thirteen ungrouped items is a wall." Grouped under the doc's own
 * sub-headings, all closed by default — unlike the homepage's five, which open
 * the first item, because this list is long enough that an opened item just
 * pushes the rest further down before the reader has chosen anything.
 */
export default function TutoringFaqs() {
  const { faqGroups } = tutoringPage;

  return (
    <section id="faqs" className="scroll-mt-24 bg-[var(--color-surface-alt)] py-16 tab:py-20 desk:py-[110px]">
      <Container>
        <motion.div {...reveal()} className="mb-10 flex max-w-[620px] flex-col gap-4 tab:mb-14">
          <Eyebrow>Questions</Eyebrow>
          <SectionHeading size="md">
            Frequently <Highlight>asked questions</Highlight>.
          </SectionHeading>
        </motion.div>

        <div className="mx-auto flex max-w-[760px] flex-col gap-10 tab:gap-12">
          {faqGroups.map((group, i) => (
            <motion.div key={group.group} {...reveal(0.05 * i)} className="flex flex-col gap-4">
              <h3 className="font-heading text-[15px] font-bold tracking-[0.1em] text-[var(--color-brand)] uppercase">
                {group.group}
              </h3>
              <Accordion items={group.items} defaultOpenIndex={null} />
            </motion.div>
          ))}

          <motion.p
            {...reveal(0.2)}
            className="font-body text-[15px] font-medium text-[var(--color-ink-muted)]"
          >
            Still unsure?{" "}
            <a
              href={`mailto:${business.email}`}
              className="font-semibold text-[var(--color-brand)] underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:decoration-[var(--color-brand)]"
            >
              Email me directly
            </a>
            .
          </motion.p>

          <motion.div {...reveal(0.25)}>
            <Button href={routes.contact} className="w-full tab:w-auto">
              Enquire about lessons
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
