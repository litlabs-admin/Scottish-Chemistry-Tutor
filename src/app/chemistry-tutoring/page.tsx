import type { Metadata } from "next";
import TutoringHero from "@/components/sections/tutoring/TutoringHero";
import TutoringLevels from "@/components/sections/tutoring/TutoringLevels";
import WhatWeWorkOn from "@/components/sections/tutoring/WhatWeWorkOn";
import HowLessonsWork from "@/components/sections/HowLessonsWork";
import ProjectSupport from "@/components/sections/tutoring/ProjectSupport";
import Pricing from "@/components/sections/tutoring/Pricing";
import TutoringFaqs from "@/components/sections/tutoring/TutoringFaqs";
import CTA from "@/components/sections/CTA";
import { meta, tutoringPage } from "@/lib/content";

/**
 * The full page: hero → who I support → what we work on → inside a lesson →
 * project support → pricing → FAQs → CTA, matching doc §2.3's section order.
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
export const metadata: Metadata = {
  title: meta.tutoring.title,
  description: meta.tutoring.description,
};

export default function ChemistryTutoring() {
  return (
    <>
      <TutoringHero />
      <TutoringLevels />
      <WhatWeWorkOn />
      <HowLessonsWork />
      <ProjectSupport />
      <Pricing />
      <TutoringFaqs />
      <CTA {...tutoringPage.cta} showTiles={false} />
    </>
  );
}
