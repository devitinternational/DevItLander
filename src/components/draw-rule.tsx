"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import "@/lib/gsap-plugins";

/**
 * A hand-drawn underline/rule that strokes itself in via DrawSVG when it scrolls
 * into view. Used under PageHeader highlight words and anywhere a section needs a
 * crafted accent line. Reduced-motion → renders fully drawn, no animation.
 */
export default function DrawRule({
  className = "",
  color = "rgb(var(--brand))",
  strokeWidth = 4,
  delay = 0.2,
  duration = 0.7,
}: {
  className?: string;
  color?: string;
  strokeWidth?: number;
  delay?: number;
  duration?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const path = ref.current?.querySelector("path");
      if (!path) return;
      if (prefersReducedMotion()) {
        gsap.set(path, { drawSVG: "100%" });
        return;
      }
      gsap.set(path, { drawSVG: "0%" });
      gsap.to(path, {
        drawSVG: "100%",
        duration,
        delay,
        ease: "power2.inOut",
        scrollTrigger: { trigger: ref.current, start: "top 90%" },
      });
    },
    { scope: ref }
  );

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 300 12"
      preserveAspectRatio="none"
      fill="none"
      className={className}
      style={{ display: "block", overflow: "visible" }}
    >
      <path
        d="M2 8C42 3 92 3 132 6C172 9 232 9 298 4"
        style={{ stroke: color }}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
