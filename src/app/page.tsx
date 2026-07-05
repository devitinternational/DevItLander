import type { Metadata } from "next";
import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import Services from "@/components/services";
import Portfolio from "@/components/portfolio";
import Process from "@/components/process";
import FAQ from "@/components/ui/faq";
import Contact from "@/components/contact";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "DevIt | Web & Mobile App Development Agency in Malaysia & India",
  description:
    "DevIt is a premium software studio for branding, web development, mobile apps, and SEO. Based in Malaysia, serving startups and businesses worldwide. Turn your idea into a product people use.",
  keywords: [
    "web development agency Malaysia",
    "mobile app development agency India",
    "software development studio",
    "branding agency Malaysia",
    "Next.js React development",
    "Flutter app development Malaysia",
    "SEO agency Malaysia",
    "hire web developer Malaysia",
    "startup software studio",
    "digital product agency",
  ],
};

/**
 * Home — composed from the section components. Navbar, Footer, the booking
 * modal and ScrollToTop now live in the root layout and are shared by every
 * route, so this page only renders the landing sections.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <Portfolio />
      <Process />
      <FAQ />
      <Contact />
    </>
  );
}
