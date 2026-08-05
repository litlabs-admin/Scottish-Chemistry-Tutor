"use client";

import { motion } from "motion/react";
import { Check, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { tutoringPage } from "@/lib/content";

/**
 * Doc §2.3: a visually distinct, tinted full-width band with its own eyebrow,
 * so it reads as a separate service rather than a subsection of the levels
 * above it. The integrity callout is a bordered, tinted box — prominent, not
 * buried as fine print — and states the policy positively rather than as a
 * disclaimer, per doc line 940.
 */
export default function ProjectSupport() {
  const { projectSupport: ps } = tutoringPage;

  return (
    <section
      id="project-support"
      className="scroll-mt-24 bg-[var(--color-brand-light)] py-16 tab:py-20 desk:py-[110px]"
    >
      <Container>
        <motion.div {...reveal()} className="mx-auto flex max-w-[720px] flex-col gap-4">
          <Eyebrow className="mx-auto">{ps.eyebrow}</Eyebrow>
          <SectionHeading size="md">
            Advanced Higher project <Highlight>support</Highlight>.
          </SectionHeading>
          <p className="font-body text-[17px] leading-[1.5] font-semibold text-[var(--color-ink)] tab:text-[18px]">
            {ps.subtitle}
          </p>
          <p className="mt-2 font-[family-name:var(--font-reading)] text-[16px] leading-[1.7] font-normal text-[var(--color-ink-muted)] tab:text-[17px]">
            {ps.body}
          </p>
        </motion.div>

        <motion.div
          {...reveal(0.1)}
          className="mx-auto mt-10 grid max-w-[900px] grid-cols-1 gap-10 tab:grid-cols-2 tab:gap-14"
        >
          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-[18px] font-bold leading-[1.25] text-[var(--color-ink)]">
              {ps.includesHeading}
            </h3>
            <ul className="flex flex-col gap-3">
              {ps.includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white"
                  >
                    <Check className="h-3.5 w-3.5 text-[var(--color-brand)]" strokeWidth={3} />
                  </span>
                  <span className="font-body text-[15px] leading-[1.5] font-medium text-[var(--color-ink)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-[18px] font-bold leading-[1.25] text-[var(--color-ink)]">
              {ps.howItWorksHeading}
            </h3>
            <div className="flex flex-col gap-3.5 font-body text-[15px] leading-[1.6] font-medium text-[var(--color-ink-muted)]">
              {ps.howItWorks.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          {...reveal(0.15)}
          className="mx-auto mt-10 flex max-w-[720px] items-start gap-4 rounded-[var(--radius-card)] border border-[var(--color-brand)]/25 bg-white p-6 tab:p-7"
        >
          <ShieldCheck
            className="h-6 w-6 shrink-0 text-[var(--color-brand)]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <div className="flex flex-col gap-1.5">
            <p className="font-heading text-[17px] font-bold leading-[1.3] text-[var(--color-ink)]">
              {ps.integrity.heading}
            </p>
            <p className="font-body text-[15px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
              {ps.integrity.body}
            </p>
          </div>
        </motion.div>

        <motion.div
          {...reveal(0.2)}
          className="mx-auto mt-10 flex max-w-[720px] flex-col items-start gap-4 tab:flex-row tab:items-center tab:justify-between"
        >
          <p className="font-body text-[14px] font-medium text-[var(--color-ink-muted)]">
            <span className="font-bold text-[var(--color-ink)]">{ps.whatToInclude.heading}:</span>{" "}
            {ps.whatToInclude.body}
          </p>
          <Button href={ps.cta.href} className="w-full shrink-0 tab:w-auto">
            {ps.cta.label}
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
