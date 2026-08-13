/**
 * The enquiry form's shared contract: option lists, state shape and validation.
 * Imported by both the client component (blur-time checks) and the server
 * action (submit-time checks), so the two can never disagree about what counts
 * as a valid field.
 */

// Doc lines 678–691, verbatim.
export const PUPIL_LEVELS = [
  "BGE Science",
  "National 5 Chemistry",
  "Higher Chemistry",
  "Advanced Higher Chemistry",
  "Advanced Higher Chemistry Project Support",
] as const;

export const SUPPORT_TYPES = [
  "Regular weekly tutoring",
  "Short-term revision support",
  "Advanced Higher project support",
  "Assignment support",
  "Not sure yet",
] as const;

export const START_TIMES = [
  "As soon as possible",
  "Within the next few weeks",
  "For the 2026/27 academic year",
  "Closer to prelims",
  "Closer to exams",
  "Not sure yet",
] as const;

/**
 * Off-screen field bots fill and humans never see. A neutral name (not
 * "honeypot" or "leave-blank") so it doesn't stand out to anything scripted
 * enough to read labels.
 */
export const HONEYPOT_FIELD = "contact-preference";

/**
 * Web3Forms proxies hCaptcha on free plans: this shared sitekey and the
 * `h-captcha-response` field name are theirs, not ours — no hCaptcha account
 * needed, and Web3Forms holds the secret that verifies the token.
 */
export const HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";
export const HCAPTCHA_FIELD = "h-captcha-response";

export const TEXT_FIELDS = [
  "name",
  "email",
  "level",
  "supportType",
  "helpWith",
  "preferredTimes",
  "startWhen",
  "anythingElse",
] as const;

export type EnquiryTextField = (typeof TEXT_FIELDS)[number];
export type EnquiryField = EnquiryTextField | "consent" | "captcha";

/**
 * Shared by the client form and the server action's Web3Forms email body, so
 * the two can never disagree about what a field is called.
 */
export const FIELD_LABELS: Record<EnquiryField, string> = {
  name: "Name",
  email: "Email address",
  level: "Pupil's level",
  supportType: "Type of support needed",
  helpWith: "What would the pupil like help with?",
  preferredTimes: "Preferred lesson times",
  startWhen: "When are you hoping to start?",
  anythingElse: "Anything else I should know?",
  consent: "Consent",
  captcha: "Captcha",
};

export type EnquiryValues = Record<EnquiryTextField, string> & { consent: boolean };

export const emptyEnquiryValues: EnquiryValues = {
  name: "",
  email: "",
  level: "",
  supportType: "",
  helpWith: "",
  preferredTimes: "",
  startWhen: "",
  anythingElse: "",
  consent: false,
};

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: EnquiryErrors; values: EnquiryValues }
  | { status: "error"; message: string; values: EnquiryValues }
  | { status: "success"; name: string };

export const initialEnquiryState: EnquiryState = { status: "idle" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * One validator per field, called from both the blur handler and the server
 * action. Deliberately permissive on email — the real validation is the reply
 * arriving — and on the free-text boxes, which cap length rather than shape.
 */
export function validateField(name: EnquiryField, value: string | boolean): string | undefined {
  switch (name) {
    case "name": {
      const v = String(value).trim();
      if (!v) return "Please enter a name.";
      if (v.length < 2) return "That name looks too short.";
      if (v.length > 100) return "That name is too long.";
      return undefined;
    }
    case "email": {
      const v = String(value).trim();
      if (!v) return "Please enter an email address.";
      if (v.length > 254 || !EMAIL_RE.test(v)) return "Please enter a valid email address.";
      return undefined;
    }
    case "level":
      return withinOptions(value, PUPIL_LEVELS, "pupil level");
    case "supportType":
      return withinOptions(value, SUPPORT_TYPES, "type of support");
    case "startWhen":
      return withinOptions(value, START_TIMES, "start time");
    case "helpWith":
    case "preferredTimes":
    case "anythingElse":
      return String(value).length > 2000 ? "Please keep this under 2000 characters." : undefined;
    case "consent":
      return value === true ? undefined : "Please confirm you're happy for me to get in touch.";
    default:
      return undefined;
  }
}

/** Selects are optional, but a non-empty value must be one we actually offer — guards a tampered payload. */
function withinOptions(value: string | boolean, options: readonly string[], label: string) {
  const v = String(value);
  if (!v) return undefined;
  return options.includes(v) ? undefined : `Please choose a valid ${label}.`;
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  for (const field of TEXT_FIELDS) {
    const message = validateField(field, values[field]);
    if (message) errors[field] = message;
  }
  const consentMessage = validateField("consent", values.consent);
  if (consentMessage) errors.consent = consentMessage;
  return errors;
}
