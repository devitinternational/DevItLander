"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE } from "@/lib/site";
import { useStartBrief } from "@/hooks/use-brief";
import { track } from "@/lib/track";
import { getLenis } from "@/lib/gsap";
import logoInk from "@/assets/images/logo-ink.png";
import logoYellow from "@/assets/images/logo-yellow.png";

/** Sheet numbers for the register strip; the set is the site. */
const SHEET_NO: Record<string, string> = {
  "/services": "A-300",
  "/work": "A-200",
  "/industries": "A-900",
  "/about": "A-800",
  "/blogs": "A-700",
  "/contact": "A-500",
};

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.24 8.24 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06a6.73 6.73 0 0 1-3.36-2.93c-.25-.44.25-.41.72-1.36.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.67.31 2.8 2.8 0 0 0-.87 2.08c0 1.22.89 2.41 1.02 2.57.12.17 1.75 2.67 4.24 3.74 1.58.68 2.2.74 2.99.62.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

export const whatsappHref = (text = "Hi DevIt, I'd like to talk about a project.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export default function Navbar() {
  const pathname = usePathname();
  const startBrief = useStartBrief();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 160 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the sheet menu on navigation; lock scroll while it's open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-card focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 px-2 pt-2 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] sm:px-4 lg:px-6 ${
          hidden && !open ? "-translate-y-[120%]" : "translate-y-0"
        }`}
      >
        <nav
          aria-label="Primary"
          className="flex h-14 items-stretch border-[1.5px] rule-ink bg-background lg:h-16"
        >
          <Link
            href="/"
            className="flex shrink-0 items-center border-r-[1.5px] rule-ink px-3 sm:px-4"
            aria-label="DevIt home"
          >
            <Image src={logoInk} alt="" priority sizes="96px" className="h-8 w-auto classic:hidden lg:h-9" />
            <Image src={logoYellow} alt="" sizes="96px" className="hidden h-8 w-auto classic:block lg:h-9" />
          </Link>

          <ul className="hidden flex-1 items-stretch md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href} className="flex border-r rule-hair">
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className="group flex flex-col justify-center px-4 transition-colors duration-150 hover:bg-foreground/5 aria-[current=page]:bg-brand aria-[current=page]:text-brand-ink lg:px-5"
                >
                  <span className="annot text-[10px] opacity-60">{SHEET_NO[l.href]}</span>
                  <span className="text-[0.9375rem] font-semibold leading-tight">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-stretch">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { from: "nav" })}
              className="hidden items-center gap-2 border-l-[1.5px] rule-ink px-4 text-sm font-semibold transition-colors duration-150 hover:bg-foreground/5 sm:flex"
            >
              <WhatsAppIcon className="size-[1.15rem]" />
              <span className="hidden xl:inline">{SITE.phoneDisplay}</span>
              <span className="xl:hidden">WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => startBrief("nav")}
              className="hidden items-center border-l-[1.5px] rule-ink bg-brand px-5 font-display text-[0.9375rem] font-bold text-brand-ink transition-colors duration-150 hover:bg-brand/80 md:flex"
            >
              Start your brief
            </button>
            <button
              type="button"
              className="flex items-center gap-2 border-l-[1.5px] rule-ink px-4 font-semibold md:hidden"
              aria-expanded={open}
              aria-controls="sheet-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="annot text-[10px]">{open ? "Close" : "Index"}</span>
              <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75">
                {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile: the drawing register as a full sheet. */}
        <div
          id="sheet-menu"
          hidden={!open}
          className="mt-2 border-[1.5px] rule-ink bg-background md:hidden"
        >
          <p className="annot border-b rule-hair px-4 py-2 text-[10px] text-muted-foreground">Drawing register</p>
          <ul>
            {[{ label: "Home", href: "/" }, ...NAV_LINKS].map((l) => (
              <li key={l.href} className="border-b rule-hair">
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className="flex items-baseline justify-between px-4 py-4 aria-[current=page]:bg-brand"
                >
                  <span className="drawing-title text-3xl">{l.label}</span>
                  <span className="annot text-[10px] opacity-60">{SHEET_NO[l.href] ?? "A-001"}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2">
            <a href={`mailto:${SITE.email}`} onClick={() => track("email_click", { from: "menu" })} className="border-r rule-hair px-4 py-4 text-sm font-semibold">
              Email us
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { from: "menu" })} className="flex items-center gap-2 px-4 py-4 text-sm font-semibold">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Mobile bottom bar: the one action, always in reach. */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1fr_auto] border-t-[1.5px] rule-ink bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
        <button type="button" onClick={() => startBrief("mobile_bar")} className="btn btn-trace min-h-[3.25rem] rounded-none border-0 shadow-none">
          Start your brief
        </button>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp DevIt"
          onClick={() => track("whatsapp_click", { from: "mobile_bar" })}
          className="grid w-16 place-items-center border-l-[1.5px] rule-ink"
        >
          <WhatsAppIcon className="size-6" />
        </a>
      </div>
    </>
  );
}
