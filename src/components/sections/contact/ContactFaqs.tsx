"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Accordion from "@/components/ui/Accordion";
import SectionHeading, { Eyebrow, Highlight } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { contactPage } from "@/lib/content";

/**
 * Four practical questions, distinct from the homepage's five and the full set
 * that will live on Chemistry Tutoring — doc §2.4 splits "how does it work"
 * from "how do I start", and this page only carries the latter.
 *
 * `size="sm"`: hairline rows, no fill. Four tinted blocks this close to the
 * form would compete with it for attention.
 */
export default function ContactFaqs() {
  return (
    <section className="py-14 tab:py-16 desk:py-20">
      <Container>
        <motion.div {...reveal()} className="mx-auto flex max-w-[680px] flex-col gap-6">
          <div className="flex flex-col gap-3 text-center">
            <Eyebrow className="mx-auto">Quick answers</Eyebrow>
            <SectionHeading align="center" size="sm">
              Before you <Highlight>send it</Highlight>.
            </SectionHeading>
          </div>

          <Accordion items={contactPage.faqs} size="sm" />
        </motion.div>
      </Container>
    </section>
  );
}
