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
 * Accordion left at the default `md` size (filled panels) to match the FAQ
 * treatment used on the homepage and Chemistry Tutoring page.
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

          <Accordion items={contactPage.faqs} />
        </motion.div>
      </Container>
    </section>
  );
}
