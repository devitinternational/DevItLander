import type { Metadata } from "next";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Portfolio from "@/components/portfolio";
import Process from "@/components/process";
import FAQ from "@/components/ui/faq";
import Contact from "@/components/contact";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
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
      <Services />
      <Portfolio />
      <Process />
      <FAQ />
      <Contact />
    </>
  );
}
