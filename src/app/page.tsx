import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Levels from "@/components/sections/Levels";
import Services from "@/components/sections/Services";
import HowLessonsWork from "@/components/sections/HowLessonsWork";
import AboutPreview from "@/components/sections/AboutPreview";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import { meta } from "@/lib/content";

/**
 * Background alternates so no two filled bands touch:
 * Hero(white) · Problem(white) · Levels(white) ·
 * Services(grey) · HowLessonsWork(white) · About(white) ·
 * Testimonials(grey) · FAQ(white) · CTA(brand).
 *
 * Problem was the blue-tinted band. It went white so its card strip could use
 * hairline borders, which need a white ground. That leaves Problem and Levels
 * both untinted, so Problem closes with a `border-b` hairline and Levels opens
 * with saturated accent-filled cards, which is what separates them. If they ever
 * read as one long white run, the one-line fix is `bg-[var(--color-surface-alt)]`
 * on the Levels section — but check the sky accent first, it nearly matches that
 * grey.
 *
 * Header, <main> and Footer live in `app/layout.tsx` and wrap every route.
 */
export const metadata: Metadata = {
  title: meta.home.title,
  description: meta.home.description,
};

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Levels />
      <Services />
      <HowLessonsWork />
      <AboutPreview />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
