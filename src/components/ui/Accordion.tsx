"use client";

import { useId, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";

/**
 * The click accordion, lifted out of `FAQ.tsx` so the homepage FAQ and the
 * Contact page's quick answers share one implementation.
 *
 * `md` is the default treatment: filled panels, large questions — used on the
 * homepage, Chemistry Tutoring, and Contact pages so the FAQ accordion reads
 * consistently across the site. `sm` (hairline rows, no fill) is available
 * for tighter contexts but currently unused.
 *
 * Panel ids come from `useId()`, not an index. `faq-panel-${i}` was unique only
 * because there was exactly one accordion on the site; a second one would have
 * silently produced duplicate ids and pointed every `aria-controls` at the first.
 *
 * `items` is `readonly` because the copy arrays in content.ts are `as const`.
 */
type AccordionItem = { question: string; answer: string };

const sizes = {
  md: {
    row: "rounded-[var(--radius-card)] bg-[var(--color-surface-alt)] px-5 py-5 tab:px-8 tab:py-6",
    question: "font-heading text-[17px] font-bold leading-[1.3] text-[var(--color-ink)] tab:text-[21px]",
    icon: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white",
    answer: "pt-4 font-[family-name:var(--font-reading)] text-[16px] leading-[1.65] font-normal text-[var(--color-ink-muted)]",
    gap: "gap-4",
  },
  sm: {
    row: "border-b border-[var(--color-border)] pb-4",
    question: "font-heading text-[16px] font-bold leading-[1.35] text-[var(--color-ink)]",
    icon: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-light)]",
    answer: "pt-3 font-[family-name:var(--font-reading)] text-[15px] leading-[1.65] font-normal text-[var(--color-ink-muted)]",
    gap: "gap-4",
  },
} as const;

export default function Accordion({
  items,
  defaultOpenIndex = null,
  size = "md",
  className = "",
}: {
  items: readonly AccordionItem[];
  defaultOpenIndex?: number | null;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const uid = useId();
  const s = sizes[size];

  return (
    <div className={`flex flex-col ${s.gap} ${className}`}>
      {items.map((item, i) => {
        const open = openIndex === i;
        const panelId = `${uid}-panel-${i}`;
        return (
          <div key={item.question} className={s.row}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-5 text-left"
              >
                <span className={s.question}>{item.question}</span>
                <motion.span
                  animate={{ rotate: open ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className={s.icon}
                >
                  <Plus className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={2.5} />
                </motion.span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className={s.answer}>{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
