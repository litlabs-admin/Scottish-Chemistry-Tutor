import Image from "next/image";

type LogoProps = {
  className?: string;
  iconOnly?: boolean;
  stacked?: boolean;
};

/**
 * The client's supplied logo (`Preferred logo.jpg` in the `Logos/` folder of
 * the project drop) rather than a redraw of it, so the mark on the site is the
 * artwork they approved.
 *
 * The supplied file is the full stacked lockup on an opaque near-white plate,
 * which cannot be dropped straight into a page: it would sit in a white box on
 * every tinted section. `public/images/logo-atom.png` and `logo-lockup.png` are
 * that JPEG with the plate keyed out to transparency — alpha taken from RGB
 * distance to the sampled background and the colour unpremultiplied against it,
 * so the JPEG ringing around the strokes lifts cleanly instead of leaving grey
 * halos. Nothing about the artwork itself is altered.
 *
 * The atom and the full lockup are exported separately because the source
 * lockup is stacked: at the ~46px the header allows, its three lines of type
 * would be unreadable. Horizontal placements therefore pair the atom with live
 * type; `stacked` uses the supplied lockup whole.
 */
const ATOM_SRC = "/images/logo-atom.png";
const ATOM_W = 512;
const ATOM_H = 509;

const LOCKUP_SRC = "/images/logo-lockup.png";
const LOCKUP_W = 640;
const LOCKUP_H = 741;

function LogoIcon({ className }: { className?: string }) {
  return (
    <Image
      src={ATOM_SRC}
      alt=""
      width={ATOM_W}
      height={ATOM_H}
      className={className}
      priority
      aria-hidden="true"
    />
  );
}

export default function Logo({ className = "", iconOnly = false, stacked = false }: LogoProps) {
  if (iconOnly) {
    return <LogoIcon className={className} />;
  }

  if (stacked) {
    return (
      <Image
        src={LOCKUP_SRC}
        alt="Scottish Chemistry Tutor"
        width={LOCKUP_W}
        height={LOCKUP_H}
        className={`h-auto w-[180px] ${className}`}
        priority
      />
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
