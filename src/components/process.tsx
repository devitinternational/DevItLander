"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Reveal from "@/components/reveal";
import DrawDivider from "@/components/draw-divider";
import DecodeText from "@/components/decode-text";
import { PROCESS_STEPS } from "@/lib/site";

/**
 * The playbook as a pinned horizontal sequence (desktop + motion): the section
 * pins while the four steps slide past, a hairline progress bar filling in
 * step. Mobile and reduced-motion get a plain vertical stack of the same
 * panels — no pin, no horizontal scroll.
 */
export default function Process() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (!track.current || !viewport.current) return;
          const amount = () =>
            track.current!.scrollWidth - viewport.current!.clientWidth;

          gsap.to(track.current, {
            x: () => -amount(),
            ease: "none",
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: () => "+=" + amount(),
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progress.current) {
                  progress.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });
        }
      );
      return () => mm.revert();
    },
    { scope: section }
  );

  return (
    <section
      id="process"
      ref={section}
      className="relative pt-20 pb-24 lg:min-h-screen lg:flex lg:flex-col lg:justify-center lg:pt-0 lg:pb-0 overflow-hidden"
      data-testid="section-process"
    >
      <DrawDivider />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal className="mb-14 lg:mb-16" stagger={0.1}>
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground tracking-wider uppercase">
            <span className="h-px w-8 bg-[#fcbd1c]" />
            <DecodeText>How we work</DecodeText>
          </span>
          <div className="flex flex-wrap items-end justify-between gap-6 mt-4">
            <h2
              className="font-display font-[800] text-4xl md:text-6xl lg:text-7xl tracking-[0.01em] leading-[1.05]"
              data-testid="text-process-title"
            >
              The <span className="font-serif italic font-medium text-[#fcbd1c]">Playbook</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-md lg:text-right">
              Four steps, no surprises. You always know what is happening and
              what comes next.
            </p>
          </div>
          {/* Progress hairline — fills as the track scrubs */}
          <span className="hidden lg:block relative mt-10 h-px w-full bg-border/60 overflow-hidden">
            <span
              ref={progress}
              className="absolute inset-0 bg-[#fcbd1c] origin-left"
              style={{ transform: "scaleX(0)" }}
            />
          </span>
        </Reveal>
      </div>

      <div ref={viewport} className="w-full max-w-7xl mx-auto px-6 lg:px-8 overflow-hidden">
        <div
          ref={track}
          className="flex flex-col gap-12 lg:flex-row lg:gap-0 lg:w-max"
        >
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={step.step}
              className="relative lg:w-[min(480px,38vw)] lg:shrink-0 lg:pr-16 border-l border-border/40 pl-6 lg:pl-8"
              data-testid={`process-step-${i}`}
            >
              <span
                aria-hidden="true"
                className="block font-display font-[900] leading-none text-[5rem] lg:text-[7rem] text-white/[0.06] select-none"
              >
                {step.step}
              </span>
              <h3 className="font-display font-[800] text-2xl lg:text-3xl text-foreground -mt-6 lg:-mt-8">
                {step.title}
              </h3>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed max-w-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
