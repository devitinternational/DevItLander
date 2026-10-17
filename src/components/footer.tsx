"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  SiX,
  SiLinkedin,
  SiInstagram,
} from "react-icons/si";
import Image from "next/image";
import logo from "@/assets/images/DevItLHMMSquareTransparentYellow.png";
import { LegalDialog, type PolicyType } from "@/components/legal-dialog";
import AnimatedSVGUnderline from "@/components/animated-svg-underline";

const socialLinks = [
  {
    icon: SiInstagram,
    href: "https://instagram.com/devitintl",
    label: "Instagram",
  },
  { icon: SiX, href: "https://x.com/devitintl", label: "Twitter" },
  {
    icon: SiLinkedin,
    href: "https://www.linkedin.com/company/devitintl/",
    label: "LinkedIn",
  },
];

type FooterLink = { label: string; href?: string };

const footerLinks: { title: string; links: FooterLink[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Branding & Marketing", href: "/services/branding" },
      { label: "Web Development", href: "/services/web-development" },
      { label: "Mobile Apps", href: "/services/mobile-apps" },
      { label: "SEO & Analytics", href: "/services/seo-analytics" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Our Work", href: "/work" },
      { label: "About Us", href: "/about" },
      { label: "Blogs", href: "/blogs" },
      { label: "Get in Touch", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy" },
      { label: "Terms of Service" },
      { label: "Cookie Policy" },
    ],
  },
];

export default function Footer() {
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);

  const handleLinkClick = (e: any | null, groupTitle: string, link: string) => {
    if (e && e.preventDefault) e.preventDefault();
    if (groupTitle === "Legal") {
      setActivePolicy(link as PolicyType);
    }
  };

  return (
    <>
      <footer className="relative pt-20 pb-2 overflow-hidden" data-testid="section-footer">
        {/* Top glow rule */}
        <div className="absolute top-0 left-0 right-0 h-px glow-line" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          {/* Footer hook — the last CTA on every page */}
          <Link
            href="/contact"
            className="group block mb-16"
            data-testid="link-footer-cta"
          >
            <span className="font-serif italic text-xl md:text-2xl text-muted-foreground">
              Have an idea?
            </span>
            <span className="mt-2 flex items-baseline gap-4 font-display font-[800] uppercase leading-none text-[clamp(2.4rem,7vw,6rem)] text-foreground transition-colors duration-300 group-hover:text-[#fcbd1c]">
              Start a project
              <ArrowUpRight
                className="shrink-0 w-[0.55em] h-[0.55em] translate-y-1 transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-1"
                strokeWidth={2.5}
              />
            </span>
          </Link>

          <div className="grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-x-6 gap-y-10 border-t border-border/30 pt-12 pb-16">
            <div className="col-span-2 md:col-span-1 flex flex-col items-start gap-6">
              <div className="flex flex-col items-start gap-1">
                <Image
                  src={logo}
                  alt="DevIt Logo"
                  sizes="200px"
                  className="h-28 lg:h-40 w-auto object-contain -ml-2 -my-6 lg:-my-10"
                />
                <p className="font-display font-medium text-base tracking-[0.01em] text-[#fcbd1c]/90">
                  Limitless Hustle, Measured Mastery.
                </p>
              </div>

              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={`DevIt on ${social.label}`}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="w-8 h-8 rounded-md bg-card border border-border/30 flex items-center justify-center text-muted-foreground hover-elevate hover:text-foreground transition-colors"
                    data-testid={`link-social-${social.label.toLowerCase()}`}
                    suppressHydrationWarning
                  >
                    <social.icon className="w-3.5 h-3.5" />
                    <span className="sr-only">DevIt on {social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {footerLinks.map((group) => (
              <div key={group.title} className="flex flex-col items-start">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
                  {group.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <AnimatedSVGUnderline
                        href={link.href}
                        onClick={
                          link.href
                            ? undefined
                            : () => handleLinkClick(null, group.title, link.label)
                        }
                        underlineColor="#fcbd1c"
                        strokeWidth={2}
                        gap={2}
                        duration={0.45}
                        className="text-sm text-[#ECECEC] hover:text-[#fcbd1c] transition-colors cursor-pointer inline-block"
                        data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {link.label}
                      </AnimatedSVGUnderline>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Giant wordmark — outline that fills on hover, cropped by the fold */}
        <Link
          href="/"
          aria-label="DevIt home"
          className="group relative block select-none leading-none text-center -mb-[3.5vw]"
        >
          <span
            aria-hidden="true"
            className="block font-display font-[900] uppercase whitespace-nowrap text-[21vw] leading-[0.8] text-transparent transition-colors duration-500 group-hover:text-[#fcbd1c]/90"
            style={{ WebkitTextStroke: "1px rgba(252,189,28,0.25)" }}
          >
            DevIt
          </span>
        </Link>

        <div className="relative z-10 bg-background border-t border-border/20 pt-4 pb-2 flex justify-center items-center">
          <p
            className="text-[12px] sm:text-xs md:text-sm text-muted-foreground text-center whitespace-nowrap tracking-tight"
            data-testid="text-copyright"
          >
            {new Date().getFullYear()} DevIt. All rights reserved.{" "}
            <span className="text-[#fcbd1c]/70 mx-1.5">&middot;</span> Crafted
            with precision in Malaysia
          </p>
        </div>
      </footer>

      <LegalDialog
        policy={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </>
  );
}
