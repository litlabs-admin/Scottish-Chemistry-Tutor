import type { Metadata } from "next";
import AboutHero from "@/components/sections/about/AboutHero";
import AboutStory from "@/components/sections/about/AboutStory";
import Credentials from "@/components/sections/about/Credentials";
import Approach from "@/components/sections/about/Approach";
import TestimonialsWall from "@/components/sections/about/TestimonialsWall";
import CTA from "@/components/sections/CTA";
import { meta, aboutPage } from "@/lib/content";

/**
 * The page a hesitant parent reads before filling in the form, so it runs
 * story → proof → method → social proof → action.
 *
 * Backgrounds alternate so no two filled bands touch:
 * Hero(white) · Story(grey) · Credentials(white) · Approach(grey) ·
 * Testimonials(white) · CTA(brand).
 */
export const metadata: Metadata = {
  title: meta.about.title,
  description: meta.about.description,
};

export default function About() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <Credentials />
      <Approach />
      <TestimonialsWall />
      <CTA {...aboutPage.cta} id="about-cta" showTiles={false} />
    </>
  );
}
