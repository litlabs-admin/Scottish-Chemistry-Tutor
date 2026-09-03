import type { Metadata } from "next";
import TutoringHero from "@/components/sections/tutoring/TutoringHero";
import TutoringLevels from "@/components/sections/tutoring/TutoringLevels";
import WhatWeWorkOn from "@/components/sections/tutoring/WhatWeWorkOn";
import HowLessonsWork from "@/components/sections/HowLessonsWork";
import ProjectSupport from "@/components/sections/tutoring/ProjectSupport";
import Pricing from "@/components/sections/tutoring/Pricing";
import TutoringFaqs from "@/components/sections/tutoring/TutoringFaqs";
import CTA from "@/components/sections/CTA";
import { tutoringPage } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

/**
 * The full page: hero → who I support → inside a lesson → what we work on →
 * project support → pricing → FAQs → CTA.
 *
 * "Inside a lesson" runs before "what we work on" so the reader gets the shape
 * of the hour before the checklist of what fills it. That puts the grey
 * `WhatWeWorkOn` band directly above brand-light `ProjectSupport` — #f8f8f8 and
 * #eaf1fb are close enough in lightness to read as one continuous band, so
 * `WhatWeWorkOn` carries a `border-b` hairline to keep the boundary legible.
 *
 * `HowLessonsWork` is the homepage's accordion-plus-illustration section,
 * reused as-is rather than rebuilt as alternating rows: it already carries the
 * right copy, is anchored at `#how-lessons-work`, and its illustrations are
 * DOM-built (not stock imagery), so nothing here adds a dependency on the
 * placeholder image set.
 *
 * The doc's sticky sub-nav recommendation (§2.3) was tried and dropped: a
 * second nav bar pinned directly beneath the main header read as a mistake
 * rather than a wayfinding aid. Every anchored section (#levels,
 * #project-support, #pricing, #faqs) still works as a target for external
 * links — footer, homepage CTAs, the hero's own "Jump to pricing" — just
 * without a bar following the reader down the page.
 */
export const metadata: Metadata = pageMetadata("tutoring", "/chemistry-tutoring");

export default function ChemistryTutoring() {
  return (
    <>
      <TutoringHero />
      <TutoringLevels />
      <HowLessonsWork />
      <WhatWeWorkOn />
      <ProjectSupport />
      <Pricing />
      <TutoringFaqs />
      <CTA {...tutoringPage.cta} />
    </>
  );
}
