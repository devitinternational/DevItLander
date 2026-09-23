"use client";

import { useEffect } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Global magnetic-cursor controller. Any element marked `data-magnetic` gets a
 * weighted pull toward the pointer plus a subtle lift on hover — the "tactile"
 * layer of the redesign. Delegated + MutationObserver-driven so it survives
 * client route changes without re-wiring refs per component.
 *
 * Hard-disabled on touch / coarse pointers and under prefers-reduced-motion, so
 * phones and accessibility users get plain, stable buttons.
 */
export default function Magnetic() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const bound = new WeakSet<Element>();
    const STRENGTH = 0.4;

    const bind = (el: HTMLElement) => {
      if (bound.has(el)) return;
      bound.add(el);

      const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
      // quickTo needs a single property — "scale" is a shorthand, so drive the
      // two axes separately.
      const sxTo = gsap.quickTo(el, "scaleX", { duration: 0.4, ease: "power3.out" });
      const syTo = gsap.quickTo(el, "scaleY", { duration: 0.4, ease: "power3.out" });
      const sTo = (v: number) => {
        sxTo(v);
        syTo(v);
      };

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * STRENGTH);
        yTo((e.clientY - (r.top + r.height / 2)) * STRENGTH);
      };
      const enter = () => sTo(1.05);
      const leave = () => {
        xTo(0);
        yTo(0);
        sTo(1);
      };

      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
    };

    const scan = () =>
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach(bind);

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => mo.disconnect();
  }, []);

  return null;
}
