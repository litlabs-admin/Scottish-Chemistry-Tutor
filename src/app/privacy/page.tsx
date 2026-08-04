import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { meta, privacyPage } from "@/lib/content";

/**
 * Footer-only, deliberately not in the nav.
 *
 * ⚠️ This is scaffolding with the right structure and explicit `[TODO client: …]`
 * gaps, not finished legal copy — see the block comment on `privacyPage` in
 * content.ts. A long-form reading page, so Inter and a narrow measure throughout.
 */
export const metadata: Metadata = {
  title: meta.privacy.title,
  description: meta.privacy.description,
};

export default function Privacy() {
  return (
    <section className="py-14 tab:py-20 desk:py-[100px]">
      <Container>
        <div className="mx-auto max-w-[680px]">
          <h1 className="font-heading text-[34px] font-bold leading-[1.12] tracking-tight text-[var(--color-ink)] tab:text-[46px]">
            {privacyPage.heading}
          </h1>

          <p className="mt-4 font-body text-[14px] font-semibold text-[var(--color-ink-muted)]">
            {privacyPage.updated}
          </p>

          <p className="mt-6 font-[family-name:var(--font-reading)] text-[17px] leading-[1.7] font-normal text-[var(--color-ink-muted)]">
            {privacyPage.intro}
          </p>

          <div className="mt-12 flex flex-col gap-10">
            {privacyPage.sections.map((section) => (
              <div key={section.heading} className="flex flex-col gap-4">
                <h2 className="font-heading text-[22px] font-bold leading-[1.25] text-[var(--color-ink)] tab:text-[26px]">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="font-[family-name:var(--font-reading)] text-[16px] leading-[1.7] font-normal text-[var(--color-ink-muted)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
