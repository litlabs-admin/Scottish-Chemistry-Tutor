import type { Metadata } from "next";
import AboutHero from "@/components/sections/about/AboutHero";
import AboutStory from "@/components/sections/about/AboutStory";
import Approach from "@/components/sections/about/Approach";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import { aboutPage } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

/**
 * The page a hesitant parent reads before filling in the form, so it runs
 * story → proof → method → social proof → action. The proof used to be its own
 * `Credentials` band here; it is now folded into the hero, around the portrait,
 * so the qualifications land in the first screen rather than the third.
 *
 * Backgrounds alternate so no two filled bands touch:
 * Hero(white) · Story(grey) · Approach(white) · Testimonials(grey) · CTA(brand).
 *
 * Approach is white for that reason. Dropping the white `Credentials` band left
 * it butting straight onto the grey Story, and it already butted onto a grey
 * Testimonials — this comment used to claim Testimonials was white, which it has
 * not been for some time.
 */
export const metadata: Metadata = pageMetadata("about", "/about");

export default function About() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <Approach />
      <Testimonials showAll />
      <CTA {...aboutPage.cta} id="about-cta" />
    </>
  );
}
