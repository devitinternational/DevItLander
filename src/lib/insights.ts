/**
 * Insights / blog content — now backed by MDX files in src/content/insights.
 * Each file has frontmatter (title, description, lede, date, readingTime, tags)
 * and a Markdown/MDX body. Server-only (uses fs); imported by Server Components.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  lede: string;
  date: string; // ISO
  readingTime: string;
  tags: string[];
};

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "insights");

function readPostFile(slug: string) {
  const fullPath = path.join(CONTENT_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const meta: PostMeta = {
    slug,
    title: data.title,
    description: data.description,
    lede: data.lede,
    date: data.date,
    readingTime: data.readingTime,
    tags: data.tags ?? [],
  };
  return { meta, content };
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getAllPosts(): PostMeta[] {
  return getAllSlugs()
    .map((slug) => readPostFile(slug).meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): { meta: PostMeta; content: string } | undefined {
  try {
    return readPostFile(slug);
  } catch {
    return undefined;
  }
}
