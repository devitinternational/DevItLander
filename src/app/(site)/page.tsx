import type { Metadata } from "next";
import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import Services from "@/components/services";
import Portfolio from "@/components/portfolio";
import Process from "@/components/process";
import FAQ from "@/components/ui/faq";
import { SITE } from "@/lib/site";
import { OG_IMAGE, TWITTER_IMAGE } from "@/lib/seo";
import Contact from "@/components/contact";
import LatestGuides from "@/components/latest-guides";

const HOME_TITLE = "Web & App Development Studio in Malaysia & India | DevIt";
const HOME_DESCRIPTION =
  "DevIt designs and builds websites, web apps and mobile apps for businesses in Malaysia and India, with branding and SEO in-house. Replies within 24 hours.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  // Set explicitly: the home page sits beside the root layout, so the
  // file-based /opengraph-image isn't attached to it automatically.
  openGraph: {
    type: "website",
    url: SITE.url,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    siteName: SITE.name,
    locale: "en_MY",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [TWITTER_IMAGE],
  },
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
      <LatestGuides />
      <Contact />
    </>
  );
}
