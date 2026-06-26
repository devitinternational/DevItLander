"use client";
import { useRef, useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { gsap, useGSAP, ScrollSmoother, prefersReducedMotion } from "@/lib/gsap";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const pulse = useRef<HTMLSpanElement>(null);
  const face = useRef<HTMLSpanElement>(null);
  const ring = useRef<HTMLSpanElement>(null);

  // Track scroll position via native scroll (ScrollSmoother keeps it in sync).
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ambient pulse loop.
  useGSAP(() => {
    if (!pulse.current || prefersReducedMotion()) return;
    gsap.to(pulse.current, {
      scale: 1.3,
      opacity: 0,
      duration: 1.2,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
    });
  });

  // Show / hide on visibility change.
  useGSAP(
    () => {
      if (!btn.current) return;
      gsap.to(btn.current, {
        autoAlpha: visible ? 1 : 0,
        scale: visible ? 1 : 0.6,
        y: visible ? 0 : 20,
        duration: 0.4,
        ease: "power3.out",
      });
    },
    { dependencies: [visible] }
  );

  const handleClick = () => {
    const smoother = ScrollSmoother.get();
    if (smoother) smoother.scrollTo(0, true);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onEnter = () => {
    if (prefersReducedMotion()) return;
    gsap.to(face.current, { backgroundColor: "#fcbd1c", duration: 0.25 });
    gsap.to(ring.current, { scale: 1.55, opacity: 0.18, duration: 0.4, ease: "power2.out" });
  };
  const onLeave = () => {
    if (prefersReducedMotion()) return;
    gsap.to(face.current, { backgroundColor: "rgba(252,189,28,0.12)", duration: 0.25 });
    gsap.to(ring.current, { scale: 1, opacity: 0, duration: 0.4, ease: "power2.out" });
  };

  return (
    <button
      ref={btn}
      onClick={handleClick}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      aria-label="Scroll to top"
      data-testid="button-scroll-to-top"
      className="fixed bottom-8 right-8 z-50 group invisible opacity-0"
      style={{ WebkitTapHighlightColor: "transparent" }}
    >
      <span
        ref={ring}
        className="absolute inset-0 rounded-full bg-[#fcbd1c] pointer-events-none opacity-0"
        aria-hidden
      />
      <span
        ref={pulse}
        className="absolute inset-0 rounded-full bg-[#fcbd1c] pointer-events-none opacity-[0.12]"
        aria-hidden
      />
      <span
        ref={face}
        className="relative flex items-center justify-center w-12 h-12 rounded-full border border-[#fcbd1c]/60 backdrop-blur-md overflow-hidden"
        style={{ backgroundColor: "rgba(252,189,28,0.12)" }}
      >
        <span
          className="absolute inset-0 pointer-events-none opacity-60 group-hover:opacity-0 transition-opacity duration-200"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(252,189,28,0.35) 1px, transparent 0)",
            backgroundSize: "6px 6px",
          }}
          aria-hidden
        />
        <ArrowUp
          className="relative z-10 w-4 h-4 text-[#fcbd1c] group-hover:text-black transition-colors duration-200"
          strokeWidth={2.5}
        />
      </span>
    </button>
  );
}
