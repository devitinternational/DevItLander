import { DocumentTextIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * A published blog post. Field order and descriptions are written for
 * non-technical editors — this form is the entire authoring UI.
 *
 * Tags are a fixed list rather than free text so /blogs/tag/[tag] pages
 * don't fragment into near-duplicate slugs ("SEO" vs "seo" vs "S.E.O").
 */
export const TAGS = [
  "SEO",
  "AEO",
  "Web Development",
  "Mobile Apps",
  "Design",
  "Branding",
  "Performance",
  "Business",
] as const;

export const blog = defineType({
  name: "blog",
  title: "Blog post",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "SEO" },
    { name: "meta", title: "Details" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      description: "Write it the way someone would search for it.",
      validation: (r) => r.required().max(80).warning("Titles over ~60 characters get cut off in Google."),
    }),
    defineField({
      name: "slug",
      title: "URL slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      description: "Becomes devitinternational.com/blogs/your-slug. Avoid changing it after publishing.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "lede",
      title: "The 40-word answer",
      type: "text",
      rows: 4,
      group: "content",
      description:
        "A direct, self-contained answer to the title, 40-55 words. This is the paragraph AI search engines lift and quote, so make it stand alone.",
      validation: (r) =>
        r.required().custom((v) => {
          const words = (v ?? "").trim().split(/\s+/).filter(Boolean).length;
          if (words < 30) return `${words} words — aim for 40-55.`;
          if (words > 70) return `${words} words — aim for 40-55.`;
          return true;
        }).warning(),
    }),
    defineField({
      name: "body",
      title: "Article",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Subheading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
              { title: "Code", value: "code" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "string",
                    title: "URL",
                    description: "An internal path like /services, or a full https:// address.",
                    validation: (r: any) => r.required(),
                  },
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "Alt text",
              description: "Describe the image for screen readers and search engines.",
              validation: (r: any) => r.required(),
            },
            { name: "caption", type: "string", title: "Caption" },
          ],
        }),
        defineArrayMember({
          type: "object",
          name: "callout",
          title: "Callout",
          fields: [
            { name: "text", type: "text", rows: 3, title: "Text", validation: (r: any) => r.required() },
          ],
          preview: { select: { title: "text" }, prepare: ({ title }: any) => ({ title: title, subtitle: "Callout" }) },
        }),
        defineArrayMember({
          type: "object",
          name: "table",
          title: "Table",
          description: "Price or comparison table. The first row is the header.",
          fields: [
            { name: "caption", type: "string", title: "Caption", description: "One line, e.g. 'Website prices, 2026'." },
            {
              name: "rows",
              type: "array",
              title: "Rows",
              validation: (r: any) => r.required().min(2),
              of: [
                {
                  type: "object",
                  name: "tableRow",
                  title: "Row",
                  fields: [{ name: "cells", type: "array", title: "Cells", of: [{ type: "string" }] }],
                  preview: {
                    select: { cells: "cells" },
                    prepare: ({ cells }: any) => ({ title: (cells ?? []).join(" | ") }),
                  },
                },
              ],
            },
          ],
          preview: {
            select: { caption: "caption", rows: "rows" },
            prepare: ({ caption, rows }: any) => ({
              title: caption || "Table",
              subtitle: `${(rows ?? []).length} rows`,
            }),
          },
        }),
      ],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "faqs",
      title: "FAQs",
      type: "array",
      group: "seo",
      description:
        "Question-and-answer pairs. These render at the bottom of the post AND emit FAQ structured data, which is how you get picked up by AI answers and Google's FAQ results. Two to five is ideal.",
      of: [
        defineArrayMember({
          type: "object",
          name: "faq",
          fields: [
            { name: "question", type: "string", title: "Question", validation: (r: any) => r.required() },
            {
              name: "answer",
              type: "text",
              rows: 3,
              title: "Answer",
              description: "Keep it under ~50 words and answer directly.",
              validation: (r: any) => r.required(),
            },
          ],
          preview: { select: { title: "question", subtitle: "answer" } },
        }),
      ],
    }),
    defineField({
      name: "description",
      title: "Meta description",
      type: "text",
      rows: 3,
      group: "seo",
      description: "The grey text under the title in Google results. 140-160 characters.",
      validation: (r) =>
        r.required().max(170).custom((v) => {
          const n = (v ?? "").length;
          return n < 120 ? `${n} characters — 140-160 uses the full snippet.` : true;
        }).warning(),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      group: "meta",
      of: [defineArrayMember({ type: "string" })],
      options: { list: TAGS.map((t) => ({ title: t, value: t })) },
      validation: (r) => r.required().min(1).max(4),
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "string",
      group: "meta",
      description: 'Shown as the byline, e.g. "John Doe". Optional.',
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      group: "meta",
      options: { hotspot: true },
      description: "Used as the social sharing image. 1200x630 or wider works best.",
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
    }),
    defineField({
      name: "publishedAt",
      title: "Published date",
      type: "datetime",
      group: "meta",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "footnote",
      title: "Footnote",
      type: "text",
      rows: 2,
      group: "meta",
      description:
        "Small print shown at the very bottom of the article, e.g. a scope or pricing caveat. Optional.",
    }),
    defineField({
      name: "sources",
      title: "Sources",
      type: "array",
      group: "meta",
      description:
        "Where the prices and facts come from. Required for any post that quotes RM or ₹ figures (the lint script enforces it). Shown under the article and emitted as schema citations.",
      of: [
        defineArrayMember({
          type: "object",
          name: "source",
          fields: [
            { name: "title", type: "string", title: "Title", validation: (r: any) => r.required() },
            { name: "url", type: "url", title: "URL", validation: (r: any) => r.required() },
            { name: "publisher", type: "string", title: "Publisher" },
            { name: "checked", type: "date", title: "Checked on" },
          ],
          preview: { select: { title: "title", subtitle: "publisher" } },
        }),
      ],
    }),
    defineField({
      name: "updatedAt",
      title: "Last updated",
      type: "datetime",
      group: "meta",
      description:
        "Set this when you meaningfully revise the post. Search engines treat freshness as a ranking signal, so it's worth keeping honest.",
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "publishedDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "publishedAt", media: "coverImage" },
    prepare: ({ title, subtitle, media }) => ({
      title,
      subtitle: subtitle ? new Date(subtitle).toLocaleDateString("en-GB") : "No date",
      media,
    }),
  },
});
