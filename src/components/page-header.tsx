"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, SplitText, prefersReducedMotion } from "@/lib/gsap";
import DrawRule from "@/components/draw-rule";

type Crumb = { name: string; path: string };

/**
 * Shared hero header for inner pages. The H1 reveals per-character with GSAP
 * SplitText; eyebrow, intro and breadcrumbs fade up. All motion is gated on
 * prefers-reduced-motion. Matches the BreadcrumbList JSON-LD each page emits.
 */
export default function PageHeader({
  eyebrow,
  title,
  highlight,
  intro,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  intro?: string;
  crumbs?: Crumb[];
}) {
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !root.current) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(root.current.querySelectorAll("[data-fade]"), {
        y: 14,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
      });

      let split: SplitText | null = null;
      if (heading.current) {
        split = new SplitText(heading.current, { type: "chars,words" });
        tl.from(
          split.chars,
          {
            yPercent: 120,
            opacity: 0,
            duration: 0.8,
            ease: "power4.out",
            stagger: 0.018,
          },
          0.1
        );
      }

      return () => split?.revert();
    },
    { scope: root }
  );

  return (
    <header ref={root} className="relative pt-40 md:pt-48 pb-16 overflow-hidden">
      <div
        data-speed="0.85"
        className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#fcbd1c] rounded-full opacity-[0.04] blur-[120px] pointer-events-none"
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6" data-fade>
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-2">
                  {i > 0 && <span className="text-[#fcbd1c]/50">/</span>}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.path} className="hover:text-[#fcbd1c] transition-colors">
                      {c.name}
                    </Link>
                  ) : (
                    <span className="text-foreground">{c.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <span
          data-fade
          className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground tracking-wider uppercase"
        >
          <span className="h-px w-8 bg-[#fcbd1c]" />
          {eyebrow}
        </span>

        <h1
          ref={heading}
          className="font-display font-[800] text-5xl md:text-7xl lg:text-8xl mt-4 tracking-[0.01em] leading-[1.02] max-w-5xl"
        >
          {title}{" "}
          {highlight && (
            <span className="relative inline-block font-serif italic font-medium text-[#fcbd1c]">
              {highlight}
              <DrawRule
                className="absolute -bottom-1 left-0 w-full h-3"
                strokeWidth={5}
                delay={0.5}
              />
            </span>
          )}
        </h1>

        {intro && (
          <p
            data-fade
            className="mt-8 text-lg md:text-xl text-[#ECECEC] max-w-2xl leading-relaxed"
          >
            {intro}
          </p>
        )}
      </div>
    </header>
  );
}
