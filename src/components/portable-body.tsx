import Link from "next/link";
import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import { urlFor } from "@/sanity/lib/image";

/**
 * Renders a Sanity Portable Text body using the same typographic scale as the
 * old Markdown pipeline so posts look
 * identical to the hand-authored MDX they replaced.
 */
const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mt-5 text-lg text-foreground/80 leading-relaxed">{children}</p>,
    h2: ({ children }) => (
      <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight mt-12 first:mt-0">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display font-semibold text-xl md:text-2xl tracking-tight mt-8">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="mt-6 border-l-2 border-brand pl-6 text-foreground italic">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mt-5 space-y-2 list-disc pl-6 text-lg text-foreground/80">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mt-5 space-y-2 list-decimal pl-6 text-lg text-foreground/80">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="leading-relaxed">{children}</li>,
    number: ({ children }) => <li className="leading-relaxed">{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="font-mono text-base px-1.5 py-0.5 rounded bg-white/5 border border-border/40">{children}</code>
    ),
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const external = /^https?:\/\//.test(href);
      const className =
        "text-brand-text underline underline-offset-4 hover:opacity-80 transition-opacity";
      return external ? (
        <a href={href} className={className} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      ) : (
        <Link href={href} className={className}>
          {children}
        </Link>
      );
    },
  },
  types: {
    image: ({ value }) => (
      <figure className="mt-10">
        <Image
          src={urlFor(value).width(1600).fit("max").auto("format").url()}
          alt={value?.alt ?? ""}
          width={1600}
          height={900}
          sizes="(max-width: 768px) 100vw, 42rem"
          className="w-full h-auto rounded-lg border border-border/40"
        />
        {value?.caption ? (
          <figcaption className="mt-3 text-sm text-muted-foreground font-mono">{value.caption}</figcaption>
        ) : null}
      </figure>
    ),
    callout: ({ value }) => (
      <aside className="mt-8 rounded-lg border border-brand/20 bg-brand/[0.06] p-6 text-lg text-foreground leading-relaxed">
        {value?.text}
      </aside>
    ),
  },
};

export default function PortableBody({ value }: { value: PortableTextBlock[] }) {
  return <PortableText value={value} components={components} />;
}
