"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/site";
import dynamic from "next/dynamic";
import type { PolicyType } from "@/components/legal-dialog";

const LegalDialog = dynamic(() => import("@/components/legal-dialog").then((m) => m.LegalDialog), { ssr: false });
import { WhatsAppIcon, whatsappHref } from "@/components/navbar";
import { ArrowRight } from "@/components/sheet/icons";
import { useStartBrief } from "@/hooks/use-brief";
import { track } from "@/lib/track";
import logoInk from "@/assets/images/logo-ink.png";
import logoYellow from "@/assets/images/logo-yellow.png";

/**
 * The set's master title block. Every route ends here: one last way into the
 * brief, the direct channels, and the drawing register.
 */
export default function Footer() {
  const [policy, setPolicy] = useState<PolicyType>(null);
  const startBrief = useStartBrief();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background px-2 pb-24 pt-2 sm:px-4 md:pb-4 lg:px-6" data-testid="section-footer">
      <div className="border-[1.5px] rule-ink">
        {/* Closing call */}
        <div className="grid gap-8 border-b-[1.5px] rule-ink px-4 py-12 sm:px-8 md:grid-cols-12 md:px-12 md:py-16 lg:px-16">
          <p className="drawing-title text-[clamp(2.25rem,5.4vw,5rem)] md:col-span-8">
            Have a project? Send the brief, get a plan in 24 hours.
          </p>
          <div className="flex flex-col items-start justify-end gap-3 md:col-span-4 md:items-end">
            <button type="button" onClick={() => startBrief("footer")} className="btn btn-trace">
              Start your brief <ArrowRight />
            </button>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { from: "footer" })}
              className="inline-flex items-center gap-2 font-semibold hover:underline"
            >
              <WhatsAppIcon className="size-4" /> {SITE.phoneDisplay}
            </a>
            <a href={`mailto:${SITE.email}`} onClick={() => track("email_click", { from: "footer" })} className="font-semibold hover:underline">
              {SITE.email}
            </a>
          </div>
        </div>

        {/* Title block grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12">
          <div className="border-b rule-hair p-5 sm:border-r lg:col-span-4 lg:border-b-0">
            <Image src={logoInk} alt="DevIt" sizes="140px" className="h-10 w-auto classic:hidden" />
            <Image src={logoYellow} alt="DevIt" sizes="140px" className="hidden h-10 w-auto classic:block" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              DevIt International designs, builds and ranks websites, web apps and mobile apps for businesses in Malaysia and
              India.
            </p>
            <p className="annot mt-4 text-[10px] text-muted-foreground">{SITE.tagline}</p>
          </div>

          <nav aria-label="Drawing register" className="border-b rule-hair p-5 lg:col-span-3 lg:border-b-0 lg:border-r">
            <p className="annot text-[10px] text-muted-foreground">Register</p>
            <ul className="mt-3 grid gap-1.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-semibold hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="border-b rule-hair p-5 sm:border-r lg:col-span-3 lg:border-b-0">
            <p className="annot text-[10px] text-muted-foreground">Services</p>
            <ul className="mt-3 grid gap-1.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:underline">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid content-between gap-6 p-5 lg:col-span-2 lg:border-l rule-hair">
            <div>
              <p className="annot text-[10px] text-muted-foreground">Elsewhere</p>
              <ul className="mt-3 grid gap-1.5 text-sm">
                <li><a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a></li>
                <li><a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a></li>
                <li><a href={SITE.social.x} target="_blank" rel="noopener noreferrer" className="hover:underline">X</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t-[1.5px] rule-ink px-5 py-3 text-xs text-muted-foreground">
          <span className="annot text-[10px]">© {year} DevIt International · Drawn and built in-house</span>
          <span className="flex gap-4">
            <button type="button" onClick={() => setPolicy("Privacy Policy")} className="hover:underline">Privacy</button>
            <button type="button" onClick={() => setPolicy("Terms of Service")} className="hover:underline">Terms</button>
            <button type="button" onClick={() => setPolicy("Cookie Policy")} className="hover:underline">Cookies</button>
          </span>
        </div>
      </div>
      {policy && <LegalDialog policy={policy} onClose={() => setPolicy(null)} />}
    </footer>
  );
}
