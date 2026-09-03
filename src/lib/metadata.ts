/**
 * Per-page metadata, built from the `meta` copy block so titles and descriptions
 * still live in `content.ts` with the rest of the words.
 *
 * The Open Graph and Twitter blocks are here rather than only on the root layout
 * because Next does not derive `og:title` from a page's `title`: without a
 * per-page override, every shared link previews as the homepage. The share image
 * itself is not listed — `src/app/opengraph-image.png` and `twitter-image.png`
 * are file-convention images, so Next appends them (with width/height) to both
 * blocks automatically, and resolves them against `metadataBase` in the layout.
 */
import type { Metadata } from "next";
import { meta } from "@/lib/content";

export function pageMetadata(key: keyof typeof meta, path: string): Metadata {
  const { title, description } = meta[key];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: "Scottish Chemistry Tutor",
      url: path,
      title,
      description,
    },
    // Without an explicit card type X renders a small square thumbnail and crops
    // the lockup, which is the failure this whole block exists to fix.
    twitter: { card: "summary_large_image", title, description },
  };
}
