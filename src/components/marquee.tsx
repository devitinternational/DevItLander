"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const ITEMS = [
  "Web platforms",
  "Mobile apps",
  "Brand systems",
  "SEO & analytics",
  "Next.js",
  "React Native",
  "Flutter",
  "Node.js",
  "Figma to production",
];

/**
 * Slow single-line capability marquee. Two copies of the row translate left
 * forever; -50% of the track equals exactly one copy, so the loop is seamless.
 * Reduced motion gets a static (truncated) row.
 */
export default function Marquee() {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !track.current) return;
      gsap.to(track.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: track }
  );

  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="font-mono text-xs md:text-sm uppercase tracking-[0.25em] text-muted-foreground whitespace-nowrap">
            {item}
          </span>
          <span className="mx-6 md:mx-10 text-brand-text/60 text-[10px]" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="relative border-y border-border/40 py-5 overflow-hidden select-none"
      data-testid="marquee-capabilities"
    >
      {/* Edge fades so the loop never hard-clips */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      <div ref={track} className="flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
