"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * Scroll-velocity skew. Elements marked `data-skew` skew slightly in the
 * direction of scroll momentum and settle back to flat when it stops — the
 * classic awwwards "the page has weight" feel. Re-scans on route change.
 *
 * Disabled under reduced-motion. REVERT: remove <ScrollSkew /> from
 * site-chrome.tsx, delete this file, strip the harmless `data-skew` attributes.
 */
export default function ScrollSkew() {
  const pathname = usePathname();
  const idle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const targets = gsap.utils.toArray<HTMLElement>("[data-skew]");
      if (!targets.length) return;

      gsap.set(targets, { transformOrigin: "center center", force3D: true });
      const setters = targets.map((t) =>
        gsap.quickTo(t, "skewY", { duration: 0.5, ease: "power3.out" })
      );

      const st = ScrollTrigger.create({
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-5, 5, self.getVelocity() / -350);
          setters.forEach((s) => s(v));
          clearTimeout(idle.current);
          idle.current = setTimeout(() => setters.forEach((s) => s(0)), 120);
        },
      });

      return () => {
        st.kill();
        clearTimeout(idle.current);
      };
    },
    { dependencies: [pathname] }
  );

  return null;
}
