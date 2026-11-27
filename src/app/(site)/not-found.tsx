import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for doesn't exist or has moved. Head back to the DevIt home page or explore our services, work, and blogs.",
  // 404s should never be indexed, and must not claim the home canonical.
  robots: { index: false, follow: true },
  alternates: { canonical: undefined },
};

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden px-6">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand rounded-full opacity-[0.05] blur-[120px] pointer-events-none" />
      <div className="relative text-center max-w-xl">
        <span className="font-mono text-sm text-brand-text tracking-wider uppercase">
          Error 404
        </span>
        <h1 className="font-display font-bold text-6xl md:text-8xl tracking-tighter mt-4">
          Lost the <span className="text-brand-text">thread</span>
        </h1>
        <p className="mt-6 text-lg text-foreground/80">
          This page doesn&apos;t exist or has moved. Let&apos;s get you back to something useful.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-brand border-0 text-black font-semibold">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>

        <nav className="mt-12" aria-label="Site sections">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-brand-text transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
