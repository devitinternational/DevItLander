"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Rotating headline word. The active word is split into characters that stagger
 * in from below and exit upward; words auto-advance on an interval. GSAP-driven.
 *
 * Accessibility: animated nodes are aria-hidden; render the real phrase in an
 * sr-only element at the call site. Honors prefers-reduced-motion (static word).
 */
type StaggerFrom = "first" | "last" | "center";

interface TextRotateProps {
  texts: string[];
  rotationInterval?: number;
  staggerDuration?: number;
  staggerFrom?: StaggerFrom;
  mainClassName?: string;
  splitLevelClassName?: string;
}

const FROM_MAP: Record<StaggerFrom, "start" | "end" | "center"> = {
  first: "start",
  last: "end",
  center: "center",
};

export default function TextRotate({
  texts,
  rotationInterval = 2200,
  staggerDuration = 0.025,
  staggerFrom = "last",
  mainClassName = "",
  splitLevelClassName = "",
}: TextRotateProps) {
  const [index, setIndex] = useState(0);
  const container = useRef<HTMLSpanElement>(null);

  const chars = useMemo(() => Array.from(texts[index] ?? ""), [texts, index]);
  const from = FROM_MAP[staggerFrom];

  // Animate the current word's characters in whenever the index changes.
  useGSAP(
    () => {
      if (!container.current) return;
      const spans = container.current.querySelectorAll(".tr-char");
      if (prefersReducedMotion()) {
        gsap.set(spans, { yPercent: 0 });
        return;
      }
      gsap.fromTo(
        spans,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.6,
          ease: "back.out(1.4)",
          stagger: { each: staggerDuration, from },
        }
      );
    },
    { dependencies: [index], scope: container }
  );

  // Auto-advance: animate out, then swap to the next word.
  useEffect(() => {
    if (prefersReducedMotion() || texts.length <= 1) return;
    const id = setInterval(() => {
      const spans = container.current?.querySelectorAll(".tr-char");
      if (!spans || spans.length === 0) {
        setIndex((p) => (p + 1) % texts.length);
        return;
      }
      gsap.to(spans, {
        yPercent: -120,
        duration: 0.4,
        ease: "power2.in",
        stagger: { each: staggerDuration, from },
        onComplete: () => setIndex((p) => (p + 1) % texts.length),
      });
    }, rotationInterval);
    return () => clearInterval(id);
  }, [texts.length, rotationInterval, staggerDuration, from]);

  return (
    <span
      ref={container}
      className={`relative inline-flex whitespace-nowrap ${mainClassName}`}
      aria-hidden="true"
    >
      {chars.map((char, i) => (
        <span key={i} className={`inline-flex overflow-hidden ${splitLevelClassName}`}>
          <span className="tr-char inline-block">{char === " " ? " " : char}</span>
        </span>
      ))}
    </span>
  );
}
