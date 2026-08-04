"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FlaskConical, Award, Sparkles, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading, { Highlight, Eyebrow } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { services, business } from "@/lib/content";

const icons: Record<string, LucideIcon> = {
  flask: FlaskConical,
  award: Award,
  sparkles: Sparkles,
};

/** One accent per offer, in the same order the levels use. */
const headerAccents = [
  "var(--color-accent-sky)",
  "var(--color-accent-peach)",
  "var(--color-accent-cream)",
];

/**
 * The three ways to work together.
 *
 * Restructured to the reference design's course-card anatomy: a tinted header
 * block carrying the icon and price, the body, then an author row. The price
 * moving into the header is the substantive change; it was previously buried
 * under a divider at the bottom, below the fold of the card, which is the last
 * place someone comparing three options looks.
 */
export default function Services() {
  return (
    <section className="bg-[var(--color-surface-alt)] py-16 tab:py-20 desk:py-[120px]">
      <Container>
        <motion.div
          {...reveal()}
          className="mb-10 flex flex-col gap-5 tab:mb-[60px] tab:max-w-[720px]"
        >
          <Eyebrow>How it works</Eyebrow>
          <SectionHeading>
            Three ways to work <Highlight>together</Highlight>.
          </SectionHeading>
          <p className="font-body text-[17px] leading-[1.55] font-medium text-[var(--color-ink-muted)] tab:text-[18px]">
            Most pupils come for regular weekly lessons through the year. Some need something more
            specific.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 tab:grid-cols-2 desk:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <motion.article
                key={service.name}
                {...reveal(i * 0.1)}
                className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-white transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] hover:-translate-y-1"
              >
                <div
                  className="flex items-center justify-between gap-4 p-6"
                  style={{ backgroundColor: headerAccents[i] }}
                >
                  <span className="flex h-[54px] w-[54px] items-center justify-center rounded-[var(--radius-card-sm)] bg-white">
                    <Icon className="h-6 w-6 text-[var(--color-brand)]" strokeWidth={1.75} />
                  </span>
                  <span className="rounded-[var(--radius-pill)] bg-white px-4 py-2 font-heading text-[15px] font-bold whitespace-nowrap text-[var(--color-brand)]">
                    {service.price}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 className="font-heading text-[22px] font-bold leading-[1.2] text-[var(--color-ink)]">
                    {service.name}
                  </h3>
                  <p className="flex-1 font-body text-[16px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
                    {service.description}
                  </p>

                  {"note" in service && service.note && (
                    <p className="font-body text-[13px] leading-[1.45] font-medium text-[var(--color-ink-muted)] italic">
                      {service.note}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[var(--radius-tag)] bg-[var(--color-surface-alt)] px-2.5 py-1.5 font-body text-[13px] font-semibold text-[var(--color-ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-2 flex items-center gap-3 border-t border-[var(--color-border)] pt-5">
                    <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
                      <Image
                        src="/images/lisa-headshot.jpg"
                        alt=""
                        fill
                        sizes="36px"
                        className="object-cover object-[center_15%]"
                      />
                    </span>
                    <p className="font-body text-[14px] font-semibold text-[var(--color-ink)]">
                      Taught by {business.tutorName}
                    </p>
                  </div>

                  <Button href={service.cta.href} variant="tertiary" size="sm" className="mt-1 w-fit">
                    {service.cta.label}
                  </Button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
