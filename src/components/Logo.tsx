type LogoProps = {
  className?: string;
  iconOnly?: boolean;
  stacked?: boolean;
};

/**
 * Vector recreation of the client's approved flask/saltire mark.
 * Source asset is a low-res raster concept image, not a vector master, so
 * this SVG is a faithful redraw so the logo stays crisp at any size and
 * recolors automatically from the brand tokens in globals.css.
 */
/**
 * Flask geometry, defined once.
 *
 * Rebalanced from the original draw, which put the bubbles across the top 26%
 * of a 100×145 box and started the liquid at 65% height. At a 30px header
 * logo that left the flask body about 9px tall and the saltire invisible:
 * the mark read as a grey speck. The box is now shorter, the flask fills most
 * of it, and the liquid sits high enough for the saltire to actually resolve
 * at small sizes.
 */
const FLASK_PATH =
  "M41,26 L41,66 L15,118 Q15,126 23,126 L77,126 Q85,126 85,118 L59,66 L59,26 Z";

function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 132"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="flaskShape">
          <path d={FLASK_PATH} />
        </clipPath>
        <clipPath id="liquidRegion">
          <rect x="0" y="78" width="100" height="54" />
        </clipPath>
      </defs>

      {/* liquid fill: Scotland flag (blue field, white saltire), clipped to flask + liquid line */}
      <g clipPath="url(#flaskShape)">
        <g clipPath="url(#liquidRegion)">
          <rect x="0" y="78" width="100" height="54" fill="var(--color-brand)" />
          <line x1="8" y1="76" x2="92" y2="132" stroke="white" strokeWidth="12" strokeLinecap="round" />
          <line x1="92" y1="76" x2="8" y2="132" stroke="white" strokeWidth="12" strokeLinecap="round" />
        </g>
      </g>

      {/* flask outline */}
      <path
        d={FLASK_PATH}
        stroke="var(--color-ink)"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* neck rim: stops the flask reading as an open V at small sizes */}
      <line
        x1="36"
        y1="26"
        x2="64"
        y2="26"
        stroke="var(--color-ink)"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* bubbles */}
      <circle cx="57" cy="16" r="3.2" fill="var(--color-brand)" />
      <circle cx="67" cy="8" r="4.2" fill="var(--color-brand)" />
      <circle cx="78" cy="2.5" r="2.5" fill="var(--color-brand)" />
    </svg>
  );
}

export default function Logo({ className = "", iconOnly = false, stacked = false }: LogoProps) {
  if (iconOnly) {
    return <LogoIcon className={className} />;
  }

  if (stacked) {
    return (
      <div className={`flex flex-col items-center gap-3 ${className}`}>
        <LogoIcon className="h-16 w-auto" />
        <div className="text-center leading-tight font-heading font-bold tracking-tight">
          <div className="text-[var(--color-ink)]">SCOTTISH</div>
          <div className="text-[var(--color-brand)]">CHEMISTRY</div>
          {/* The flanking rules are drawn, not typed as dashes, so they scale
              with the lockup and stay visually even on both sides. */}
          <div className="flex items-center justify-center gap-2 text-[0.7em] text-[var(--color-ink)]">
            <span aria-hidden="true" className="h-px w-4 bg-current" />
            TUTOR
            <span aria-hidden="true" className="h-px w-4 bg-current" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <LogoIcon className="h-[46px] w-auto shrink-0" />
      <span className="font-heading text-[17px] font-bold leading-none tracking-tight whitespace-nowrap">
        <span className="text-[var(--color-ink)]">Scottish </span>
        <span className="text-[var(--color-brand)]">Chemistry</span>
        <span className="text-[var(--color-ink)]"> Tutor</span>
      </span>
    </div>
  );
}
