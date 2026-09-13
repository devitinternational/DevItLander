"use client";

/**
 * Central GSAP setup. Import { gsap } and the plugins from here so registration
 * happens exactly once and every component shares the same instance.
 *
 * All plugins below ship free in the standard `gsap` package (3.13+).
 */
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

if (typeof window !== "undefined") {
  gsap.registerPlugin(
    useGSAP,
    ScrollTrigger,
    ScrollSmoother,
    SplitText,
    Flip,
    DrawSVGPlugin
  );
}

/** True when the user asked for reduced motion — gate every non-essential tween on this. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Scroll to an in-page target through ScrollSmoother when it's active.
 * Native scrollIntoView fights the smoother's transform (content can arrive
 * with its ScrollTriggers unfired, leaving sections invisible), so every
 * anchor jump must go through here. `offsetY` clears the fixed navbar.
 */
export function scrollToSection(target: string | Element, offsetY = 110) {
  const el =
    typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;
  const smoother = ScrollSmoother.get();
  if (smoother) {
    smoother.scrollTo(el, true, `top ${offsetY}px`);
  } else {
    const y = el.getBoundingClientRect().top + window.scrollY - offsetY;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

export {
  gsap,
  useGSAP,
  ScrollTrigger,
  ScrollSmoother,
  SplitText,
  Flip,
  DrawSVGPlugin,
};
