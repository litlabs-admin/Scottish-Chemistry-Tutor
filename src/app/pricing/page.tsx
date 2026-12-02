import type { Metadata } from "next";
import PricingHero from "@/components/sections/pricing/PricingHero";
import RatesByLevel from "@/components/sections/pricing/RatesByLevel";
import Pricing from "@/components/sections/tutoring/Pricing";
import WhatsIncluded from "@/components/sections/pricing/WhatsIncluded";
import PricingFaqs from "@/components/sections/pricing/PricingFaqs";
import CTA from "@/components/sections/CTA";
import { Highlight } from "@/components/ui/SectionHeading";
import { pricingPage } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("pricing", "/pricing");

/**
 * Hero → rates by level → ways to book → what's included → FAQs → CTA.
 *
 * The rate for each level comes first because it's what this page was clicked
 * for; the booking options follow as the "how", reusing the tutoring page's
 * `Pricing` section so the cards and practical terms are one source.
 *
 * Backgrounds alternate so no two filled bands touch:
 * Hero(white) · Rates(grey) · Options(white) · Included(grey) · FAQs(white) · CTA(brand).
 */
export default function PricingPage() {
  const { options } = pricingPage;

  return (
    <>
      <PricingHero />
      <RatesByLevel />
      <Pricing
        id={options.id}
        eyebrow={options.eyebrow}
        heading={
          <>
            Ways to <Highlight>book</Highlight>.
          </>
        }
        subtitle={options.subtitle}
        showPricingPageLink={false}
      />
      <WhatsIncluded />
      <PricingFaqs />
      <CTA {...pricingPage.cta} id="pricing-cta" />
    </>
  );
}
