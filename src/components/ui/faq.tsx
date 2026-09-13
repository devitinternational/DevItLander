"use client";
import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import Reveal from "@/components/reveal";
import DrawDivider from "@/components/draw-divider";
import DecodeText from "@/components/decode-text";
import { FAQS } from "@/lib/site";
import { useBookingModalStore } from "@/hooks/use-booking-modal";

const faqs = FAQS;

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[number];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const answer = useRef<HTMLDivElement>(null);
  const icon = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!answer.current) return;
      if (prefersReducedMotion()) {
        gsap.set(answer.current, { height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 });
        gsap.set(icon.current, { rotate: isOpen ? 45 : 0 });
        return;
      }
      gsap.to(icon.current, { rotate: isOpen ? 45 : 0, duration: 0.25, ease: "power2.out" });
      if (isOpen) {
        gsap.to(answer.current, {
          height: "auto",
          opacity: 1,
          duration: 0.35,
          ease: "power2.out",
        });
      } else {
        gsap.to(answer.current, { height: 0, opacity: 0, duration: 0.3, ease: "power2.inOut" });
      }
    },
    { dependencies: [isOpen] }
  );

  return (
    <div className="group relative" data-testid={`faq-item-${index}`}>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full text-left flex items-center gap-4 py-6 focus:outline-none"
        id={`faq-btn-${index}`}
      >
        <span
          aria-hidden="true"
          className="shrink-0 w-8 font-mono text-sm text-[#fcbd1c]/30 group-hover:text-[#fcbd1c]/70 transition-colors tabular-nums"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex-1 font-display font-semibold text-base md:text-lg text-foreground leading-snug group-hover:text-[#fcbd1c] transition-colors duration-200">
          {faq.question}
        </span>
        <span className="shrink-0 w-7 h-7 flex items-center justify-center">
          <span ref={icon} className="flex">
            <Plus className="w-4 h-4 text-[#fcbd1c]" />
          </span>
        </span>
      </button>

      <div
        ref={answer}
        className="overflow-hidden"
        style={{ height: 0, opacity: 0 }}
        id={`faq-answer-${index}`}
      >
        <p className="pb-6 pl-12 pr-8 text-foreground/80 leading-relaxed text-sm md:text-base font-body">
          {faq.answer}
        </p>
      </div>

      <div className="h-px w-full bg-border/40 group-last:hidden" />
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const onBookDemoClick = useBookingModalStore((s) => s.openModal);
  const spot = useRef<HTMLDivElement>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  // Soft spotlight that tracks the cursor across the accordion (desktop only).
  const onSpot = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = spot.current;
    if (!el || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.background = `radial-gradient(360px circle at ${e.clientX - r.left}px ${
      e.clientY - r.top
    }px, rgba(252,189,28,0.10), transparent 70%)`;
    el.style.opacity = "1";
  };
  const offSpot = () => {
    if (spot.current) spot.current.style.opacity = "0";
  };

  return (
    <section id="faq" className="relative pt-20 pb-32" data-testid="section-faq">
      <DrawDivider />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[#fcbd1c]/4 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-20 items-start">
          <Reveal stagger={0.08}>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground tracking-wider uppercase">
              <span className="h-px w-8 bg-[#fcbd1c]" />
              <DecodeText>FAQ</DecodeText>
            </span>
            <h2
              className="font-display font-[800] text-4xl md:text-6xl mt-4 tracking-[0.01em] leading-[1.05]"
              data-testid="text-faq-title"
            >
              Got <span className="font-serif italic font-medium text-[#fcbd1c]">Questions?</span>
            </h2>
            <p className="mt-6 text-[16px] lg:text-[18px] text-muted-foreground max-w-sm font-body">
              The things every client asks before we start, answered straight.
            </p>
            <p className="mt-8 text-sm text-muted-foreground">
              Anything else?{" "}
              <button
                onClick={onBookDemoClick}
                className="text-[#fcbd1c] underline underline-offset-4 hover:opacity-80 transition-opacity duration-150 font-medium"
              >
                Send an email
              </button>
            </p>
          </Reveal>

          <div className="relative" onPointerMove={onSpot} onPointerLeave={offSpot}>
            <div
              ref={spot}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
            />
            <Reveal className="relative z-10 border-t border-border/40">
              {faqs.map((faq, i) => (
                <FAQItem
                  key={i}
                  faq={faq}
                  index={i}
                  isOpen={openIndex === i}
                  onToggle={() => toggle(i)}
                />
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
