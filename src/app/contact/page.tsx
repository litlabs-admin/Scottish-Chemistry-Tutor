import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import ContactHero from "@/components/sections/contact/ContactHero";
import BeforeYouWrite from "@/components/sections/contact/BeforeYouWrite";
import EnquiryForm from "@/components/sections/contact/EnquiryForm";
import ContactRail from "@/components/sections/contact/ContactRail";
import ContactFaqs from "@/components/sections/contact/ContactFaqs";
import { meta } from "@/lib/content";

export const metadata: Metadata = {
  title: meta.contact.title,
  description: meta.contact.description,
};

/**
 * The form is the page. No closing `<CTA />` band — a second primary action
 * beside the form itself would contradict doc §2.0's one-primary-action rule.
 *
 * `desk:items-start` is mandatory on the flex row: without it the row stretches
 * the rail to the form's height and `position: sticky` never engages. `FAQ.tsx`
 * already pairs `desk:items-start` with `desk:sticky desk:top-28` for the same
 * reason; this copies it.
 */
export default function Contact() {
  return (
    <>
      <ContactHero />

      <section className="py-6 tab:py-10 desk:py-14">
        <Container>
          <div className="relative flex flex-col gap-12 desk:flex-row desk:items-start desk:gap-[70px]">
            <div className="desk:sticky desk:top-28 desk:w-[42%]">
              <ContactRail />
            </div>
            <div className="desk:w-[58%]">
              <EnquiryForm />
            </div>
          </div>
        </Container>
      </section>

      <BeforeYouWrite />
      <ContactFaqs />
    </>
  );
}
