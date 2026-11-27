import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import { Sheet } from "@/components/sheet/primitives";
import { PrivacyPolicyContent, CookiePolicyContent } from "@/components/legal-content";
import { pageMeta, breadcrumbLd, JsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy & Cookie Policy",
  description:
    "How DevIt International collects, uses and protects personal data from devitinternational.com and project briefs, under Malaysia's PDPA, plus how we use cookies.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <PageHeader
        eyebrow="Legal"
        title="Privacy and cookie policy"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]}
      />
      <Sheet number="L-001" title="Privacy" labelledBy="privacy-body">
        <div id="privacy-body" className="max-w-[70ch] text-muted-foreground [&_a]:text-dim [&_a]:underline">
          <PrivacyPolicyContent />
          <div id="cookies" className="mt-16 border-t-[1.5px] rule-ink pt-4">
            <CookiePolicyContent />
          </div>
        </div>
      </Sheet>
    </>
  );
}
