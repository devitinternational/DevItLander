import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

/**
 * Styled element map for MDX-rendered insight bodies. Matches the site's
 * typographic scale so authored Markdown looks native.
 */
export const mdxComponents = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight mt-12 first:mt-0" {...props} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="font-display font-semibold text-xl md:text-2xl tracking-tight mt-8" {...props} />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="mt-5 text-lg text-[#ECECEC] leading-relaxed" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="mt-5 space-y-2 list-disc pl-6 text-lg text-[#ECECEC]" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="mt-5 space-y-2 list-decimal pl-6 text-lg text-[#ECECEC]" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => <li className="leading-relaxed" {...props} />,
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  a: ({ href = "#", ...props }: ComponentPropsWithoutRef<"a">) => (
    <Link
      href={href}
      className="text-[#fcbd1c] underline underline-offset-4 hover:opacity-80 transition-opacity"
      {...props}
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote className="mt-6 border-l-2 border-[#fcbd1c] pl-6 text-foreground italic" {...props} />
  ),
};
