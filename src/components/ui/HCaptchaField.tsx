"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { HCAPTCHA_SITEKEY } from "@/lib/enquiry";

declare global {
  interface Window {
    hcaptcha?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: () => void;
          "expired-callback": () => void;
          "error-callback": () => void;
        },
      ) => string;
    };
  }
}

/**
 * Loads hCaptcha's script directly rather than a React wrapper package (peer-dep
 * friction on React 19, and this codebase deliberately carries few runtime
 * deps). The widget injects its own `h-captcha-response` textarea into the
 * surrounding <form>, so the token needs no extra plumbing to reach FormData.
 *
 * `renderedRef` guards against React 19 StrictMode's double-invoked effect
 * mounting the widget twice in dev.
 */
export default function HCaptchaField({
  error,
  onSolvedChange,
}: {
  error?: string;
  onSolvedChange: (solved: boolean) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);
  const [scriptReady, setScriptReady] = useState(false);

  useEffect(() => {
    if (!scriptReady || renderedRef.current || !containerRef.current || !window.hcaptcha) return;
    renderedRef.current = true;
    window.hcaptcha.render(containerRef.current, {
      sitekey: HCAPTCHA_SITEKEY,
      callback: () => onSolvedChange(true),
      "expired-callback": () => onSolvedChange(false),
      "error-callback": () => onSolvedChange(false),
    });
  }, [scriptReady, onSolvedChange]);

  return (
    <div className="flex flex-col gap-1.5">
      <Script
        src="https://js.hcaptcha.com/1/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
      />
      {/* id must be `field-captcha` — the error summary's anchor links target `#field-{field}`. */}
      <div ref={containerRef} id="field-captcha" />
      {error && (
        <p
          id="field-captcha-error"
          role="alert"
          className="font-body text-[13px] font-semibold text-[var(--color-danger)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}
