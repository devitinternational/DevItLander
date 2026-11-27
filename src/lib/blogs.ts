/**
 * Blog content — backed by Sanity.
 *
 * The exported surface is deliberately unchanged from the previous MDX-on-disk
 * implementation: pages consume `getAllPosts()` / `getPost()` and a `PostMeta`
 * and never learn where the content lives. Swapping backends again means
 * rewriting this file and nothing else.
 *
 * Server-only. Results are cached and revalidated by tag from the Sanity
 * webhook at /api/revalidate, so published edits go live without a redeploy.
 */
import "server-only";
import type { PortableTextBlock } from "@portabletext/types";
import { client } from "@/sanity/lib/client";

export type SanityImage = {
  asset: { _ref: string };
  alt?: string;
  caption?: string;
};

export type Faq = { question: string; answer: string };

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  lede: string;
  date: string; // ISO — first published
  updated?: string; // ISO — last meaningful revision
  readingTime: string;
  tags: string[];
  author?: string;
  footnote?: string;
  coverImage?: SanityImage;
  faqs: Faq[];
  /** Where the prices and facts come from (rendered + emitted as schema citations). */
  sources: Source[];
};

export type Source = { title: string; url: string; publisher?: string; checked?: string };

export type Post = { meta: PostMeta; body: PortableTextBlock[] };

/** Cache tag for all blog content; the webhook revalidates this one tag. */
export const BLOGS_TAG = "blogs";

const META_FIELDS = /* groq */ `
  "slug": slug.current,
  title,
  description,
  lede,
  "date": publishedAt,
  "updated": updatedAt,
  tags,
  coverImage,
  "faqs": coalesce(faqs, []),
  author,
  footnote,
  "sources": coalesce(sources[]{ title, url, publisher, checked }, [])
`;

/** ~225 wpm over the plain-text content of the body blocks. */
function readingTimeOf(body: PortableTextBlock[] | undefined): string {
  const text = (body ?? [])
    .filter((b) => b._type === "block")
    .flatMap((b) => ((b as any).children ?? []).map((c: any) => c.text ?? ""))
    .join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 225))} min`;
}

const fetchOptions = { next: { tags: [BLOGS_TAG] } };

export async function getAllSlugs(): Promise<string[]> {
  return client.fetch<string[]>(
    /* groq */ `*[_type == "blog" && defined(slug.current)].slug.current`,
    {},
    fetchOptions
  );
}

export async function getAllPosts(): Promise<PostMeta[]> {
  const rows = await client.fetch<(Omit<PostMeta, "readingTime"> & { body?: PortableTextBlock[] })[]>(
    /* groq */ `*[_type == "blog" && defined(slug.current)]
      | order(publishedAt desc) { ${META_FIELDS}, body }`,
    {},
    fetchOptions
  );
  return rows.map(({ body, ...meta }) => ({ ...meta, readingTime: readingTimeOf(body) }));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const row = await client.fetch<(Omit<PostMeta, "readingTime"> & { body?: PortableTextBlock[] }) | null>(
    /* groq */ `*[_type == "blog" && slug.current == $slug][0] { ${META_FIELDS}, body }`,
    { slug },
    fetchOptions
  );
  if (!row) return undefined;
  const { body, ...meta } = row;
  return {
    meta: { ...meta, readingTime: readingTimeOf(body) },
    body: body ?? [],
  };
}

/** Posts sharing at least one tag, newest first. Powers the related-posts rail. */
export async function getRelatedPosts(slug: string, tags: string[], limit = 3): Promise<PostMeta[]> {
  if (!tags.length) return [];
  const rows = await client.fetch<(Omit<PostMeta, "readingTime"> & { body?: PortableTextBlock[] })[]>(
    /* groq */ `*[_type == "blog" && slug.current != $slug && count(tags[@ in $tags]) > 0]
      | order(publishedAt desc)[0...$limit] { ${META_FIELDS}, body }`,
    { slug, tags, limit },
    fetchOptions
  );
  return rows.map(({ body, ...meta }) => ({ ...meta, readingTime: readingTimeOf(body) }));
}

/**
 * Guides for a service or industry page: the pinned cornerstone slugs first
 * (in order), then tag matches, de-duplicated, up to `limit`.
 */
export async function getFeaturedPosts(featured: string[], tags: string[], limit = 4): Promise<PostMeta[]> {
  const all = await getAllPosts();
  const pinned = featured.map((s) => all.find((p) => p.slug === s)).filter((p): p is PostMeta => !!p);
  const byTag = all.filter((p) => !featured.includes(p.slug) && p.tags.some((t) => tags.includes(t)));
  return [...pinned, ...byTag].slice(0, limit);
}
