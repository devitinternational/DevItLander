"use client";

import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/reveal";
import { useBookingModalStore } from "@/hooks/use-booking-modal";

/**
 * Shared end-of-page call to action. Reused by every inner page so the
 * conversion path is consistent. GSAP scroll-reveal via <Reveal>.
 */
export default function RevealCTA({
  title = "Have something in mind?",
  highlight = "Let's build it.",
  subtitle = "Tell us about your idea and we'll come back with clear next steps within 24 hours.",
}: {
  title?: string;
  highlight?: string;
  subtitle?: string;
}) {
  const openBooking = useBookingModalStore((s) => s.openModal);

  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px glow-line" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#fcbd1c] rounded-full opacity-[0.04] blur-[120px] pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <Reveal mask>
          <h2 className="font-display font-[800] text-3xl md:text-5xl lg:text-6xl tracking-[0.01em] leading-[1.05]">
            {title} <span className="font-serif italic font-medium text-[#fcbd1c]">{highlight}</span>
          </h2>
        </Reveal>
        <Reveal stagger={0.12}>
          <p className="mt-6 text-lg text-[#ECECEC] max-w-2xl mx-auto">{subtitle}</p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              data-magnetic
              className="w-full sm:w-auto bg-[#fcbd1c] border-0 text-black font-semibold"
            >
              <Link href="/contact">
                Start a project
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" data-magnetic onClick={openBooking} className="w-full sm:w-auto">
              <Calendar className="w-4 h-4 mr-2" />
              Book a call
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
