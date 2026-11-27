"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, prefersReducedMotion, setLenis, onIdle } from "@/lib/gsap";

/**
 * Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger and Lenis share
 * one clock. Unlike the old ScrollSmoother there is no transformed wrapper:
 * the window scrolls natively, so `position: sticky`, anchor links and
 * find-in-page work, and fixed chrome can live anywhere.
 *
 * Touch devices keep native momentum (syncTouch off). Reduced motion skips
 * Lenis entirely. Scrollable overlays opt out with `data-lenis-prevent`.
 */
export default function SmoothScroller({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let teardown = () => {};
    // Start smoothing once the main thread is idle: never during hydration.
    const cancel = onIdle(() => {
      const lenis = new Lenis({ autoRaf: false, lerp: 0.11, wheelMultiplier: 1, allowNestedScroll: true });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // [data-speed] parallax (replaces ScrollSmoother effects). 1 = static,
      // <1 lags behind the scroll, >1 runs ahead. Transform only.
      const tweens = gsap.utils.toArray<HTMLElement>("[data-speed]").map((el) => {
        const speed = parseFloat(el.dataset.speed || "1");
        return gsap.fromTo(
          el,
          { yPercent: (1 - speed) * -40 },
          {
            yPercent: (1 - speed) * 40,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
      teardown = () => {
        tweens.forEach((t) => t.scrollTrigger?.kill());
        gsap.ticker.remove(tick);
        lenis.destroy();
        setLenis(null);
      };
    });
    return () => {
      cancel();
      teardown();
    };
  }, []);

  // On route change: jump to top, then re-measure triggers once laid out.
  useEffect(() => {
    window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <>{children}</>;
}
