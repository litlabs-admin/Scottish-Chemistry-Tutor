"use server";

import {
  HONEYPOT_FIELD,
  TEXT_FIELDS,
  validateEnquiry,
  type EnquiryState,
  type EnquiryValues,
} from "@/lib/enquiry";
import { contactPage } from "@/lib/content";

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
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, values };
  }

  try {
    // ── TODO: DELIVERY NOT IMPLEMENTED ──────────────────────────────────
    // Nothing is sent anywhere. Three blockers before this can go live:
    //   1. business.email in content.ts is a placeholder, never confirmed by
    //      the client (doc Part 3, item 3.2 territory).
    //   2. No transport is chosen: no dependency installed, no env var set,
    //      no provider account. Options include Resend, an SMTP relay, or a
    //      form-backend service — pick one once the inbox is confirmed.
    //   3. The privacy policy (src/app/privacy/page.tsx) must name the actual
    //      processor before real enquiry data is allowed to flow through one.
    console.info("[enquiry] would send:", values);
  } catch {
    return { status: "error", message: contactPage.form.error.message, values };
  }

  return { status: "success", name: values.name };
}
