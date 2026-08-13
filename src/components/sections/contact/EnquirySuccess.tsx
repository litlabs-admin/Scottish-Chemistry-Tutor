import { CheckCircle2 } from "lucide-react";
import { contactPage } from "@/lib/content";

/**
 * Replaces the form in place on success — a real page state, not a toast,
 * per doc §2.4. Restates the submitted name and repeats the fallback email.
 * Since hCaptcha requires JavaScript, this state is only ever reached via the
 * client action now — there is no working no-JS native-POST path.
 *
 * `ref` is a plain prop here (React 19 function components accept `ref`
 * without `forwardRef`), so the client `EnquiryForm` above it can move focus to
 * the heading without this file needing `"use client"` itself.
 */
export default function EnquirySuccess({
  name,
  ref,
}: {
  name: string;
  ref?: React.Ref<HTMLHeadingElement>;
}) {
  const { success } = contactPage.form;
  const firstName = name.trim().split(/\s+/)[0] || "there";

  return (
    <div className="flex flex-col items-start gap-4 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-7 tab:p-9">
      <CheckCircle2 className="h-9 w-9 text-[var(--color-brand)]" strokeWidth={1.75} aria-hidden="true" />

      <h2
        ref={ref}
        tabIndex={-1}
        className="font-heading text-[24px] font-bold leading-[1.2] text-[var(--color-ink)] tab:text-[28px]"
      >
        {success.heading}
      </h2>

      <p className="font-body text-[16px] leading-[1.6] font-medium text-[var(--color-ink-muted)]">
        Thanks, {firstName}. {success.body}
      </p>
    </div>
  );
}
