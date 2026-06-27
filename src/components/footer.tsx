"use client";
import { useState } from "react";
import {
  SiGithub,
  SiX,
  SiLinkedin,
  SiDribbble,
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
      { label: "Insights", href: "/insights" },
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
      <footer className="relative pt-8 pb-2 overflow-hidden" data-testid="section-footer">
        {/* Top glow rule */}
        <div className="absolute top-0 left-0 right-0 h-px glow-line" />
        {/* Decorative oversized wordmark */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-1/2 -bottom-[2vw] -translate-x-1/2 font-display font-[900] uppercase leading-none text-[22vw] whitespace-nowrap text-white/[0.025] z-0"
        >
          DevIt
        </span>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-2">
            <div className="col-span-2 md:col-span-1 flex flex-col items-center justify-center gap-9">
              <div className="flex flex-col items-center text-center gap-[0.5px]">
                <Image
                  src={logo}
                  alt="DevIt Logo"
                  sizes="160px"
                  className="h-24 lg:h-32 w-auto object-contain"
                />
                <p className="font-serif italic text-base text-[#fcbd1c]/90 whitespace-nowrap">
                  Limitless Hustle, Measured Mastery.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3 max-w-xs">
                  DevIt is an international software development studio based in Malaysia,
                  partnering with startups and established brands worldwide on branding, web
                  development, mobile apps, and SEO. We turn ambitious ideas into polished
                  digital products that real people use every day.
                </p>
              </div>

              <div className="flex justify-center gap-3">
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
              <div
                key={group.title}
                className="flex flex-col items-center text-center md:items-start md:text-left"
              >
                <h3 className="font-display font-semibold text-lg text-foreground mb-3">
                  {group.title}
                </h3>
                <ul className="flex flex-col justify-start gap-3 flex-1 pb-1">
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
                        className="text-base text-[#ECECEC] hover:text-[#fcbd1c] transition-colors cursor-pointer inline-block"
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

          <div className="border-t border-border/20 pt-4 flex justify-center items-center">
            <p
              className="text-[12px] sm:text-xs md:text-sm text-muted-foreground text-center whitespace-nowrap tracking-tight"
              data-testid="text-copyright"
            >
              {new Date().getFullYear()} DevIt. All rights reserved.{" "}
              <span className="text-[#fcbd1c]/70 mx-1.5">&middot;</span> Crafted
              with precision in Malaysia
            </p>
          </div>
        </div>
      </footer>

      <LegalDialog
        policy={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </>
  );
}
