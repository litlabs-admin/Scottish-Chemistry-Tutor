"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import { TextInput, Textarea, Select, Checkbox, PhoneInput } from "@/components/ui/FormField";
import HCaptchaField from "@/components/ui/HCaptchaField";
import { reveal } from "@/lib/motion";
import { contactPage, business } from "@/lib/content";
import {
  PUPIL_LEVELS,
  SUPPORT_TYPES,
  START_TIMES,
  HONEYPOT_FIELD,
  FIELD_LABELS,
  MOBILE_COUNTRIES,
  DEFAULT_MOBILE_COUNTRY,
  initialEnquiryState,
  validateField,
  type EnquiryField,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { submitEnquiry } from "@/app/contact/actions";
import EnquirySuccess from "./EnquirySuccess";

/**
 * Blur-time and submit-time validation share `validateField` from lib/enquiry,
 * so the two can never disagree about what counts as valid.
 *
 * Server errors take priority over client ones for a field until the user
 * edits that field again (`dismissed`), at which point the live client check
 * takes over — the point being a corrected field's error disappears the moment
 * it's fixed, not only after the next full submit.
 */
export default function EnquiryForm() {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialEnquiryState);
  const [clientErrors, setClientErrors] = useState<EnquiryErrors>({});
  const [dismissed, setDismissed] = useState<Set<EnquiryField>>(new Set());
  const [mobileCountry, setMobileCountry] = useState<string>(DEFAULT_MOBILE_COUNTRY);
  const mobileRef = useRef<HTMLInputElement>(null);

  const summaryRef = useRef<HTMLDivElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (state.status === "invalid") {
      summaryRef.current?.focus();
    } else if (state.status === "success") {
      successHeadingRef.current?.focus();
      successHeadingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [state]);

  // After a failed submit the form re-renders from `serverValues`; the country
  // is the one controlled field, so it's carried over here, during render, the
  // same way Header resets its drawer on navigation.
  const [lastState, setLastState] = useState(state);
  if (lastState !== state) {
    setLastState(state);
    if ((state.status === "invalid" || state.status === "error") && state.values.mobileCountry) {
      setMobileCountry(state.values.mobileCountry);
    }
  }

  if (state.status === "success") {
    return <EnquirySuccess name={state.name} ref={successHeadingRef} />;
  }

  const serverErrors = state.status === "invalid" ? state.errors : {};
  const serverValues = state.status === "invalid" || state.status === "error" ? state.values : undefined;

  function errorFor(field: EnquiryField): string | undefined {
    if (!dismissed.has(field) && serverErrors[field]) return serverErrors[field];
    return clientErrors[field];
  }

  function handleBlur(field: EnquiryField, value: string | boolean) {
    const message = validateField(field, value, { mobileCountry });
    setClientErrors((prev) => ({ ...prev, [field]: message }));
  }

  function handleChange(field: EnquiryField, value: string | boolean) {
    if (!dismissed.has(field)) {
      setDismissed((prev) => new Set(prev).add(field));
    }
    // Live-clear once an error is already showing, rather than making the user
    // wait for the next blur to see it go away.
    if (clientErrors[field] || serverErrors[field]) {
      const message = validateField(field, value, { mobileCountry });
      setClientErrors((prev) => ({ ...prev, [field]: message }));
    }
  }

  /** A number that was wrong for the old country may be right for the new one, and vice versa. */
  function handleMobileCountryChange(iso: string) {
    setMobileCountry(iso);
    const number = mobileRef.current?.value ?? "";
    if (number.trim()) {
      setDismissed((prev) => new Set(prev).add("mobile"));
      setClientErrors((prev) => ({ ...prev, mobile: validateField("mobile", number, { mobileCountry: iso }) }));
    }
  }

  function handleCaptchaSolvedChange(solved: boolean) {
    setDismissed((prev) => new Set(prev).add("captcha"));
    setClientErrors((prev) => ({
      ...prev,
      captcha: solved ? undefined : contactPage.form.captchaError,
    }));
  }

  const invalidFields = (Object.keys(serverErrors) as EnquiryField[]).filter(
    (f) => !dismissed.has(f) && serverErrors[f],
  );

  return (
    <form action={formAction} noValidate className="flex flex-col gap-10">
      <h2 className="font-heading text-[22px] font-bold leading-[1.2] text-[var(--color-ink)] tab:text-[26px]">
        {contactPage.form.heading}
      </h2>

      {/* Honeypot: off-screen via absolute positioning, not display:none, which
          some bots skip. Neutral name, no autofill, invisible to assistive tech. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={HONEYPOT_FIELD}>Leave this field blank</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "invalid" && invalidFields.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="flex flex-col gap-2 rounded-[var(--radius-card-sm)] border border-[var(--color-danger)]/30 bg-[var(--color-danger-bg)] p-5"
        >
          <p className="font-heading text-[15px] font-bold text-[var(--color-danger)]">
            Please fix the following before sending:
          </p>
          <ul className="flex flex-col gap-1">
            {invalidFields.map((field) => (
              <li key={field}>
                <a
                  href={`#field-${field}`}
                  className="font-body text-[14px] font-semibold text-[var(--color-danger)] underline underline-offset-2"
                >
                  {FIELD_LABELS[field]}: {serverErrors[field]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {state.status === "error" && (
        <div role="alert" className="rounded-[var(--radius-card-sm)] bg-[var(--color-danger-bg)] p-5">
          <p className="font-body text-[15px] font-semibold text-[var(--color-danger)]">
            {state.message}
          </p>
        </div>
      )}

      <fieldset className="flex flex-col gap-6">
        <legend className="mb-1 font-heading text-[13px] font-bold tracking-[0.1em] text-[var(--color-brand)] uppercase">
          {contactPage.form.groups.pupil}
        </legend>

        <TextInput
          id="field-name"
          name="name"
          label={FIELD_LABELS.name}
          placeholder="Parent/guardian name, or the pupil's name if enquiring directly"
          required
          defaultValue={serverValues?.name}
          error={errorFor("name")}
          onBlur={(e) => handleBlur("name", e.target.value)}
          onChange={(e) => handleChange("name", e.target.value)}
        />

        <TextInput
          id="field-email"
          name="email"
          type="email"
          inputMode="email"
          label={FIELD_LABELS.email}
          placeholder="Where should I reply?"
          required
          defaultValue={serverValues?.email}
          error={errorFor("email")}
          onBlur={(e) => handleBlur("email", e.target.value)}
          onChange={(e) => handleChange("email", e.target.value)}
        />

        <PhoneInput
          ref={mobileRef}
          id="field-mobile"
          name="mobile"
          countryName="mobileCountry"
          country={mobileCountry}
          countries={MOBILE_COUNTRIES}
          onCountryChange={handleMobileCountryChange}
          label={FIELD_LABELS.mobile}
          placeholder={mobileCountry === "GB" ? "07700 900123" : "Mobile number"}
          hint={contactPage.form.mobileHint}
          optional
          defaultValue={serverValues?.mobile}
          error={errorFor("mobile") ?? errorFor("mobileCountry")}
          onBlur={(e) => handleBlur("mobile", e.target.value)}
          onChange={(e) => handleChange("mobile", e.target.value)}
        />

        <Select
          id="field-level"
          name="level"
          label={FIELD_LABELS.level}
          placeholder="Choose a level"
          optional
          options={PUPIL_LEVELS}
          defaultValue={serverValues?.level}
          error={errorFor("level")}
          onChange={(value) => {
            handleChange("level", value);
            handleBlur("level", value);
          }}
        />

        <Select
          id="field-supportType"
          name="supportType"
          label={FIELD_LABELS.supportType}
          placeholder="Choose the type of support"
          optional
          options={SUPPORT_TYPES}
          defaultValue={serverValues?.supportType}
          error={errorFor("supportType")}
          onChange={(value) => {
            handleChange("supportType", value);
            handleBlur("supportType", value);
          }}
        />
      </fieldset>

      <fieldset className="flex flex-col gap-6">
        <legend className="mb-1 font-heading text-[13px] font-bold tracking-[0.1em] text-[var(--color-brand)] uppercase">
          {contactPage.form.groups.needs}
        </legend>

        <Textarea
          id="field-helpWith"
          name="helpWith"
          label={FIELD_LABELS.helpWith}
          hint="Topics, areas of difficulty, upcoming assessments or goals. As much or as little as you like."
          optional
          defaultValue={serverValues?.helpWith}
          error={errorFor("helpWith")}
          onBlur={(e) => handleBlur("helpWith", e.target.value)}
        />

        <Textarea
          id="field-preferredTimes"
          name="preferredTimes"
          label={FIELD_LABELS.preferredTimes}
          hint="Any preferred days or times, and general availability."
          optional
          rows={2}
          defaultValue={serverValues?.preferredTimes}
          error={errorFor("preferredTimes")}
          onBlur={(e) => handleBlur("preferredTimes", e.target.value)}
        />

        <Select
          id="field-startWhen"
          name="startWhen"
          label={FIELD_LABELS.startWhen}
          placeholder="Choose a timeframe"
          optional
          options={START_TIMES}
          defaultValue={serverValues?.startWhen}
          error={errorFor("startWhen")}
          onChange={(value) => {
            handleChange("startWhen", value);
            handleBlur("startWhen", value);
          }}
        />

        <Textarea
          id="field-anythingElse"
          name="anythingElse"
          label={FIELD_LABELS.anythingElse}
          hint="Learning needs, confidence issues, previous exam results, project deadlines. Anything that would help me understand the pupil."
          optional
          defaultValue={serverValues?.anythingElse}
          error={errorFor("anythingElse")}
          onBlur={(e) => handleBlur("anythingElse", e.target.value)}
        />
      </fieldset>

      <Checkbox
        id="field-consent"
        name="consent"
        label={contactPage.form.consentLabel}
        required
        defaultChecked={false}
        error={errorFor("consent")}
        onChange={(e) => handleChange("consent", e.target.checked)}
      />

      <HCaptchaField error={errorFor("captcha")} onSolvedChange={handleCaptchaSolvedChange} />

      <noscript>
        <p className="font-body text-[14px] font-medium text-[var(--color-ink-muted)]">
          This form needs JavaScript to verify you&apos;re not a robot. Please email me directly
          at{" "}
          <a href={`mailto:${business.email}`} className="underline underline-offset-2">
            {business.email}
          </a>{" "}
          instead.
        </p>
      </noscript>

      <motion.div {...reveal()} className="flex flex-col items-start gap-3">
        <Button type="submit" disabled={pending} className="w-full tab:w-auto">
          {pending ? contactPage.form.pendingLabel : contactPage.form.submitLabel}
        </Button>
        <p className="font-body text-[14px] font-medium text-[var(--color-ink-muted)]">
          {contactPage.form.microcopy}
        </p>
      </motion.div>
    </form>
  );
}
