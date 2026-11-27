"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SplitText } from "@/lib/gsap-plugins";

/**
 * GSAP scroll-reveal wrapper. Animates the element (or its direct children when
 * `stagger` is set) up + in as it enters the viewport. Fully gated on
 * prefers-reduced-motion. Works with ScrollSmoother automatically via
 * ScrollTrigger.
 *
 * `mask` turns it into a word/line clip-rise reveal (SplitText) — used for
 * headline moments like RevealCTA. When `mask` is set, `children` should be a
 * single text element.
 */
export default function Reveal({
  children,
  className,
  y = 28,
  delay = 0,
  duration = 0.7,
  stagger,
  start = "top 85%",
  mask = false,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  duration?: number;
  /** When set, animates direct children with this stagger (seconds). */
  stagger?: number;
  start?: string;
  /** Word-by-word clip-rise reveal of the (text) child. */
  mask?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;

      if (mask) {
        const target = ref.current.firstElementChild as HTMLElement | null;
        if (!target) return;
        const split = new SplitText(target, {
          type: "words,lines",
          linesClass: "overflow-hidden",
        });
        gsap.from(split.words, {
          yPercent: 120,
          opacity: 0,
          duration: Math.max(duration, 0.8),
          delay,
          ease: "power4.out",
          stagger: 0.06,
          scrollTrigger: { trigger: ref.current, start, once: true },
        });
        return () => split.revert();
      }

      const targets =
        stagger != null ? Array.from(ref.current.children) : ref.current;

      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        delay,
        ease: "power3.out",
        stagger: stagger ?? 0,
        scrollTrigger: { trigger: ref.current, start, once: true },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
