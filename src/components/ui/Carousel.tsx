"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Scroll-snap carousel with the reference design's circular arrow pair.
 *
 * Native scrolling does the work: the track is a scroll-snap container, so
 * touch, trackpad and keyboard all behave correctly for free and the arrows
 * only nudge `scrollLeft`. No carousel library, and the content is fully
 * present in the DOM for search and screen readers rather than being
 * virtualised behind JS.
 *
 * The reference design's arrows are 48×48 on a 40px radius (a circle at that
 * size); the leading one is outlined and the trailing one filled, which is the
 * pairing reproduced here.
 */
export default function Carousel({
  children,
  ariaLabel,
  controlsAlign = "left",
  controlsClassName = "mt-10",
  className = "",
}: {
  children: ReactNode;
  ariaLabel: string;
  controlsAlign?: "left" | "center" | "right";
  /** Spacing above the arrow pair. Testimonials runs a tighter band than Levels. */
  controlsClassName?: string;
  className?: string;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [scrollable, setScrollable] = useState(false);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    // 2px slack absorbs sub-pixel scroll positions at fractional zoom levels.
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
    setScrollable(el.scrollWidth > el.clientWidth + 2);
  }, []);

  useEffect(() => {
    sync();
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, [sync]);

  const scrollBy = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    // Advance by one visible card, inferred from the first child so the step
    // stays correct across breakpoints without hardcoding widths.
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: step * direction, behavior: "smooth" });
  };

  const align =
    controlsAlign === "center" ? "justify-center" : controlsAlign === "right" ? "justify-end" : "justify-start";

  return (
    <div className={className}>
      <ul
        ref={trackRef}
        onScroll={sync}
        aria-label={ariaLabel}
        /* Browsers make an overflowing scroll container focusable so it can be
           scrolled by keyboard. Correct, but it only gets a faint default
           outline, so give it the same focus ring as every other control. */
        tabIndex={scrollable ? 0 : undefined}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-brand)] tab:gap-6"
      >
        {children}
      </ul>

      {/* At wide breakpoints every card fits, so the arrows would sit there
          permanently disabled, which reads as broken rather than complete.
          Hide them entirely unless the track actually overflows. */}
      {scrollable && (
        <div className={`flex items-center gap-4 ${controlsClassName} ${align}`}>
          <CarouselButton
            label="Previous"
            disabled={atStart}
            filled={false}
            onClick={() => scrollBy(-1)}
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2} />
          </CarouselButton>
          <CarouselButton label="Next" disabled={atEnd} filled onClick={() => scrollBy(1)}>
            <ArrowRight className="h-5 w-5" strokeWidth={2} />
          </CarouselButton>
        </div>
      )}
    </div>
  );
}

function CarouselButton({
  children,
  label,
  filled,
  disabled,
  onClick,
}: {
  children: ReactNode;
  label: string;
  filled: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-[var(--dur-fast)] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)] disabled:cursor-not-allowed disabled:opacity-35 ${
        filled
          ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white enabled:hover:bg-[var(--color-brand-dark)]"
          : "border-[var(--color-border)] bg-transparent text-[var(--color-ink)] enabled:hover:border-[var(--color-brand)] enabled:hover:text-[var(--color-brand)]"
      }`}
    >
      {children}
    </button>
  );
}
