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
  "For the next academic year",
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

/**
 * Country codes for the optional mobile field. Curated rather than exhaustive:
 * the UK first (and the default), then Ireland, then the places a family
 * enquiring about Scottish Chemistry tutoring is most likely to be writing
 * from. A number in any other country can still be typed in full with a
 * leading `+`, which bypasses this list entirely (see `normaliseMobile`).
 *
 * `pattern` is checked against the national number with its trunk `0`
 * removed, and only where a country's mobile range is simple enough to state
 * without a library: UK mobiles are 07xxx xxxxxx, Irish ones 08x xxx xxxx.
 * Everything else gets a length check, which is all the "validation" an
 * optional contact number needs — the real test is whether Lisa's call
 * connects.
 */
export const MOBILE_COUNTRIES = [
  { iso: "GB", name: "United Kingdom", dial: "44", pattern: /^7\d{9}$/ },
  { iso: "IE", name: "Ireland", dial: "353", pattern: /^8\d{8}$/ },
  { iso: "US", name: "United States", dial: "1", pattern: /^\d{10}$/ },
  { iso: "CA", name: "Canada", dial: "1", pattern: /^\d{10}$/ },
  { iso: "AU", name: "Australia", dial: "61", pattern: /^4\d{8}$/ },
  { iso: "NZ", name: "New Zealand", dial: "64", pattern: null },
  { iso: "IN", name: "India", dial: "91", pattern: /^[6-9]\d{9}$/ },
  { iso: "PK", name: "Pakistan", dial: "92", pattern: /^3\d{9}$/ },
  { iso: "CN", name: "China", dial: "86", pattern: /^1\d{10}$/ },
  { iso: "HK", name: "Hong Kong", dial: "852", pattern: /^\d{8}$/ },
  { iso: "SG", name: "Singapore", dial: "65", pattern: /^[89]\d{7}$/ },
  { iso: "AE", name: "United Arab Emirates", dial: "971", pattern: /^5\d{8}$/ },
  { iso: "NG", name: "Nigeria", dial: "234", pattern: null },
  { iso: "ZA", name: "South Africa", dial: "27", pattern: null },
  { iso: "DE", name: "Germany", dial: "49", pattern: null },
  { iso: "FR", name: "France", dial: "33", pattern: /^[67]\d{8}$/ },
  { iso: "ES", name: "Spain", dial: "34", pattern: /^[67]\d{8}$/ },
  { iso: "IT", name: "Italy", dial: "39", pattern: null },
  { iso: "NL", name: "Netherlands", dial: "31", pattern: /^6\d{8}$/ },
  { iso: "PL", name: "Poland", dial: "48", pattern: /^\d{9}$/ },
] as const;

export type MobileCountry = (typeof MOBILE_COUNTRIES)[number];
export const DEFAULT_MOBILE_COUNTRY = "GB";

export function findMobileCountry(iso: string): MobileCountry | undefined {
  return MOBILE_COUNTRIES.find((c) => c.iso === iso);
}

/**
 * Returns the number in E.164 form (`+447700900123`), or `null` if it can't be
 * a mobile number. Empty input is not this function's business — callers treat
 * a blank field as valid before ever getting here.
 *
 * A leading `+` or `00` means the visitor typed the full international number,
 * so the dropdown is ignored rather than prepended a second time.
 */
export function normaliseMobile(countryIso: string, raw: string): string | null {
  const compact = raw.trim().replace(/[\s\-.()]/g, "");
  if (!compact) return null;

  const international = compact.match(/^(?:\+|00)(\d+)$/);
  if (international) {
    const digits = international[1];
    // A UK number written as +44 07700… keeps its trunk 0; drop it.
    const fixed = digits.replace(/^440/, "44");
    return fixed.length >= 8 && fixed.length <= 15 ? `+${fixed}` : null;
  }

  if (!/^\d+$/.test(compact)) return null;
  const country = findMobileCountry(countryIso) ?? findMobileCountry(DEFAULT_MOBILE_COUNTRY)!;
  const national = compact.replace(/^0/, "");
  const ok = country.pattern ? country.pattern.test(national) : national.length >= 6 && national.length <= 13;
  return ok ? `+${country.dial}${national}` : null;
}

/**
 * The line that lands in Lisa's inbox: readable, and still unambiguous to dial.
 * UK numbers get the familiar `+44 7700 900123` grouping; anything else keeps
 * its country code split off and the rest intact, since grouping conventions
 * vary too much to guess at.
 */
export function formatMobileForEmail(countryIso: string, raw: string): string {
  const e164 = normaliseMobile(countryIso, raw);
  if (!e164) return raw.trim();

  const country =
    MOBILE_COUNTRIES.filter((c) => e164.startsWith(`+${c.dial}`))
      // Several countries share +1; prefer the one the visitor actually picked.
      .sort((a, b) => Number(b.iso === countryIso) - Number(a.iso === countryIso) || b.dial.length - a.dial.length)[0];
  if (!country) return e164;

  const rest = e164.slice(country.dial.length + 1);
  const grouped = country.iso === "GB" ? rest.replace(/^(\d{4})(\d{6})$/, "$1 $2") : rest;
  return `+${country.dial} ${grouped} (${country.name})`;
}

export const TEXT_FIELDS = [
  "name",
  "email",
  "mobile",
  "mobileCountry",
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
  mobile: "Mobile number",
  mobileCountry: "Mobile country code",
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
  mobile: "",
  mobileCountry: DEFAULT_MOBILE_COUNTRY,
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
export function validateField(
  name: EnquiryField,
  value: string | boolean,
  /** Sibling values a field's check depends on — today only the mobile's country. */
  context?: Partial<Pick<EnquiryValues, "mobileCountry">>,
): string | undefined {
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
    case "mobile": {
      // Optional, and stays that way: blank is always valid. Only a number
      // that's actually been typed is checked, so a typo gets caught here
      // rather than becoming a call Lisa can't make.
      const v = String(value).trim();
      if (!v) return undefined;
      const country = context?.mobileCountry || DEFAULT_MOBILE_COUNTRY;
      return normaliseMobile(country, v) ? undefined : "Please enter a valid mobile number, or leave this blank.";
    }
    case "mobileCountry":
      return withinOptions(
        value,
        MOBILE_COUNTRIES.map((c) => c.iso),
        "country code",
      );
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
    const message = validateField(field, values[field], values);
    if (message) errors[field] = message;
  }
  const consentMessage = validateField("consent", values.consent);
  if (consentMessage) errors.consent = consentMessage;
  return errors;
}
