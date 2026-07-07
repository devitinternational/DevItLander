"use client";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion, scrollToSection } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import ShaderHeroBg from "@/components/shader-hero-bg";
import TextRotate from "@/components/ui/text-rotate";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  // Editorial intro — lines settle up with a weighted ease. TextRotate handles
  // the rotating word; we only stagger the surrounding blocks in.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-hero-rise]", {
        yPercent: 120,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.1,
      });
      gsap.from("[data-hero-fade]", {
        opacity: 0,
        y: 18,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        delay: 0.6,
      });
    },
    { scope: root }
  );

  return (
    <section
      className="relative min-h-[100dvh] flex items-end overflow-hidden bg-background"
      data-testid="section-hero"
    >
      {/* Signature shader (WebGL) with CSS/reduced-motion fallback baked in. */}
      <ShaderHeroBg />
      {/* Legibility scrim under the headline. */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background pointer-events-none" />

      <div
        ref={root}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-40 md:pt-48 pb-24 md:pb-28"
      >
        <div className="flex flex-col items-start text-left">
          {/* Eyebrow — mono, quiet; the yellow lives in the headline's one word */}
          <div className="overflow-hidden" data-hero-fade>
            <span className="inline-flex items-center gap-3 font-mono text-xs md:text-sm uppercase tracking-[0.25em] text-muted-foreground">
              <span className="h-px w-10 bg-[#fcbd1c]" />
              Software studio · Malaysia
            </span>
          </div>

          <h1 className="mt-8 w-full" data-testid="text-hero-title">
            <span className="sr-only">
              Software Without Limits. DevIt is a web, mobile app, and software
              development studio.
            </span>
            <span
              aria-hidden="true"
              className="font-display uppercase leading-[0.98] tracking-[-0.01em] text-foreground text-[clamp(2.6rem,9.5vw,9rem)] flex flex-col items-start"
            >
              <span className="block overflow-hidden">
                <span className="block font-[800]" data-hero-rise>
                  Software
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="block font-[800] pl-[0.06em]" data-hero-rise>
                  Without
                </span>
              </span>
              <span className="block font-[900] text-[#fcbd1c]">
                <TextRotate
                  texts={["Limits", "Excuses", "Rework"]}
                  rotationInterval={3600}
                  staggerFrom="last"
                  staggerDuration={0.025}
                  splitLevelClassName="pb-[0.08em]"
                />
              </span>
            </span>
          </h1>

          <div className="mt-12 grid md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-end w-full">
            <div className="max-w-2xl">
              {/* Serif italic lede — the editorial accent voice */}
              <p
                className="font-serif italic text-2xl md:text-3xl text-foreground/90 leading-snug"
                data-hero-fade
                data-testid="text-hero-description"
              >
                Turning ideas into products people actually use.
              </p>

              <p
                className="mt-5 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
                data-hero-fade
              >
                As a web and mobile app development studio, we design, build, and ship software without limits. We deliver branding, web platforms, and SEO for teams across Malaysia, Singapore, and India, from first sketch to production.
              </p>
            </div>

            <div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0"
              data-hero-fade
            >
              <Button
                size="lg"
                data-magnetic
                onClick={() => scrollToSection("#contact")}
                className="bg-[#fcbd1c] border-0 text-black font-semibold text-base px-8"
                data-testid="button-hero-start"
              >
                Start a project
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                data-magnetic
                onClick={() => scrollToSection("#work")}
                className="text-base px-8"
                data-testid="button-hero-work"
              >
                View our work
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue — bottom right, out of the composition's way */}
      <div
        className="absolute bottom-8 right-6 lg:right-8 z-10 hidden md:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground select-none"
        aria-hidden="true"
        data-hero-fade
      >
        Scroll
        <span className="relative h-10 w-px bg-border overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-4 bg-[#fcbd1c] animate-scroll-cue" />
        </span>
      </div>
    </section>
  );
}
