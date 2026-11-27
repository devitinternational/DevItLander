"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import logo from "@/assets/images/DevItLHMMSquareTransparentYellow.png";

/**
 * Enter-wipe page transition. On every route change a brand-colored panel covers
 * the viewport (logo flashing at center) then wipes away from the top, revealing
 * the new page. Purely decorative, pointer-events-none, skipped under reduced-motion.
 *
 * REVERT: this replaced a logo-less version — to go back, drop the <Image>/logo
 * layer and the logo tween below.
 */
export default function PageTransition() {
  const panel = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Skip the very first mount: covering the page on first load hid the hero
  // behind a solid panel for ~1.5s and made the loader logo the LCP element.
  // The wipe now only plays on in-app navigation, and is kept short (~0.65s).
  const firstRun = useRef(true);

  useGSAP(
    () => {
      if (!panel.current) return;
      if (firstRun.current) {
        firstRun.current = false;
        return;
      }
      if (prefersReducedMotion()) {
        gsap.set(panel.current, { scaleY: 0 });
        gsap.set(mark.current, { opacity: 0 });
        return;
      }
      const tl = gsap.timeline();
      tl.set(panel.current, { scaleY: 1, transformOrigin: "top" })
        .fromTo(
          mark.current,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" }
        )
        .to(mark.current, { opacity: 0, duration: 0.15, ease: "power2.in" }, "+=0.05")
        .to(panel.current, { scaleY: 0, duration: 0.45, ease: "power4.inOut" }, "<");
    },
    { dependencies: [pathname] }
  );

  return (
    <div className="fixed inset-0 z-[60] pointer-events-none" aria-hidden="true">
      <div
        ref={panel}
        className="absolute inset-0 bg-brand"
        style={{ transform: "scaleY(0)" }}
      />
      <div
        ref={mark}
        className="absolute inset-0 flex items-center justify-center"
        style={{ opacity: 0 }}
      >
        <Image src={logo} alt="" sizes="96px" loading="eager" className="h-24 w-auto object-contain" />
      </div>
    </div>
  );
}
