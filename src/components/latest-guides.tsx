import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/reveal";
import DecodeText from "@/components/decode-text";
import { getAllPosts } from "@/lib/blogs";

/**
 * Home-page rail of the newest blog guides. Server-rendered so the links are in
 * the HTML crawlers read: the home page is the strongest page on the domain,
 * and linking new posts from it gets them crawled and ranked sooner.
 * Refreshes with the `blogs` cache tag like every other blog surface.
 */
export default async function LatestGuides({ limit = 4 }: { limit?: number }) {
  const posts = (await getAllPosts()).slice(0, limit);
  if (!posts.length) return null;

  return (
    <section id="guides" className="relative pt-20 pb-32" aria-labelledby="guides-title">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-20 items-start">
          <Reveal stagger={0.08}>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground tracking-wider uppercase">
              <span className="h-px w-8 bg-[#fcbd1c]" />
              <DecodeText>Guides</DecodeText>
            </span>
            <h2
              id="guides-title"
              className="font-display font-[800] text-4xl md:text-6xl mt-4 tracking-[0.01em] leading-[1.05]"
            >
              Know the costs <span className="font-serif italic font-medium text-[#fcbd1c]">first</span>
            </h2>
            <p className="mt-6 text-[16px] lg:text-[18px] text-muted-foreground max-w-sm font-body">
              What websites, apps, branding and SEO cost in Malaysia and India, priced in RM and ₹.
            </p>
            <p className="mt-8 text-sm">
              <Link
                href="/blogs"
                className="text-[#fcbd1c] underline underline-offset-4 hover:opacity-80 transition-opacity duration-150 font-medium"
              >
                All guides
              </Link>
            </p>
          </Reveal>

          <Reveal className="border-t border-border/40" stagger={0.06}>
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/blogs/${p.slug}`}
                className="group flex items-start justify-between gap-6 py-7 border-b border-border/40 transition-transform duration-300 hover:translate-x-1"
              >
                <span>
                  <span className="block font-display font-semibold text-xl md:text-2xl tracking-tight group-hover:text-[#fcbd1c] transition-colors">
                    {p.title}
                  </span>
                  <span className="block mt-2 text-muted-foreground leading-relaxed">{p.description}</span>
                </span>
                <ArrowUpRight className="w-5 h-5 mt-1 shrink-0 text-muted-foreground group-hover:text-[#fcbd1c] transition-colors" />
              </Link>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
