"use client";
import { useRef } from "react";
import { MessageSquare, PenTool, Code2, Rocket } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import Reveal from "@/components/reveal";
import DrawDivider from "@/components/draw-divider";
import DecodeText from "@/components/decode-text";
import { PROCESS_STEPS } from "@/lib/site";

const ICONS = { MessageSquare, PenTool, Code2, Rocket } as const;

export default function Process() {
  const grid = useRef<HTMLDivElement>(null);

  // Signature: the playbook assembles itself. A connective line draws via DrawSVG
  // tied to scroll while each step's icon + number settle in sequence.
  useGSAP(
    () => {
      const root = grid.current;
      if (!root) return;

      const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-step]"));
      const lines = root.querySelectorAll<SVGPathElement>("[data-connector]");

      if (prefersReducedMotion()) {
        gsap.set(lines, { drawSVG: "100%" });
        gsap.set(steps, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(lines, { drawSVG: "0%" });
      gsap.set(steps, { opacity: 0, y: 40 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 75%",
          end: "bottom 70%",
          scrub: 0.6,
        },
      });

      steps.forEach((step, i) => {
        tl.to(step, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, i * 0.5);
        if (lines[i]) {
          tl.to(lines[i], { drawSVG: "100%", duration: 0.5, ease: "none" }, i * 0.5 + 0.25);
        }
      });
    },
    { scope: grid }
  );

  return (
    <section id="process" className="relative pt-20 pb-32" data-testid="section-process">
      <DrawDivider />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal className="text-center mb-20" stagger={0.1}>
          <span className="text-sm font-mono text-[#fcbd1c] tracking-wider uppercase">
            <DecodeText>How we work</DecodeText>
          </span>
          <h2
            className="font-display font-[800] text-4xl md:text-6xl lg:text-7xl mt-4 tracking-[0.01em] leading-[1.05]"
            data-testid="text-process-title"
          >
            The <span className="font-serif italic font-medium text-[#fcbd1c]">Playbook</span>
          </h2>
          <p className="mt-6 text-lg text-[#ECECEC] max-w-2xl mx-auto">
            No surprises, just results. Every project follows a clear, proven process, so you
            always know exactly what is happening and what comes next.
          </p>
        </Reveal>

        <div ref={grid} className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Desktop connective line — drawn segment-by-segment via DrawSVG */}
          <svg
            aria-hidden="true"
            className="hidden lg:block absolute left-0 right-0 top-8 w-full h-4 -z-0 pointer-events-none"
            viewBox="0 0 1000 16"
            preserveAspectRatio="none"
            fill="none"
          >
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                data-connector
                d={`M${130 + i * 250} 8C${190 + i * 250} 3 ${320 + i * 250} 13 ${380 + i * 250} 8`}
                stroke="#fcbd1c"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.5"
              />
            ))}
          </svg>

          {PROCESS_STEPS.map((step, i) => {
            const Icon = ICONS[step.icon];
            return (
              <div key={step.step} data-step className="relative z-10" data-testid={`process-step-${i}`}>
                {/* Mobile vertical connector */}
                {i < PROCESS_STEPS.length - 1 && (
                  <svg
                    aria-hidden="true"
                    className="lg:hidden absolute left-1/2 -translate-x-1/2 top-16 w-4 h-12 pointer-events-none"
                    viewBox="0 0 16 48"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <path
                      data-connector
                      d="M8 2C5 18 11 30 8 46"
                      stroke="#fcbd1c"
                      strokeWidth="2"
                      strokeLinecap="round"
                      opacity="0.5"
                    />
                  </svg>
                )}

                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-md bg-[#fcbd1c]/10 flex items-center justify-center border border-[#ffff00]/15 backdrop-blur-sm">
                      <Icon className="w-7 h-7 text-[#fcbd1c]" />
                    </div>
                    <span className="absolute -top-2 -right-2 text-xs font-mono text-[#fcbd1c] bg-background px-1.5 py-0.5 rounded-md border border-border/50">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#ECECEC] leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
