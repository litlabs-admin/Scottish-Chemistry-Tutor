import Link from "next/link";
import type { ReactNode } from "react";

/**
 * The one pill button.
 *
 * Metrics are the reference design's exactly: 15px top / 24px side / 14px
 * bottom padding (the asymmetry optically centres Cabinet Grotesk's cap
 * height) on a 30px radius, with a 1px border that matches the fill so the
 * primary and secondary variants share an identical box.
 *
 * Previously this markup was hand-copied into Header, Hero (twice), Footer and
 * CTA, which is how the five copies drifted apart on padding and text size —
 * exactly the failure mode a `type="submit"` sibling component would repeat.
 * `AsLink` and `AsAction` share every visual prop; only the underlying element
 * differs, so it stays one component with a discriminated union.
 *
 * ⚠️ Deliberately has no `useFormStatus()` for pending state. That hook only
 * works inside a `<form>` and would force this file to `"use client"`, which
 * would break `Footer.tsx` — a server component that renders this button.
 * Pending state belongs to the form (`useActionState`'s third return value),
 * passed down as the existing `disabled` prop.
 */
type Variant = "primary" | "secondary" | "inverted" | "tertiary";
type Size = "sm" | "md";

type Common = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
};

type AsLink = Common & { href: string; type?: never; disabled?: never };
type AsAction = Common & { href?: never; type: "button" | "submit"; disabled?: boolean };

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-pill)] border font-heading font-bold whitespace-nowrap transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "border-[var(--color-brand)] bg-[var(--color-brand)] text-white hover:border-[var(--color-brand-dark)] hover:bg-[var(--color-brand-dark)]",
  secondary:
    "border-[var(--color-border)] bg-transparent text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]",
  // For use on the brand-blue CTA panel.
  inverted: "border-white bg-white text-[var(--color-ink)] hover:bg-white/90",
  // Link-weight action that still reads as a button target.
  tertiary:
    "border-transparent bg-[var(--color-brand-light)] text-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "px-5 pt-[12px] pb-[11px] text-[15px]",
  md: "px-6 pt-[15px] pb-[14px] text-[16px]",
};

export default function Button(props: AsLink | AsAction) {
  const { children, variant = "primary", size = "md", className = "", onClick } = props;
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (!props.href) {
    return (
      <button type={props.type} disabled={props.disabled} onClick={onClick} className={cls}>
        {children}
      </button>
    );
  }

  const { href } = props;

  // mailto:/tel: and other non-route targets must not go through next/link.
  if (/^(mailto:|tel:|https?:)/.test(href)) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} onClick={onClick}>
      {children}
    </Link>
  );
}
