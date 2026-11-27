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
      <aside className="mt-8 border-[1.5px] rule-ink bg-brand/25 p-6 text-lg leading-relaxed text-foreground">
        {value?.text}
      </aside>
    ),
    // Price / comparison tables. First row is the header; numbers align on
    // tabular figures. Scrolls sideways inside its own frame on small screens.
    table: ({ value }) => {
      const rows: string[][] = (value?.rows ?? []).map((r: { cells?: string[] }) => r.cells ?? []);
      if (rows.length < 2) return null;
      const [head, ...body] = rows;
      const label = value?.caption || "Table";
      return (
        <figure className="mt-10">
          <div
            role="region"
            aria-label={label}
            tabIndex={0}
            className="overflow-x-auto border-[1.5px] rule-ink bg-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-dim"
          >
            <table className="w-full min-w-[32rem] border-collapse text-left text-[0.9375rem] tabular-nums">
              {value?.caption ? <caption className="sr-only">{value.caption}</caption> : null}
              <thead>
                <tr className="border-b-[1.5px] rule-ink bg-muted">
                  {head.map((c, i) => (
                    <th key={i} scope="col" className="annot px-4 py-3 text-[10px] font-semibold">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((r, ri) => (
                  <tr key={ri} className="border-b rule-hair last:border-b-0">
                    {r.map((c, ci) =>
                      ci === 0 ? (
                        <th key={ci} scope="row" className="px-4 py-3 font-semibold">
                          {c}
                        </th>
                      ) : (
                        <td key={ci} className="px-4 py-3 text-foreground/85">
                          {c}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {value?.caption ? (
            <figcaption className="annot mt-2 text-[10px] text-muted-foreground">{value.caption}</figcaption>
          ) : null}
        </figure>
      );
    },
  },
};

export default function PortableBody({ value }: { value: PortableTextBlock[] }) {
  return <PortableText value={value} components={components} />;
}
