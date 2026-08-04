"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { aboutPage } from "@/lib/content";

/**
 * The one section on the site where the reader should slow down, so: a single
 * ~620px measure, Inter, and generous leading.
 *
 * The pull-quote duplicates a sentence from the third paragraph — standard
 * editorial practice, and doc §2.2 names this as the most differentiating line
 * on the site. It is `aria-hidden` so a screen reader doesn't read the same
 * sentence twice.
 */
export default function AboutStory() {
  const { story } = aboutPage;
  const [first, second, third] = story.paragraphs;

  return (
    <section className="bg-[var(--color-surface-alt)] py-16 tab:py-20 desk:py-[110px]">
      <Container>
        <motion.div {...reveal()} className="mx-auto flex max-w-[620px] flex-col gap-5">
          <Eyebrow>{story.eyebrow}</Eyebrow>
          <SectionHeading size="md">
            Why <Highlight>chemistry only</Highlight>.
          </SectionHeading>

          <div className="mt-2 flex flex-col gap-5 font-[family-name:var(--font-reading)] text-[17px] leading-[1.75] font-normal text-[var(--color-ink-muted)] tab:text-[18px]">
            <p>{first}</p>
            <p>{second}</p>
          </div>
        </motion.div>

        <motion.blockquote
          {...reveal(0.1)}
          aria-hidden="true"
          className="mx-auto my-10 max-w-[680px] border-l-2 border-[var(--color-brand)] pl-6 font-heading text-[24px] leading-[1.3] font-bold text-balance text-[var(--color-brand)] tab:my-12 tab:pl-8 tab:text-[32px]"
        >
          &ldquo;{story.pullQuote}&rdquo;
        </motion.blockquote>

        <motion.div
          {...reveal(0.1)}
          className="mx-auto max-w-[620px] font-[family-name:var(--font-reading)] text-[17px] leading-[1.75] font-normal text-[var(--color-ink-muted)] tab:text-[18px]"
        >
          <p>{third}</p>
        </motion.div>
      </Container>
    </section>
  );
}
