import type { ReactNode } from "react";

/**
 * Shared content box: a 1240px cap with a 16px gutter on phones stepping to
 * 30px from tablet up, matching the reference design's real model.
 *
 * This replaces an earlier stepped-fixed-width version (`tab:w-[810px]
 * tab:px-0`) which let content run flush to the viewport edge at exactly
 * 810px. The cap and the gutter values are unchanged from the reference; only
 * the mechanism differs.
 */
export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-4 tab:px-[30px] ${className}`}>
      {children}
    </div>
  );
}
