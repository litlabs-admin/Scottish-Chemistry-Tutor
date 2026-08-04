import { Quote, GraduationCap, Users } from "lucide-react";

/**
 * One review. Lifted out of `Testimonials.tsx` so the homepage carousel and the
 * About page's testimonial wall render the same object rather than two copies
 * that drift.
 *
 * Deliberately not a client component: it holds no state, so the wall's cards
 * render on the server even though their expander parent doesn't.
 *
 * `hover` is off in the wall. The lift is a transform, and transforms on
 * `break-inside-avoid` children inside a CSS multi-column container fragment in
 * some engines; a wall of quotes also isn't clickable, so the affordance would
 * be promising something that isn't there.
 */
export default function TestimonialCard({
  quote,
  attribution,
  type,
  pullLine,
  hover = true,
  className = "",
}: {
  quote: string;
  attribution: string;
  type: "parent" | "pupil";
  pullLine?: string;
  hover?: boolean;
  className?: string;
}) {
  const Icon = type === "pupil" ? GraduationCap : Users;

  return (
    <figure
      className={`relative flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 ${
        hover
          ? "transition duration-[var(--dur-base)] ease-[var(--ease-out)] hover:-translate-y-1 hover:border-[var(--color-brand)]/30 hover:shadow-[0_12px_32px_-12px_rgb(3_1_13/0.15)]"
          : ""
      } ${className}`}
    >
      {/* Watermark glyph, pinned to the corner. It used to be a 48px block at
          the top of the flow, which cost every card a row of height for pure
          decoration. */}
      <Quote
        className="pointer-events-none absolute top-5 right-5 h-7 w-7 text-[var(--color-brand)]/12"
        fill="currentColor"
        strokeWidth={0}
        aria-hidden="true"
      />

      {/* pr-8 keeps the first line clear of the glyph. */}
      <blockquote className="flex-1 pr-8 font-body text-[15px] leading-[1.6] font-medium text-[var(--color-ink)] tab:text-[16px]">
        {quote}
      </blockquote>

      {pullLine && (
        <p className="mt-4 border-l-2 border-[var(--color-brand)] pl-3.5 font-heading text-[14px] leading-[1.4] font-bold text-[var(--color-brand)]">
          &ldquo;{pullLine}&rdquo;
        </p>
      )}

      {/* An icon, not a photo. Doc §2.2 bans stock avatars of fake people on
          anonymised testimonials — it actively erodes the trust they exist for. */}
      <figcaption className="mt-5 flex items-center gap-3 border-t border-[var(--color-border)] pt-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-light)]">
          <Icon className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.75} />
        </span>
        <p className="font-heading text-[14px] leading-[1.35] font-bold text-[var(--color-ink)]">
          {attribution}
        </p>
      </figcaption>
    </figure>
  );
}
