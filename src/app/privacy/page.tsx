import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PrivacyHero from "@/components/sections/privacy/PrivacyHero";
import PolicyContent from "@/components/sections/privacy/PolicyContent";

/**
 * Footer-only, deliberately not in the nav.
 *
 * ⚠️ The content this renders is scaffolding with the right structure and
 * explicit `flag` blocks for `[TODO client: …]` gaps, not finished legal copy
 * — see the block comment on `privacyPage` in content.ts.
 */
export const metadata: Metadata = pageMetadata("privacy", "/privacy");

export default function Privacy() {
  return (
    <>
      <PrivacyHero />
      <PolicyContent />
    </>
  );
}
