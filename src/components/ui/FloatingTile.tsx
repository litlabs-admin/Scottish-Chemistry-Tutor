import Image from "next/image";

/**
 * The signature decorative motif: a cut-out photo sitting on a rounded accent
 * square, rotated a few degrees, drifting slowly.
 *
 * This is the single element that does most of the work in making the
 * reference design feel alive rather than assembled. It appears around the
 * hero headline and in the corners of the closing CTA panel. Purely
 * decorative, so it is `aria-hidden` and carries an empty alt.
 *
 * The float is a CSS keyframe rather than a motion variant so it costs nothing
 * at runtime and is switched off by the global reduced-motion rule.
 */
export default function FloatingTile({
  src,
  bg,
  rotate,
  size = 96,
  delaySeconds = 0,
  className = "",
}: {
  src: string;
  /** An accent or pop colour token. */
  bg: string;
  /** Degrees. Keep within ±14; beyond that it reads as broken, not playful. */
  rotate: number;
  size?: number;
  delaySeconds?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute select-none ${className}`}
      style={{ animation: `tile-float 6s ease-in-out ${delaySeconds}s infinite` }}
    >
      <div
        className="relative overflow-hidden rounded-[22px]"
        style={{
          width: size,
          height: size,
          backgroundColor: bg,
          transform: `rotate(${rotate}deg)`,
        }}
      >
        {/* `cover` rather than `contain`: the source cut-outs are landscape
            with wide transparent margins, so contain shrank the figure to a
            speck floating in the middle of the tile. Cover crops the empty
            sides and lets the figure fill it, as the reference design does. */}
        <Image src={src} alt="" fill sizes={`${size}px`} className="object-cover object-top" />
      </div>
    </div>
  );
}
