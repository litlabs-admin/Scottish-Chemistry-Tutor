"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Logo from "@/components/Logo";
import { navLinks, enquireCta, routes } from "@/lib/content";

/**
 * Home would match every route under `startsWith`, so it is compared exactly.
 * Everything else uses the prefix so a future `/chemistry-tutoring/foo` still
 * lights its parent.
 */
function isActive(pathname: string, href: string) {
  return href === routes.home ? pathname === href : pathname.startsWith(href);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  /**
   * The drawer closes on link click already; this covers browser back/forward,
   * which changes the route without any link being clicked.
   *
   * Adjusting during render rather than in an effect is React's documented
   * pattern for "reset state when a value changes" — an effect here would run a
   * second render pass after paint, and `react-hooks/set-state-in-effect`
   * rightly rejects it.
   */
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  /**
   * Drives the scrolled state. The bar is `position: sticky` at all times; this
   * only changes how it looks once content starts passing beneath it. Without
   * it the header was 90% translucent with no separation, so it read as part of
   * the page rather than as a bar pinned above it.
   */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[var(--color-surface)] transition-shadow duration-[var(--dur-base)] ease-[var(--ease-out)] ${
        scrolled
          ? "border-b border-[var(--color-border)] shadow-[0_1px_3px_rgba(3,1,13,0.04),0_8px_24px_-12px_rgba(3,1,13,0.10)]"
          : "border-b border-transparent"
      }`}
    >
      <Container
        className={`flex items-center justify-between transition-all duration-[var(--dur-base)] ease-[var(--ease-out)] ${
          scrolled ? "py-3 tab:py-3.5" : "py-4 tab:py-5"
        }`}
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label="Scottish Chemistry Tutor, home"
          className="flex shrink-0 items-center gap-2.5"
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 desk:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-[var(--radius-pill)] px-3.5 py-2 font-heading text-[15px] font-medium whitespace-nowrap transition-colors duration-[var(--dur-fast)] ${
                  active
                    ? "bg-[var(--color-brand-light)] text-[var(--color-brand)]"
                    : "text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-brand)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 desk:block">
          <Button href={enquireCta.href} size="sm">
            {enquireCta.label}
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full transition-colors hover:bg-[var(--color-surface-alt)] desk:hidden"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
            className="h-0.5 w-5 rounded-full bg-[var(--color-ink)]"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="h-0.5 w-5 rounded-full bg-[var(--color-ink)]"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
            className="h-0.5 w-5 rounded-full bg-[var(--color-ink)]"
          />
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] desk:hidden"
          >
            <Container>
              <nav aria-label="Mobile" className="flex flex-col gap-1 py-4">
                {navLinks.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-[var(--radius-card-sm)] px-3 py-3 font-heading text-[16px] font-medium ${
                        active
                          ? "bg-[var(--color-brand-light)] text-[var(--color-brand)]"
                          : "text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Button
                  href={enquireCta.href}
                  onClick={() => setOpen(false)}
                  className="mt-3 w-full"
                >
                  {enquireCta.label}
                </Button>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
