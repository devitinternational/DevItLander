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
import type Lenis from "lenis";

if (typeof window !== "undefined") {
  // Core + ScrollTrigger only. SplitText / DrawSVG live in gsap-plugins.ts so
  // pages that never use them never download them.
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

/** True when the user asked for reduced motion — gate every non-essential tween on this. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * The single Lenis instance (created in SmoothScroller). Lenis drives native
 * window scroll, so CSS sticky, anchors, find-in-page and ScrollTrigger all
 * behave normally. Null under reduced motion or before mount.
 */
let lenisInstance: Lenis | null = null;
export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}
export function getLenis(): Lenis | null {
  return lenisInstance;
}

/**
 * Scroll to an in-page target (selector, element or y offset). Goes through
 * Lenis when active so the jump eases instead of fighting the smoothing.
 * `offsetY` clears the fixed navbar.
 */
export function scrollToSection(target: string | Element | number, offsetY = 96) {
  if (typeof target === "number") {
    if (lenisInstance) lenisInstance.scrollTo(target);
    else window.scrollTo({ top: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el as HTMLElement, { offset: -offsetY });
  } else {
    const y = el.getBoundingClientRect().top + window.scrollY - offsetY;
    window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

/** Run after the browser is idle (or after `timeout` ms), so motion setup
 *  never competes with hydration and first input. Returns a cancel fn. */
export function onIdle(cb: () => void, timeout = 1200): () => void {
  if (typeof window === "undefined") return () => {};
  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  if (w.requestIdleCallback) {
    const id = w.requestIdleCallback(cb, { timeout });
    return () => w.cancelIdleCallback?.(id);
  }
  const id = window.setTimeout(cb, 200);
  return () => window.clearTimeout(id);
}

export {
  gsap,
  useGSAP,
  ScrollTrigger,
};
