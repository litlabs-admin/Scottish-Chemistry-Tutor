"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading, { Eyebrow, Highlight } from "@/components/ui/SectionHeading";
import { reveal, revealImage } from "@/lib/motion";
import { aboutPreview, credibilityStrip } from "@/lib/content";

/**
 * The split-feature block: portrait left with a stat card overlapping it, prose
 * and paired numbers right.
 *
 * Two changes carry most of the weight here. The stat pair gives the column a
 * second altitude to read at (the previous version was one unbroken wall of
 * prose) and the column now ends on a real button instead of an underlined
 * text link, which is where the section's only conversion opportunity sits.
 */
export default function AboutPreview() {
  // The two "N years" facts read as a pair; the qualifications are already
  // covered by the credential card overlapping the photo.
  const stats = credibilityStrip.slice(0, 2);

  return (
    <section id="about" className="scroll-mt-24 py-16 tab:py-20 desk:py-[120px]">
      <Container>
        <div className="flex flex-col gap-10 desk:flex-row desk:items-center desk:gap-[90px]">
          <motion.div {...revealImage()} className="relative desk:w-[44%] desk:shrink-0">
            <div className="relative h-[360px] w-full overflow-hidden rounded-[var(--radius-card)] tab:h-[460px] desk:aspect-[0.85] desk:h-auto">
              <Image
                src="/images/lisa-headshot.jpg"
                alt="Lisa McCulloch, Scottish Chemistry Tutor"
                fill
                sizes="(min-width: 1200px) 500px, 90vw"
                className="object-cover object-[center_15%]"
              />
            </div>

            <div className="absolute bottom-4 left-1/2 w-[200px] -translate-x-1/2 rounded-[var(--radius-card)] bg-white p-4 text-center tab:bottom-6">
              <p className="font-heading text-[16px] font-bold italic leading-[1.15] text-[var(--color-ink)]">
                {aboutPreview.credential.name}
              </p>
              <p className="mt-2 border-t border-[var(--color-border)] pt-2 font-heading text-[11px] font-bold leading-[1.15] text-[var(--color-brand)]">
                {aboutPreview.credential.headline}
              </p>
              <p className="mt-0.5 font-body text-[10.5px] font-medium text-[var(--color-ink-muted)]">
                {aboutPreview.credential.caption}
              </p>
            </div>
          </motion.div>

          <motion.div {...reveal(0.1)} className="flex flex-col gap-8 desk:flex-1">
            <div className="flex flex-col gap-5">
              <Eyebrow>Who you&rsquo;d be working with</Eyebrow>
              <SectionHeading size="md">
                Hello, I&rsquo;m <Highlight>Lisa</Highlight>.
              </SectionHeading>
              <div className="flex max-w-[560px] flex-col gap-4 font-[family-name:var(--font-reading)] text-[17px] leading-[1.7] font-normal text-[var(--color-ink-muted)]">
                <p>{aboutPreview.paragraph}</p>
                <p>{aboutPreview.paragraph2}</p>
              </div>
            </div>

            <dl className="grid grid-cols-1 gap-6 border-t border-[var(--color-border)] pt-8 tab:grid-cols-2">
              {stats.map((item) => (
                <div key={item.stat} className="flex flex-col gap-1.5">
                  <dt className="font-heading text-[32px] font-bold leading-[1.1] text-[var(--color-ink)]">
                    {item.stat}
                  </dt>
                  <dd className="font-body text-[15px] leading-[1.45] font-medium text-[var(--color-ink-muted)]">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Now that a full About page exists, this preview should lead
                there rather than compete with the page's own "Enquire". */}
            <Button href={aboutPreview.cta.href} variant="secondary" className="w-fit">
              {aboutPreview.cta.label}
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
