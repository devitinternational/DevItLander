"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Section top-rule that draws itself across (scaleX origin-left) as the section
 * enters view. Drop-in replacement for the static `glow-line` divider.
 * Reduced-motion → fully drawn. REVERT: swap <DrawDivider /> back to
 * `<div className="absolute top-0 left-0 right-0 h-px glow-line" />`.
 */
export default function DrawDivider() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        gsap.set(el, { scaleX: 1 });
        return;
      }
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%" },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute top-0 left-0 right-0 h-px glow-line origin-left"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
