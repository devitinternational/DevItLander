import type { Metadata } from "next";
import Hero from "@/components/home/hero";
import Register from "@/components/home/register";
import Work from "@/components/home/work";
import Services from "@/components/home/services";
import Programme from "@/components/home/programme";
import Notes from "@/components/home/notes";
import Brief from "@/components/brief/brief";
import { Sheet } from "@/components/sheet/primitives";
import { SITE } from "@/lib/site";
import { OG_IMAGE, TWITTER_IMAGE, RSS_ALTERNATE } from "@/lib/seo";

const HOME_TITLE = "Web & App Development Studio in Malaysia & India | DevIt";
const HOME_DESCRIPTION =
  "DevIt designs and builds websites, web apps and mobile apps for businesses in Malaysia and India, with branding and SEO in-house. Replies within 24 hours.";

export const metadata: Metadata = {
  alternates: { canonical: "/", types: RSS_ALTERNATE },
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  // Set explicitly: the home page sits beside the root layout, so the
  // file-based /opengraph-image isn't attached to it automatically.
  openGraph: {
    type: "website",
    url: SITE.url,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    siteName: SITE.legalName,
    locale: "en_MY",
    alternateLocale: ["en_IN"],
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
 * Home: a drawing set. Cover (A-001) → register (A-101) → work (A-201) →
 * services (A-301) → programme (A-401) → brief on canary trace (A-501) →
 * notes and references (A-601). SheetMotion orchestrates the one motion
 * grammar and the floating title block.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Register />
      <Work />
      <Services />
      <Programme />
      <Sheet id="brief" number="A-501" title="Brief" tone="trace" labelledBy="brief-title">
        <Brief />
      </Sheet>
      <Notes />
    </>
  );
}
