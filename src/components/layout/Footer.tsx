import Link from "next/link";
import type { ReactNode, SVGProps } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Logo from "@/components/Logo";
import { business, navLinks, enquireCta, footerExplore, routes, socialLinks } from "@/lib/content";

/**
 * lucide-react dropped brand/logo icons (trademark reasons), so Facebook and
 * Instagram are drawn by hand here, matched to the outline weight (1.75) the
 * rest of the site's lucide icons use.
 */
function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 3h-2a5 5 0 0 0-5 5v3H6v4h2v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

const socialIcons: Record<string, (props: SVGProps<SVGSVGElement>) => ReactNode> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
};

/**
 * Four columns: brand, pages, explore, contact. The contact column also
 * carries the social links, since there are only two and a dedicated fifth
 * column would be mostly empty space.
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
              <div className="flex items-center gap-4 pt-1">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.platform];
                  return (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-brand)]"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </a>
                  );
                })}
              </div>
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
