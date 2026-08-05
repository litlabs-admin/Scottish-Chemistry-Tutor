"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading, { Eyebrow } from "@/components/ui/SectionHeading";
import WordScrollReveal from "@/components/ui/WordScrollReveal";
import { reveal } from "@/lib/motion";
import { tutoringPage } from "@/lib/content";

/**
 * "Who I support" `#levels`. Doc §2.3: four stacked full-width blocks rather
 * than cards — the copy here is a real paragraph per level, and a card would
 * force it down to a sentence. A subtle alternating tint is the only thing
 * separating one block from the next.
 */
export default function TutoringLevels() {
  const { levels } = tutoringPage;

  return (
    <section id="levels" className="scroll-mt-24 py-16 tab:py-20 desk:py-[110px]">
      <Container>
        {/* Centred, and the heading wipes in word by word on scroll — the same
            treatment `Problem` and `AboutStory` use for their title blocks. The
            block deliberately carries no `reveal()` of its own: the wipe *is*
            the entrance, and a y:30 transform on an ancestor would shift the
            rect `useScroll` measures the heading against. */}
        <div className="mx-auto mb-10 flex max-w-[680px] flex-col items-center gap-4 text-center tab:mb-14">
          <motion.div {...reveal()}>
            <Eyebrow>What I teach</Eyebrow>
          </motion.div>

          <SectionHeading size="md" align="center">
            <WordScrollReveal text={levels.heading} highlight={levels.highlight} />
          </SectionHeading>

          <motion.p
            {...reveal(0.1)}
            className="font-body text-[17px] leading-[1.55] font-medium text-[var(--color-ink-muted)] tab:text-[18px]"
          >
            {levels.intro}
          </motion.p>
        </div>

        <div className="flex flex-col">
          {levels.items.map((level, i) => (
            <motion.div
              key={level.name}
              {...reveal(0.05 * i)}
              className="border-t border-[var(--color-border)] py-8 tab:py-10"
              style={{ backgroundColor: i % 2 === 1 ? "var(--color-surface-alt)" : undefined }}
            >
              <div className={i % 2 === 1 ? "-mx-6 px-6 tab:-mx-10 tab:px-10" : ""}>
                <div className="flex flex-col gap-3 tab:flex-row tab:items-start tab:gap-10">
                  <h3 className="font-heading text-[24px] font-bold leading-[1.2] text-[var(--color-ink)] tab:w-[280px] tab:shrink-0 tab:text-[28px]">
                    {level.name}
                  </h3>
                  <div className="flex max-w-[640px] flex-col gap-3">
                    <p className="font-[family-name:var(--font-reading)] text-[16px] leading-[1.7] font-normal text-[var(--color-ink-muted)] tab:text-[17px]">
                      {level.body}
                    </p>
                    {"cta" in level && level.cta && (
                      <Link
                        href={level.cta.href}
                        className="group inline-flex w-fit items-center gap-2 font-heading text-[15px] font-bold text-[var(--color-brand)] transition-colors hover:text-[var(--color-brand-dark)]"
                      >
                        {level.cta.label.replace(" →", "")}
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:translate-x-1"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
