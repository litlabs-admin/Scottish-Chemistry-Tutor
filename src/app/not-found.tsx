import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { Highlight } from "@/components/ui/SectionHeading";
import { routes, enquireCta } from "@/lib/content";

/** Header and Footer come from the root layout, so this is just the panel. */
export default function NotFound() {
  return (
    <section className="py-20 tab:py-28 desk:py-[140px]">
      <Container>
        <div className="mx-auto flex max-w-[620px] flex-col items-center gap-6 text-center">
          <p className="font-heading text-[15px] font-bold tracking-[0.1em] text-[var(--color-brand)] uppercase">
            404
          </p>

          <h1 className="font-heading text-[32px] font-bold leading-[1.12] tracking-tight text-balance text-[var(--color-ink)] tab:text-[44px]">
            That page doesn&rsquo;t exist &mdash; but the <Highlight>chemistry</Highlight> still
            does.
          </h1>

          <p className="font-[family-name:var(--font-reading)] text-[17px] leading-[1.7] font-normal text-[var(--color-ink-muted)]">
            The page you were looking for isn&rsquo;t here. Try the tutoring page, or get in touch
            and I&rsquo;ll point you in the right direction.
          </p>

          <div className="mt-2 flex w-full flex-col items-center gap-3 tab:w-auto tab:flex-row">
            <Button href={routes.tutoring} className="w-full tab:w-auto">
              See Chemistry tutoring
            </Button>
            <Button href={enquireCta.href} variant="secondary" className="w-full tab:w-auto">
              Get in touch
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
