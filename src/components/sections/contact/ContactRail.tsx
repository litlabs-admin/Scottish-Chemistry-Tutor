import Image from "next/image";
import { business, contactPage, routes } from "@/lib/content";

/**
 * The sticky right rail: a small portrait next to the "I read every enquiry
 * personally" line (doc §2.4 — a face next to that claim measurably increases
 * form completion), the direct email as a pre-filled `mailto:`, and "What
 * happens next" as a compact vertical list.
 *
 * Server component — nothing here holds state, and `EnquiryForm` next to it is
 * the only part of the page that needs to be a client component.
 */
export default function ContactRail() {
  const { form, otherWays, whatHappensNext } = contactPage;
  const mailtoHref = `mailto:${business.email}?subject=${encodeURIComponent(otherWays.mailtoSubject)}`;

  return (
    <aside className="flex flex-col gap-10">
      <div className="flex items-start gap-4 rounded-[var(--radius-card)] border border-[var(--color-border)] p-6">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
          <Image
            src="/images/lisa-headshot.jpg"
            alt=""
            fill
            sizes="48px"
            className="object-cover object-[center_15%]"
          />
        </div>
        <p className="font-body text-[15px] leading-[1.5] font-medium text-[var(--color-ink-muted)]">
          {form.privacyNote}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="font-heading text-[19px] font-bold leading-[1.25] text-[var(--color-ink)]">
          {otherWays.heading}
        </h2>
        <p className="font-body text-[15px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
          {otherWays.body}
        </p>
        <a
          href={mailtoHref}
          className="font-heading text-[16px] font-bold text-[var(--color-brand)] underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:decoration-[var(--color-brand)]"
        >
          {business.email}
        </a>
      </div>

      <div className="flex flex-col gap-5">
        <h2 className="font-heading text-[19px] font-bold leading-[1.25] text-[var(--color-ink)]">
          {whatHappensNext.heading}
        </h2>
        <ol className="flex flex-col gap-4">
          {whatHappensNext.steps.map((step, i) => (
            <li key={step.title} className="flex gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-light)] font-heading text-[13px] font-bold text-[var(--color-brand)]"
              >
                {i + 1}
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="font-heading text-[15px] font-bold leading-[1.3] text-[var(--color-ink)]">
                  {step.title}
                </p>
                <p className="font-body text-[14px] leading-[1.5] font-medium text-[var(--color-ink-muted)]">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p className="font-body text-[13px] font-medium text-[var(--color-ink-muted)]">
        Read the{" "}
        <a href={routes.privacy} className="underline underline-offset-4 hover:text-[var(--color-brand)]">
          privacy policy
        </a>
        .
      </p>
    </aside>
  );
}
