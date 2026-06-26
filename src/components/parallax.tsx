"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Scroll parallax wrapper — drifts/scales its child as the section scrolls
 * through the viewport. Used on case-study hero images for depth. Reduced-motion
 * → static. Works under ScrollSmoother via ScrollTrigger.
 */
export default function Parallax({
  children,
  className = "",
  scale = 1.12,
  shift = 8,
}: {
  children: ReactNode;
  className?: string;
  /** Starting scale (eases toward 1 as it centers). */
  scale?: number;
  /** Vertical drift in percent across the scroll range. */
  shift?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const inner = ref.current?.firstElementChild as HTMLElement | null;
      if (!inner || prefersReducedMotion()) return;
      gsap.fromTo(
        inner,
        { yPercent: -shift, scale },
        {
          yPercent: shift,
          scale,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      {children}
    </div>
  );
}
