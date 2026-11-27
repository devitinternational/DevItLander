"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { X, Calendar, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

// ─── CONFIG ────────────────────────────────────────────────────────────────
// Option A: Set your Calendly URL here and USE_CALENDLY = true
// Option B: Set USE_CALENDLY = false to use the built-in form instead
const CALENDLY_URL = "https://calendly.com/your-username/free-consultation";
const USE_CALENDLY = false; // flip to true once you have a Calendly account
// ───────────────────────────────────────────────────────────────────────────

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const perks = [
  { icon: Clock, text: "30-min focused session" },
  { icon: Calendar, text: "Pick a time that suits you" },
  { icon: Zap, text: "Zero commitment, all value" },
];

function CalendlyEmbed() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="calendly-inline-widget w-full"
      data-url={`${CALENDLY_URL}?hide_event_type_details=1&hide_gdpr_banner=1&background_color=0a0a0a&text_color=ffffff&primary_color=fcbd1c`}
      style={{ minWidth: "320px", height: "620px" }}
    />
  );
}

function BookingForm({ onClose }: { onClose: () => void }) {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);

  const slots = [
    "Morning (9am to 12pm)",
    "Afternoon (1pm to 5pm)",
    "Evening (6pm to 9pm)",
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    const form = e.target as HTMLFormElement;

    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      slot: (form.elements.namedItem("slot") as HTMLSelectElement).value,
      about: (form.elements.namedItem("about") as HTMLTextAreaElement).value,
      type: "consultation",
      // Honeypot — left empty by real users; bots that auto-fill it get rejected.
      company: (form.elements.namedItem("company") as HTMLInputElement)?.value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Contact API ${res.status}`);
      toast({
        title: "Booking request sent!",
        description: "We'll confirm your slot within a few hours.",
      });
      onClose();
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please email us directly at tech@devitinternational.com",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-2">
      {/* Honeypot: hidden from users, attractive to bots. Must stay empty. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium text-foreground/80 mb-1.5 block">
            Name
          </label>
          <Input
            name="name"
            placeholder="Your name"
            required
            className="bg-background/60 border-border/40 h-10 text-sm"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground/80 mb-1.5 block">
            Email
          </label>
          <Input
            name="email"
            type="email"
            placeholder="you@company.com"
            required
            className="bg-background/60 border-border/40 h-10 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground/80 mb-1.5 block">
          Preferred time slot
        </label>
        <select
          name="slot"
          required
          defaultValue=""
          className="w-full h-10 rounded-md border border-border/40 bg-background/60 px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand/50"
        >
          <option value="" disabled>
            Pick a time of day
          </option>
          {slots.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground/80 mb-1.5 block">
          What's your project about?
        </label>
        <Textarea
          name="about"
          placeholder="Give us a quick overview and we'll come prepared."
          rows={3}
          required
          className="bg-background/60 border-border/40 resize-none text-sm"
        />
      </div>

      <Button
        type="submit"
        disabled={sending}
        className="w-full bg-brand text-black font-semibold border-0 h-11 mt-1"
      >
        {sending ? (
          <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
        ) : (
          "Request My Free Call →"
        )}
      </Button>
    </form>
  );
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  // Keep mounted through the exit animation.
  const [mounted, setMounted] = useState(isOpen);
  const backdrop = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) setMounted(true);
  }, [isOpen]);

  // Lock body scroll while mounted
  useEffect(() => {
    if (mounted) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mounted]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Enter / exit animations driven by isOpen.
  useGSAP(
    () => {
      if (!mounted || !backdrop.current || !panel.current) return;
      if (prefersReducedMotion()) {
        if (!isOpen) setMounted(false);
        return;
      }
      if (isOpen) {
        gsap.to(backdrop.current, { autoAlpha: 1, duration: 0.2 });
        gsap.fromTo(
          panel.current,
          { autoAlpha: 0, scale: 0.95, y: 16 },
          { autoAlpha: 1, scale: 1, y: 0, duration: 0.25, ease: "power3.out" }
        );
      } else {
        gsap.to(backdrop.current, { autoAlpha: 0, duration: 0.2 });
        gsap.to(panel.current, {
          autoAlpha: 0,
          scale: 0.95,
          y: 16,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => setMounted(false),
        });
      }
    },
    { dependencies: [isOpen, mounted] }
  );

  if (!mounted) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        ref={backdrop}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm opacity-0"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          ref={panel}
          className="relative w-full max-w-lg bg-card border border-border/50 rounded-2xl shadow-2xl overflow-hidden opacity-0 pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
              {/* Subtle gold glow top */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-16 bg-brand opacity-[0.04] blur-2xl rounded-full" />

              {/* Header */}
              <div className="relative px-6 pt-6 pb-5">
                <button
                  onClick={onClose}
                  className="absolute top-5 right-5 w-8 h-8 rounded-md border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <span className="text-xs font-mono text-brand-text tracking-wider uppercase">
                  Free consultation
                </span>
                <h2 className="font-bold text-2xl mt-2 tracking-tight">
                  Let's talk about your{" "}
                  <span className="text-brand-text">project</span>
                </h2>
                <p className="text-sm text-foreground/80 mt-1.5">
                  Book a free 30-minute call. No sales pitch, just honest
                  advice.
                </p>

                {/* Perks row */}
                <div className="flex gap-4 mt-4 flex-wrap">
                  {perks.map(({ icon: Icon, text }) => (
                    <div
                      key={text}
                      className="flex items-center gap-1.5 text-xs text-foreground/80"
                    >
                      <Icon className="w-3.5 h-3.5 text-brand-text" />
                      {text}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border/30 mx-6" />

              {/* Body */}
              <div className="px-6 py-5">
                {USE_CALENDLY ? (
                  <CalendlyEmbed />
                ) : (
                  <BookingForm onClose={onClose} />
                )}
              </div>
        </div>
      </div>
    </>
  );
}
