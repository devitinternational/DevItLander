"use client";

import { useRef } from "react";
import { useGSAP, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>*#";

/**
 * Scramble-decode text. Renders `children` as-is for SSR/SEO, then on scroll-in
 * briefly scrambles the characters before resolving to the final string. Used on
 * mono eyebrows. Reduced-motion → no scramble. REVERT: replace <DecodeText> with
 * its plain text child, delete this file.
 */
export default function DecodeText({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const final = children;
      let frame = 0;
      let raf = 0;
      let interval: ReturnType<typeof setInterval> | null = null;

      const run = () => {
        if (interval) return;
        frame = 0;
        interval = setInterval(() => {
          frame++;
          const progress = frame / 12;
          const out = final
            .split("")
            .map((ch, i) => {
              if (ch === " ") return " ";
              return i < progress * final.length
                ? ch
                : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join("");
          el.textContent = out;
          if (frame >= 13) {
            el.textContent = final;
            if (interval) clearInterval(interval);
            interval = null;
          }
        }, 35);
      };

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => {
          raf = requestAnimationFrame(run);
        },
      });

      return () => {
        st.kill();
        if (interval) clearInterval(interval);
        if (raf) cancelAnimationFrame(raf);
      };
    },
    { scope: ref }
  );

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}
