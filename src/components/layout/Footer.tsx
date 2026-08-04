import Link from "next/link";
import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Logo from "@/components/Logo";
import { business, navLinks, enquireCta, footerExplore, routes } from "@/lib/content";

/**
 * Four columns: brand, pages, explore, contact.
 *
 * The reference design's fourth column is social links; there are no social
 * accounts anywhere in the client's source material, so rather than invent
 * placeholder icons the slot carries contact details.
 *
 * "Explore" carries the deep section anchors that used to be top-level nav
 * items. That is the trade for a four-item nav: the header names destinations,
 * the footer names everything.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] pt-14 pb-8 tab:pt-20 desk:pt-[90px]">
      <Container>
        <div className="flex flex-col gap-12 tab:flex-row tab:justify-between tab:gap-10 desk:gap-[90px]">
          <div className="flex flex-col items-start gap-6 tab:w-[30%]">
            <Logo />
            <p className="max-w-xs font-body text-[16px] leading-[1.55] font-medium text-[var(--color-ink-muted)]">
              {business.tagline}
            </p>
            <Button href={enquireCta.href}>{enquireCta.label}</Button>
          </div>

          <div className="grid grid-cols-2 gap-10 tab:flex tab:gap-14 desk:gap-[70px]">
            <FooterColumn title="Pages">
              {navLinks.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterColumn>

            <FooterColumn title="Explore">
              {footerExplore.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterColumn>

            <FooterColumn title="Get in touch">
              <a
                href={`mailto:${business.email}`}
                className="font-body text-[15px] font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-brand)]"
              >
                {business.email}
              </a>
              <p className="font-body text-[15px] font-medium text-[var(--color-ink-muted)]">
                Online 1:1 lessons, Scotland-wide
              </p>
              <p className="font-body text-[15px] font-medium text-[var(--color-ink-muted)]">
                Enquiries open for 2026/27
              </p>
            </FooterColumn>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--color-border)] pt-6 tab:mt-[70px] tab:flex-row tab:items-center tab:justify-between">
          <p className="font-body text-[14px] font-medium text-[var(--color-ink-muted)]">
            © {year} {business.name}. All rights reserved. ·{" "}
            <Link
              href={routes.privacy}
              className="transition-colors hover:text-[var(--color-brand)]"
            >
              Privacy Policy
            </Link>
          </p>
          <p className="font-body text-[14px] font-medium text-[var(--color-ink-muted)]">
            National 5 · Higher · Advanced Higher Chemistry
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="font-heading text-[16px] font-bold text-[var(--color-ink)]">{title}</p>
      {children}
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-body text-[15px] font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-brand)]"
    >
      {children}
    </Link>
  );
}
