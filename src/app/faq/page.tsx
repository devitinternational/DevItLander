import type { Metadata } from "next";
import FAQ from "@/components/ui/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about working with DevIt — project timelines, code ownership, pricing, support after launch, and how we work with startups and established businesses worldwide.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "FAQ | DevIt",
    description:
      "Answers to common questions about working with DevIt — timelines, ownership, pricing, and post-launch support.",
    url: "/faq",
  },
};

export default function FAQPage() {
  return (
    <main className="pt-24 lg:pt-28">
      <FAQ />
    </main>
  );
}
