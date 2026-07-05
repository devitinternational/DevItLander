"use client";
import { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import AnimatedSVGUnderline from "@/components/animated-svg-underline";
import logo from "@/assets/images/DevItLHMMSquareTransparentYellow.png";
import { NAV_LINKS } from "@/lib/site";
import { useBookingModalStore } from "@/hooks/use-booking-modal";

const navLinks = NAV_LINKS;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");
  const nav = useRef<HTMLElement>(null);
  const mobileMenu = useRef<HTMLDivElement>(null);
  const openBooking = useBookingModalStore((s) => s.openModal);

  // Scroll state via native scroll (ScrollSmoother keeps window.scrollY in sync).
  useEffect(() => {
    let prev = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > prev && y > 150);
      prev = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intro stagger for the nav items only — the bar's slide in/out is handled by
  // a Tailwind class toggle below (keeps GSAP off the bar's transform so the
  // hide-on-scroll and intro never fight over the same property).
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-nav-item]", {
        opacity: 0,
        y: -10,
        duration: 0.4,
        stagger: 0.05,
        delay: 0.1,
      });
    },
    { scope: nav }
  );

  // Mobile menu enter animation.
  useGSAP(
    () => {
      if (!mobileMenu.current || !mobileOpen) return;
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        mobileMenu.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
      );
      gsap.from(mobileMenu.current.querySelectorAll("[data-mobile-item]"), {
        opacity: 0,
        x: -20,
        duration: 0.3,
        stagger: 0.05,
        delay: 0.05,
      });
    },
    { dependencies: [mobileOpen], scope: mobileMenu }
  );

  const onBookDemoClick = () => {
    setMobileOpen(false);
    openBooking();
  };

  return (
    <>
      <nav
        ref={nav}
        className={`fixed top-0 left-0 right-0 z-50 transition-[transform,background-color,border-color] duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/50"
            : "bg-transparent"
        }`}
        data-testid="navbar"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center h-20 lg:h-24">
            <div className="flex-1 flex justify-start">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                data-testid="link-logo"
                data-nav-item
                aria-label="DevIt home"
              >
                <Image src={logo} alt="DevIt Logo" sizes="200px" priority className="h-28 lg:h-40 w-auto object-contain" />
              </Link>
            </div>

            <div className="hidden lg:flex shrink-0 justify-center items-baseline gap-1">
              {navLinks.map((link) => (
                <div key={link.label} data-nav-item className="relative">
                  <AnimatedSVGUnderline
                    href={link.href}
                    underlineColor="#fcbd1c"
                    strokeWidth={2.5}
                    gap={0}
                    duration={0.45}
                    className={`px-5 py-2 text-[16px] lg:text-[18px] transition-colors duration-300 ${
                      isActive(link.href)
                        ? "text-[#fcbd1c]"
                        : "text-[#ECECEC] hover:text-white"
                    }`}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    data-testid={`link-nav-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </AnimatedSVGUnderline>
                  {isActive(link.href) && (
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-1 h-1 rounded-full bg-[#fcbd1c]"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex-1 flex justify-end items-center gap-3">
              <div className="hidden lg:block" data-nav-item>
                <Button
                  onClick={onBookDemoClick}
                  data-magnetic
                  className="bg-transparent border border-[#fcbd1c] text-[#fcbd1c] font-semibold text-base px-6 py-2 hover:bg-[#fcbd1c] hover:text-black transition-colors"
                  data-testid="button-book-demo"
                >
                  Let&apos;s Talk
                </Button>
              </div>

              <div className="hidden lg:block" data-nav-item>
                <Button
                  asChild
                  data-magnetic
                  className="bg-[#fcbd1c] border-0 text-black font-semibold text-base px-6 py-2"
                  data-testid="button-get-started"
                >
                  <Link href="/contact">Get Started</Link>
                </Button>
              </div>

              <Button
                size="icon"
                variant="ghost"
                className="lg:hidden"
                onClick={() => setMobileOpen(!mobileOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div
          ref={mobileMenu}
          className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-20 px-6"
          data-testid="mobile-menu"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                data-mobile-item
                className="text-left text-2xl font-display font-medium py-3 text-foreground border-b border-border/30"
                data-testid={`link-mobile-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 space-y-3" data-mobile-item>
              <Button
                onClick={onBookDemoClick}
                className="w-full bg-transparent border border-[#fcbd1c] text-[#fcbd1c] font-semibold hover:bg-[#fcbd1c] hover:text-black transition-colors"
                data-testid="button-mobile-book-demo"
              >
                Let&apos;s Talk
              </Button>
              <Button
                asChild
                className="w-full bg-[#fcbd1c] text-black font-semibold"
                data-testid="button-mobile-get-started"
              >
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  Get Started
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
