/**
 * Runs in the browser, not on the server: Web3Forms' free plan rejects
 * server-originated submissions ("Use our API in client side or contact
 * support with server IP address (Pro plan is required)"), so this can't be
 * a "use server" action despite living next to the route. It's still passed
 * straight to useActionState from the client component, which works fine
 * with a plain client function — React only needs a server action reference
 * for the no-JS progressive-enhancement case, and this form already requires
 * JS for the hCaptcha widget.
 */
import {
  HONEYPOT_FIELD,
  HCAPTCHA_FIELD,
  TEXT_FIELDS,
  FIELD_LABELS,
  validateEnquiry,
  formatMobileForEmail,
  type EnquiryState,
  type EnquiryValues,
} from "@/lib/enquiry";
import { contactPage } from "@/lib/content";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

function coerceValues(formData: FormData): EnquiryValues {
  const values = {} as EnquiryValues;
  for (const field of TEXT_FIELDS) {
    values[field] = String(formData.get(field) ?? "").trim();
  }
  values.consent = formData.get("consent") === "on";
  return values;
}

export async function submitEnquiry(
  prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const values = coerceValues(formData);

  // Honeypot first, and accept-and-drop rather than reject: telling a bot its
  // submission failed teaches it to find the real field. A human never sees
  // this field (it's off-screen, not display:none — some bots skip that), so
  // it being filled is close to certain proof of a script.
  const honeypot = String(formData.get(HONEYPOT_FIELD) ?? "");
  if (honeypot) {
    return { status: "success", name: values.name || "there" };
  }

  const errors = validateEnquiry(values);

  const captchaToken = String(formData.get(HCAPTCHA_FIELD) ?? "");
  if (!captchaToken) {
    errors.captcha = contactPage.form.captchaError;
  }

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, values };
  }

  try {
    // `mobileCountry` never gets its own line: it's folded into the mobile
    // number itself (`+44 7700 900123 (United Kingdom)`), and a blank mobile
    // drops out with the other empty fields, so the dropdown's default never
    // reaches the inbox on its own.
    const emailBody = TEXT_FIELDS.filter((field) => field !== "mobileCountry" && values[field]).reduce<
      Record<string, string>
    >((body, field) => {
      body[FIELD_LABELS[field]] =
        field === "mobile" ? formatMobileForEmail(values.mobileCountry, values.mobile) : values[field];
      return body;
    }, {});

    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
        [HCAPTCHA_FIELD]: captchaToken,
        subject: contactPage.form.emailSubject,
        from_name: contactPage.form.emailFromName,
        email: values.email,
        ...emailBody,
      }),
    });

    const result = await res.json();
    if (!res.ok || !result.success) {
      console.error("[enquiry] Web3Forms rejected submission:", result.message ?? res.status);
      return { status: "error", message: contactPage.form.error.message, values };
    }
  } catch (err) {
    console.error("[enquiry] Web3Forms request failed:", err);
    return { status: "error", message: contactPage.form.error.message, values };
  }

  return { status: "success", name: values.name };
}
