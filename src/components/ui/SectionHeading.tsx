import type { ReactNode } from "react";

/**
 * The site's H2. One preset, three sizes. Previously `Problem` and `CTA` each
 * hand-rolled their own scale, leaving three competing H2 ramps (64 / 38 / 54px
 * max) fighting each other down the page.
 *
 * `lg` is the reference design's section heading: 32 → 50 → 64px. `md` is for
 * editorial blocks that sit inside a narrow measure, `sm` for panel headings.
 * Callers supply a <Highlight> span for the brand-blue phrase.
 */
type Size = "sm" | "md" | "lg";

const sizes: Record<Size, string> = {
  lg: "text-[32px] leading-[1.12] tab:text-[50px] desk:text-[64px]",
  md: "text-[30px] leading-[1.18] tab:text-[40px] desk:text-[48px]",
  sm: "text-[26px] leading-[1.2] tab:text-[32px]",
};

export default function SectionHeading({
  children,
  align = "left",
  size = "lg",
  as: Tag = "h2",
  className = "",
}: {
  children: ReactNode;
  align?: "left" | "center";
  size?: Size;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag
      className={`font-heading font-bold tracking-tight text-[var(--color-ink)] ${sizes[size]} ${
        align === "center" ? "text-center" : "text-left"
      } ${className}`}
    >
      {children}
    </Tag>
  );
}

export function Highlight({ children }: { children: ReactNode }) {
  return <span className="text-[var(--color-brand)]">{children}</span>;
}

/**
 * The small label above a section heading.
 *
 * This was a bordered pill. The chrome made it the loudest object in every title
 * block — a filled, outlined chip announcing itself above the thing it was only
 * supposed to label — and it did not survive a tinted background, so three call
 * sites were passing `bg-white` purely to stay legible. Dropping the box and
 * carrying the emphasis typographically instead fixes both: it now reads as an
 * index entry rather than a badge, and it works on any surface.
 *
 * 13px rather than 14: uppercase reads optically larger at the same size.
 * `inline-flex items-center gap-2` is retained deliberately — Testimonials puts
 * a star row before its text and the hero puts a status dot.
 *
 * Exported as a bare class string as well as a component so the hero can put the
 * same treatment on a `motion.p` without wrapping it in another element.
 */
export const eyebrowClass =
  "inline-flex w-fit items-center gap-2 font-body text-[13px] font-bold tracking-[0.1em] text-[var(--color-brand)] uppercase";

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={`${eyebrowClass} ${className}`}>{children}</span>;
}
