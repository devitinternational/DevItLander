import type { Metadata } from "next";
import Contact from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with DevIt. Tell us about your project, your timeline, and what success looks like — we reply within 24 hours. Based in Malaysia, working with clients worldwide.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | DevIt",
    description:
      "Start a project with DevIt. Drop us a message and we reply within 24 hours, or book a quick call.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="pt-24 lg:pt-28">
      <Contact />
    </main>
  );
}
