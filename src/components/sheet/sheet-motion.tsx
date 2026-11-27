"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion, onIdle } from "@/lib/gsap";
import { useStartBrief } from "@/hooks/use-brief";
import { SITE } from "@/lib/site";

/*
 * The page's one motion grammar, orchestrated in one place:
 *   draw   — dimension lines extend from their label   ([data-dim] .dim-line)
 *   sweep  — highlighter markup sweeps across a phrase  ([data-mark])
 *   stamp  — a rubber stamp lands                       ([data-stamp])
 *   stack  — on desktop, each sheet pins as it ends and the next sheet slides
 *            over it, like turning a drawing set         ([data-stack])
 * Everything is visible by default; motion only runs when allowed. The
 * floating title block tracks the current sheet number and title.
 */

const EASE = "expo.out"; // ≈ cubic-bezier(0.23, 1, 0.32, 1)

export default function SheetMotion() {
  const hud = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const startBrief = useStartBrief();
  // Wire triggers after hydration settles; content is fully visible meanwhile.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(false);
    return onIdle(() => setReady(true));
  }, [pathname]);

  useGSAP(
    () => {
      if (!ready) return;
      const sheets = gsap.utils.toArray<HTMLElement>("[data-sheet]");
      const total = sheets.length;

      // Floating title block: current sheet (runs even under reduced motion).
      const num = hud.current?.querySelector<HTMLElement>("[data-hud-number]");
      const ttl = hud.current?.querySelector<HTMLElement>("[data-hud-title]");
      const idx = hud.current?.querySelector<HTMLElement>("[data-hud-index]");
      const show = (sheet: HTMLElement, i: number) => {
        if (!num || !ttl || !idx) return;
        num.textContent = sheet.dataset.sheet ?? "";
        ttl.textContent = sheet.dataset.sheetTitle ?? "";
        idx.textContent = `${i + 1} of ${total}`;
        // Hide the floating CTA while the brief itself is on screen.
        hud.current?.toggleAttribute("data-on-brief", sheet.id === "brief");
      };
      hud.current?.toggleAttribute("data-set", total >= 3);
      if (sheets[0]) show(sheets[0], 0);
      sheets.forEach((sheet, i) => {
        ScrollTrigger.create({
          trigger: sheet,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && show(sheet, i),
        });
      });

      if (prefersReducedMotion()) {
        document.documentElement.classList.remove("motion-ok");
        return;
      }

      // draw
      ScrollTrigger.batch("[data-dim]", {
        once: true,
        start: "top 88%",
        onEnter: (els) =>
          gsap.fromTo(
            els.flatMap((el) => Array.from(el.querySelectorAll(".dim-line"))),
            { scale: 0 },
            { scale: 1, duration: 0.9, ease: EASE, stagger: 0.04 }
          ),
      });

      // draw: programme bars extend from week 0
      ScrollTrigger.batch("[data-bar]", {
        once: true,
        start: "top 90%",
        onEnter: (els) => gsap.from(els, { scaleX: 0, duration: 1.1, ease: EASE, stagger: 0.08 }),
      });

      // sweep
      gsap.utils.toArray<HTMLElement>("[data-mark]").forEach((el) => {
        gsap.fromTo(
          el,
          { backgroundSize: "0% 0.62em" },
          {
            backgroundSize: "100% 0.62em",
            duration: 0.85,
            ease: "power3.inOut",
            delay: 0.15,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });

      // stamp
      gsap.utils.toArray<HTMLElement>("[data-stamp]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.6, autoAlpha: 0, rotate: -14 },
          {
            scale: 1,
            autoAlpha: 1,
            rotate: -6,
            duration: 0.32,
            ease: "power4.in",
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
          }
        );
      });

      // stack (desktop only; tall sheets opt out by omitting data-stack)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-stack]").forEach((sheet) => {
          const face = sheet.querySelector<HTMLElement>("[data-sheet-face]");
          const next = sheet.nextElementSibling as HTMLElement | null;
          if (!face || !next) return;
          ScrollTrigger.create({
            trigger: sheet,
            start: () => (sheet.offsetHeight <= window.innerHeight ? "top top" : "bottom bottom"),
            endTrigger: next,
            end: "top top",
            pin: true,
            pinSpacing: false,
          });
          gsap.to(face, {
            scale: 0.965,
            opacity: 0.55,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
          });
        });
      });
    },
    { dependencies: [pathname, ready], revertOnUpdate: true }
  );

  return (
    <div
      ref={hud}
      aria-label="Current sheet"
      className="group fixed bottom-4 right-4 z-40 hidden w-[17.5rem] data-[set]:lg:block border-[1.5px] rule-ink bg-card text-card-foreground shadow-[0_10px_30px_-12px_hsl(var(--foreground)/0.45)]"
    >
      <div className="grid grid-cols-[1fr_auto] border-b rule-hair">
        <div className="px-3 py-2">
          <p className="annot text-[10px] text-muted-foreground">DevIt International</p>
          <p className="mt-0.5 truncate font-display text-sm font-bold" data-hud-title>
            Cover
          </p>
        </div>
        <div className="border-l rule-hair px-3 py-2 text-right">
          <p className="annot text-[10px] text-muted-foreground" data-hud-index>
            1 of 8
          </p>
          <p className="mt-0.5 font-display text-sm font-extrabold font-wide" data-hud-number>
            A-001
          </p>
        </div>
      </div>
      <p className="annot flex justify-between border-b rule-hair px-3 py-1.5 text-[10px] text-muted-foreground">
        <span>Rev A</span>
        <span>Issued {SITE.issued}</span>
      </p>
      <button
        type="button"
        onClick={() => startBrief("hud")}
        className="btn btn-trace w-full rounded-none border-0 group-data-[on-brief]:hidden"
      >
        Start your brief
        <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M2 8h11M9 4l4 4-4 4" />
        </svg>
      </button>
      <p className="annot hidden px-3 py-2.5 text-[10px] text-muted-foreground group-data-[on-brief]:block">
        You are on the brief sheet
      </p>
    </div>
  );
}
