"use server";

import {
  HONEYPOT_FIELD,
  HCAPTCHA_FIELD,
  TEXT_FIELDS,
  FIELD_LABELS,
  validateEnquiry,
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
    const emailBody = TEXT_FIELDS.filter((field) => values[field]).reduce<Record<string, string>>(
      (body, field) => {
        body[FIELD_LABELS[field]] = values[field];
        return body;
      },
      {},
    );

    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY,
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
