"use client";
import { useRef, useState } from "react";
import { Send, Mail, MapPin, Calendar } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import Reveal from "@/components/reveal";
import DrawDivider from "@/components/draw-divider";
import DecodeText from "@/components/decode-text";
import { useToast } from "@/hooks/use-toast";
import { useBookingModalStore } from "@/hooks/use-booking-modal";
import { SITE } from "@/lib/site";
import InteractiveGradient from "./interactive-gradient";

function GradientCard({
  children,
  className = "",
  testId,
}: {
  children: React.ReactNode;
  className?: string;
  testId?: string;
}) {
  return (
    <Card
      className={`relative overflow-hidden border-border/50 ${className}`}
      data-testid={testId}
    >
      <InteractiveGradient
        color1="rgba(252, 189, 28, 0.18)"
        color2="rgba(220, 165, 20, 0.12)"
        color3="rgba(255, 205, 60, 0.10)"
        blur={60}
        brightness={1}
        loopDuration={20}
        orbitRadius={30}
        followStrength={0.4}
      />
      <div className="relative z-10">{children}</div>
    </Card>
  );
}

export default function Contact() {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);
  const onBookDemoClick = useBookingModalStore((s) => s.openModal);
  const section = useRef<HTMLElement>(null);

  // Oversized outline wordmark drifts on scroll behind the form (decorative).
  useGSAP(
    () => {
      const mark = section.current?.querySelector("[data-wordmark]");
      if (!mark || prefersReducedMotion()) return;
      gsap.fromTo(
        mark,
        { yPercent: 12 },
        {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: section }
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    const form = e.target as HTMLFormElement;

    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      projectType: (form.elements.namedItem("projectType") as HTMLInputElement)
        .value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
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
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
      });
      form.reset();
    } catch {
      toast({
        title: "Failed to send!",
        description: "Please try again or email us directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      ref={section}
      id="contact"
      className="relative pt-20 pb-32 overflow-hidden"
      data-testid="section-contact"
    >
      <DrawDivider />
      <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] bg-brand rounded-full opacity-[0.03] blur-[120px]" />

      {/* Decorative oversized outline wordmark */}
      <span
        aria-hidden="true"
        data-wordmark
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-[900] uppercase leading-none text-[24vw] whitespace-nowrap text-transparent"
        style={{ WebkitTextStroke: "1px rgba(252,189,28,0.08)" }}
      >
        DevIt
      </span>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-end mb-20" stagger={0.08}>
          <div>
            <span className="inline-flex items-center gap-3 text-base font-mono text-muted-foreground tracking-wider uppercase">
              <DecodeText>Get in touch</DecodeText>
            </span>
            <h2
              className="font-display font-[800] text-4xl md:text-6xl lg:text-7xl mt-4 tracking-[0.01em] leading-[1.05]"
              data-testid="text-contact-title"
            >
              Let's Build <span className="text-brand-text">Something Great</span>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[18px] text-muted-foreground max-w-sm lg:text-right lg:pb-2">
            Tell us about your idea, your timeline, and what success looks like. We reply
            within 24 hours with clear next steps.
          </p>
        </Reveal>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <Reveal delay={0.1}>
              <GradientCard
                className="group bg-card/50 backdrop-blur-sm h-full transition-transform duration-300 hover:-translate-y-1.5"
                testId="card-contact-email"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 z-10 h-px w-full origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-start gap-4 p-6">
                  <div className="w-10 h-10 rounded-md bg-[#ffff00]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-brand-text" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1">
                      Reach Out
                    </h3>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="block text-base text-foreground/80 hover:text-brand-text transition-colors break-all"
                      data-testid="link-contact-email"
                    >
                      {SITE.email}
                    </a>
                    <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Careers
                    </p>
                    <a
                      href={`mailto:${SITE.careersEmail}`}
                      className="block mt-1 text-base text-foreground/80 hover:text-brand-text transition-colors break-all"
                      data-testid="link-contact-careers"
                    >
                      {SITE.careersEmail}
                    </a>
                  </div>
                </div>
              </GradientCard>
            </Reveal>

            <Reveal delay={0.18}>
              <GradientCard
                className="group bg-card/50 backdrop-blur-sm h-full transition-transform duration-300 hover:-translate-y-1.5"
                testId="card-contact-location"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 z-10 h-px w-full origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-start gap-4 p-6">
                  <div className="w-10 h-10 rounded-md bg-brand/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-brand-text" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1">
                      Based In
                    </h3>
                    <p className="text-base text-foreground/80">Malaysia</p>
                    <p className="text-base text-foreground/80 mt-1">
                      Working with clients worldwide
                    </p>
                  </div>
                </div>
              </GradientCard>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <GradientCard
              className="bg-card/50 backdrop-blur-sm"
              testId="card-contact-form"
            >
              <form
                onSubmit={handleSubmit}
                className="space-y-5 p-6 md:p-8"
                data-testid="form-contact"
              >
                {/* Honeypot: hidden from users, attractive to bots. Must stay empty. */}
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-base text-foreground/80 mb-2 block">
                      Name
                    </label>
                    <Input
                      name="name"
                      placeholder="Your name"
                      required
                      className="bg-background/50 border-border/50 cursor-text"
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <label className="text-base text-foreground/80 mb-2 block">
                      Email
                    </label>
                    <Input
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      required
                      className="bg-background/50 border-border/50 cursor-text"
                      data-testid="input-email"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-base text-foreground/80 mb-2 block">
                    Project type
                  </label>
                  <Input
                    name="projectType"
                    placeholder="e.g. Web Application, Mobile App, Redesign"
                    className="bg-background/50 border-border/50 cursor-text"
                    data-testid="input-project-type"
                  />
                </div>
                <div>
                  <label className="text-base text-foreground/80 mb-2 block">
                    Message
                  </label>
                  <Textarea
                    name="message"
                    placeholder="Tell us about your project..."
                    rows={5}
                    required
                    className="bg-background/50 border-border/50 resize-none cursor-text"
                    data-testid="input-message"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-brand border-0 text-black font-semibold"
                  data-testid="button-send-message"
                >
                  {sending ? (
                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>
                      Send message
                      <Send className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>
            </GradientCard>
          </Reveal>

          {/* Book a Demo Section */}
          <Reveal className="mt-12 text-center" delay={0.1}>
            <p className="text-foreground/80 mb-6">
              Prefer a quick chat?
            </p>
            <Button
              onClick={onBookDemoClick}
              className="bg-transparent border-2 border-brand text-brand-text font-semibold px-8 py-3 hover:bg-brand hover:text-black transition-all"
              data-testid="button-contact-book-demo"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book A Call
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
