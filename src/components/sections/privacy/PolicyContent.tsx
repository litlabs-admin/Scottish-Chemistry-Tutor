"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SectionHeading, { eyebrowClass } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { privacyPage, type PolicyBlock } from "@/lib/content";

/**
 * Sticky numbered table of contents beside numbered sections, each built from
 * typed content blocks (`p` / `list` / `rows` / `flag`) rather than raw prose,
 * so `[TODO client: …]` gaps render as a visually distinct note rather than
 * blending into the surrounding paragraphs.
 *
 * The sidebar switches in at `desk` (1200px), not `tab` (810px) — matching the
 * `desk:sticky desk:top-28` pattern already established by `FAQ.tsx` and the
 * contact page's rail, and because 810px is too tight for a 200px sidebar plus
 * a comfortable reading column.
 */
export default function PolicyContent() {
  return (
    <section className="pb-16 tab:pb-20 desk:pb-[100px]">
      <Container>
        <div className="mx-auto max-w-[960px]">
          <div className="grid gap-10 desk:grid-cols-[200px_1fr] desk:gap-16">
            <nav aria-label="Policy sections" className="hidden desk:block">
              <div className="desk:sticky desk:top-28">
                <p className="font-body text-[12px] font-bold tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">
                  On this page
                </p>
                <ol className="mt-4 flex flex-col gap-2.5">
                  {privacyPage.sections.map((section, i) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="font-[family-name:var(--font-reading)] text-[14px] leading-snug text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-brand)]"
                      >
                        {String(i + 1).padStart(2, "0")}. {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <div className="flex flex-col">
              {privacyPage.sections.map((section, i) => (
                <motion.div
                  key={section.id}
                  id={section.id}
                  {...reveal()}
                  className={`scroll-mt-24 ${
                    i > 0 ? "mt-12 border-t border-[var(--color-border)] pt-12" : ""
                  }`}
                >
                  <span className={eyebrowClass}>{String(i + 1).padStart(2, "0")}</span>
                  <SectionHeading as="h2" size="sm" className="mt-2">
                    {section.heading}
                  </SectionHeading>
                  <div
                    className={`mt-4 flex flex-col gap-4 ${
                      section.variant === "card"
                        ? "rounded-[var(--radius-card-sm)] border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-5 tab:p-6"
                        : ""
                    }`}
                  >
                    {section.blocks.map((block, j) => (
                      <PolicyBlockView key={j} block={block} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function PolicyBlockView({ block }: { block: PolicyBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className="font-[family-name:var(--font-reading)] text-[16px] leading-[1.7] font-normal text-[var(--color-ink-muted)]">
          {block.text}
        </p>
      );

    case "list":
      return (
        <ul className="flex flex-col gap-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand)]"
              />
              <span className="font-[family-name:var(--font-reading)] text-[16px] leading-[1.7] font-normal text-[var(--color-ink-muted)]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      );

    case "rows":
      return (
        <div className="overflow-hidden rounded-[var(--radius-card-sm)] border border-[var(--color-border)]">
          {block.rows.map((row, i) => (
            <div
              key={row.left}
              className={`grid gap-2 px-5 py-3.5 tab:grid-cols-2 tab:items-center ${
                i > 0 ? "border-t border-[var(--color-border)] " : ""
              }${i % 2 === 1 ? "bg-[var(--color-surface-alt)]" : ""}`}
            >
              <span className="font-[family-name:var(--font-reading)] text-[15px] text-[var(--color-ink)]">
                {row.left}
              </span>
              <span className="font-body text-[12px] font-bold tracking-[0.06em] text-[var(--color-brand)] uppercase tab:text-right">
                {row.right}
              </span>
            </div>
          ))}
        </div>
      );

    case "flag":
      return (
        <div className="rounded-[var(--radius-card-sm)] border border-[var(--color-border)] bg-[var(--color-accent-cream)] px-4 py-3.5">
          <p className="font-body text-[11px] font-bold tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">
            Note to client
          </p>
          <p className="mt-1.5 font-[family-name:var(--font-reading)] text-[15px] leading-[1.6] font-normal italic text-[var(--color-ink)]">
            {block.text}
          </p>
        </div>
      );

    default:
      return null;
  }
}
