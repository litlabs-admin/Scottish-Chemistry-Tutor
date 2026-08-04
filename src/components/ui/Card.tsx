import type { ReactNode } from "react";

/**
 * Shared card shell: rounded-16px, 24px padding, matching the source design
 * exactly. That design is deliberately almost shadow-free: depth comes from a
 * flat accent fill plus a 1px border, never from elevation. `hover` therefore
 * lifts by translation rather than by growing a shadow.
 */
type Variant = "flat" | "outlined";

export default function Card({
  children,
  className = "",
  bg = "var(--color-surface)",
  variant = "flat",
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  /** Any colour token, usually one of the four accent families. */
  bg?: string;
  variant?: Variant;
  /** Adds the shared lift-on-hover interaction. */
  hover?: boolean;
}) {
  const border = variant === "outlined" ? "border border-[var(--color-border)]" : "";
  const hoverCls = hover
    ? "transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] hover:-translate-y-1"
    : "";

  return (
    <div
      className={`rounded-[var(--radius-card)] p-6 ${border} ${hoverCls} ${className}`}
      style={{ backgroundColor: bg }}
    >
      {children}
    </div>
  );
}
