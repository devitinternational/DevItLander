"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, ScrollSmoother, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * ScrollSmoother wrapper. Renders the required #smooth-wrapper / #smooth-content
 * structure and creates a single smoother instance for the whole app.
 *
 * Fixed chrome (navbar, modals, scroll-to-top) must live OUTSIDE this component
 * so it isn't affected by the content transform.
 */
export default function SmoothScroller({ children }: { children: React.ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      // Respect reduced-motion: skip the smoothing entirely.
      if (prefersReducedMotion()) return;

      const smoother = ScrollSmoother.create({
        wrapper: wrapper.current!,
        content: content.current!,
        smooth: 1.2,
        effects: true, // enables data-speed / data-lag parallax attributes
        // allowNestedScroll lets inner scrollables (legal dialog, modals)
        // receive wheel/touch natively instead of the page hijacking them.
        normalizeScroll: { debounce: true, allowNestedScroll: true },
        smoothTouch: 0.1,
      });

      return () => smoother.kill();
    },
    { scope: wrapper }
  );

  // On route change: jump to top and re-measure all triggers once the new
  // content has painted.
  useGSAP(
    () => {
      const smoother = ScrollSmoother.get();
      if (smoother) smoother.scrollTo(0, false);
      else window.scrollTo(0, 0);
      // Defer refresh until layout settles for the freshly mounted route.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { dependencies: [pathname] }
  );

  return (
    <div id="smooth-wrapper" ref={wrapper}>
      <div id="smooth-content" ref={content}>
        {children}
      </div>
    </div>
  );
}
