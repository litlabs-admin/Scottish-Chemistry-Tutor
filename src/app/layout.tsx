import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { pageMetadata } from "@/lib/metadata";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cabinetGrotesk = localFont({
  variable: "--font-cabinet-grotesk",
  display: "swap",
  src: [
    { path: "../fonts/cabinet-grotesk/CabinetGrotesk-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/cabinet-grotesk/CabinetGrotesk-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/cabinet-grotesk/CabinetGrotesk-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/cabinet-grotesk/CabinetGrotesk-Black.woff2", weight: "900", style: "normal" },
  ],
});

/**
 * Root metadata is the homepage's, and every page overrides `title` with a plain
 * string of its own. Deliberately no `title.template`: the client's specified
 * titles are inconsistent about the brand suffix (About and Contact carry it,
 * Chemistry Tutoring doesn't), so a template would double-suffix two of four.
 *
 * `metadataBase` is the live domain, confirmed against the deployed site. Every
 * relative canonical and the file-convention OG/Twitter images resolve against
 * it, so a wrong value here silently breaks link previews rather than erroring.
 */
export const metadata: Metadata = {
  metadataBase: new URL("https://scottishchemistrytutor.co.uk"),
  ...pageMetadata("home", "/"),
};

/**
 * Header and Footer live here rather than in each page. They were imported
 * per-page while `/` was the only route; with five routes that is five copies of
 * the same chrome and five chances for one to drift.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${cabinetGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
