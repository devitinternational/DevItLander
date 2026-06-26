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
        className="w-full text-left flex justify-center md:justify-start items-center py-6 focus:outline-none relative"
        id={`faq-btn-${index}`}
      >
        <span
          aria-hidden="true"
          className="hidden md:block shrink-0 w-10 font-mono text-sm text-[#fcbd1c]/30 group-hover:text-[#fcbd1c]/70 transition-colors tabular-nums"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="shrink-0 inline-flex items-center justify-center w-24 px-2 py-1 rounded-md text-[9px] font-mono tracking-widest uppercase bg-[#fcbd1c]/10 text-[#fcbd1c] border border-[#fcbd1c]/15 truncate">
          {faq.category}
        </span>
        <span className="hidden md:block md:ml-4 flex-1 font-display font-semibold text-lg text-foreground leading-snug group-hover:text-[#fcbd1c] transition-colors duration-200">
          {faq.question}
        </span>
        <span className="absolute right-0 top-1/2 -translate-y-1/2 md:static md:translate-y-0 shrink-0 md:ml-2 w-7 h-7 rounded-md border border-border/60 flex items-center justify-center transition-all duration-200 group-hover:border-[#fcbd1c]/40">
          <span ref={icon} className="flex">
            <Plus className="w-3.5 h-3.5 text-[#fcbd1c]" />
          </span>
        </span>
      </button>

      <div
        ref={answer}
        className="overflow-hidden"
        style={{ height: 0, opacity: 0 }}
        id={`faq-answer-${index}`}
      >
        <div className="md:hidden flex flex-col items-center text-center px-4 pb-4">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#fcbd1c]/40 to-transparent mb-5" />
          <span className="font-display font-semibold text-xs text-foreground leading-tight mb-2">
            {faq.question}
          </span>
        </div>
        <p className="pb-6 md:pl-[calc(6rem+1rem)] md:pr-10 text-foreground/80 leading-relaxed text-sm md:text-base font-body text-center md:text-left px-4 md:px-0">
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

      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <Reveal className="text-center mb-14" stagger={0.08}>
          <span className="text-sm font-mono text-[#fcbd1c] tracking-wider uppercase"><DecodeText>FAQ</DecodeText></span>
          <h2
            className="font-display font-[800] text-4xl md:text-6xl lg:text-7xl mt-4 tracking-[0.01em] leading-[1.05]"
            data-testid="text-faq-title"
          >
            Got <span className="font-serif italic font-medium text-[#fcbd1c]">Questions?</span>
          </h2>
          <p className="mt-6 text-[16px] lg:text-[18px] text-[#ECECEC] max-w-2xl mx-auto font-body">
            Start Here.
          </p>
        </Reveal>

        <div className="relative" onPointerMove={onSpot} onPointerLeave={offSpot}>
          <div
            ref={spot}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 rounded-2xl opacity-0 transition-opacity duration-300"
          />
          <Reveal className="relative z-10 rounded-2xl border border-border/50 bg-card/40 overflow-hidden divide-y divide-border/40 px-6 md:px-10">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            ))}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#fcbd1c]/20 to-transparent" />
          </Reveal>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-10">
          Still have questions?{" "}
          <button
            onClick={onBookDemoClick}
            className="text-[#fcbd1c] underline underline-offset-4 hover:opacity-80 transition-opacity duration-150 font-medium"
          >
            Send an Email
          </button>
        </p>
      </div>
    </section>
  );
}
