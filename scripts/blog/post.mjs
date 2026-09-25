/**
 * Reads a blog post source file (content/blog/<slug>.md) and turns it into the
 * Sanity `blog` document the site renders. Zero dependencies on purpose: the
 * scripts run on a fresh checkout without an `npm install`.
 *
 * Source format:
 *
 *   ---
 *   title: How long does it take to build a website?
 *   slug: how-long-does-it-take-to-build-a-website
 *   keyword: how long does it take to build a website
 *   description: 120-160 character meta description.
 *   tags: Web Development, Business
 *   publishedAt: 2026-09-25T09:00:00+08:00
 *   updatedAt:
 *   author:
 *   footnote:
 *   ---
 *
 *   The first paragraph is the lede (the 40-55 word answer).
 *
 *   ## Body headings, paragraphs, lists, > quotes, > [!NOTE] callouts
 *
 *   # FAQ
 *
 *   ### Question?
 *   Answer.
 */
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

export const TAGS = [
  "SEO",
  "AEO",
  "Web Development",
  "Mobile Apps",
  "Design",
  "Branding",
  "Performance",
  "Business",
];

/** Parse the file into plain fields plus an intermediate block list. */
export function parsePost(file) {
  const raw = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) throw new Error(`${file}: missing --- frontmatter ---`);

  const meta = {};
  for (const line of fm[1].split("\n")) {
    if (!line.trim()) continue;
    const i = line.indexOf(":");
    if (i === -1) throw new Error(`${file}: bad frontmatter line "${line}"`);
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  meta.tags = (meta.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean);

  const rest = raw.slice(fm[0].length);
  const faqSplit = rest.split(/^# FAQs?\s*$/m);
  const bodyText = faqSplit[0].trim();
  const faqText = (faqSplit[1] ?? "").trim();

  const blocks = parseBlocks(bodyText);
  if (!blocks.length || blocks[0].type !== "p") {
    throw new Error(`${file}: the file body must open with the lede paragraph`);
  }
  const lede = blocks.shift().text;

  const faqs = [];
  for (const chunk of faqText.split(/^### /m).map((c) => c.trim()).filter(Boolean)) {
    const [q, ...a] = chunk.split("\n");
    faqs.push({ question: q.trim(), answer: a.join(" ").replace(/\s+/g, " ").trim() });
  }

  return { meta, lede, blocks, faqs };
}

/** Markdown subset → [{type: p|h2|h3|quote|callout|bullet|number, text}] */
function parseBlocks(text) {
  const out = [];
  for (const chunk of text.split(/\n{2,}/)) {
    const lines = chunk.split("\n").filter((l) => l.trim());
    if (!lines.length) continue;
    const first = lines[0];

    if (/^### /.test(first)) out.push({ type: "h3", text: first.slice(4).trim() });
    else if (/^## /.test(first)) out.push({ type: "h2", text: first.slice(3).trim() });
    else if (/^# /.test(first)) throw new Error(`H1 "${first}" in body. The post title is the only H1.`);
    else if (/^>/.test(first)) {
      const joined = lines.map((l) => l.replace(/^>\s?/, "")).join(" ").trim();
      const callout = joined.match(/^\[!(NOTE|TIP|CALLOUT)\]\s*/i);
      out.push(callout ? { type: "callout", text: joined.slice(callout[0].length) } : { type: "quote", text: joined });
    } else if (/^[-*] /.test(first)) {
      for (const item of splitItems(lines, /^[-*] /)) out.push({ type: "bullet", text: item });
    } else if (/^\d+\. /.test(first)) {
      for (const item of splitItems(lines, /^\d+\. /)) out.push({ type: "number", text: item });
    } else out.push({ type: "p", text: lines.join(" ").replace(/\s+/g, " ").trim() });

    // A heading line directly followed by text (no blank line) keeps the text.
    if (/^#{2,3} /.test(first) && lines.length > 1) {
      out.push({ type: "p", text: lines.slice(1).join(" ").replace(/\s+/g, " ").trim() });
    }
  }
  return out;
}

function splitItems(lines, marker) {
  const items = [];
  for (const l of lines) {
    if (marker.test(l)) items.push(l.replace(marker, "").trim());
    else items[items.length - 1] += " " + l.trim(); // wrapped continuation line
  }
  return items;
}

/** Strip inline markdown to plain text (for word counts and linting). */
export function plain(text) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

export function links(text) {
  return [...text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map((m) => ({ text: m[1], href: m[2] }));
}

// ---------------------------------------------------------------------------
// Portable Text

const key = (seed) => createHash("sha1").update(seed).digest("hex").slice(0, 12);

/** Inline markdown → Portable Text spans + markDefs. */
function inline(text, seed) {
  const markDefs = [];
  const children = [];
  let n = 0;

  const walk = (s, marks) => {
    const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*(.+?)\*\*|\*(.+?)\*|`([^`]+)`/;
    while (s) {
      const m = s.match(re);
      if (!m) {
        children.push({ _type: "span", _key: key(`${seed}:s${n++}`), text: s, marks });
        return;
      }
      if (m.index > 0) {
        children.push({ _type: "span", _key: key(`${seed}:s${n++}`), text: s.slice(0, m.index), marks });
      }
      if (m[1] !== undefined) {
        const k = key(`${seed}:l${n++}`);
        markDefs.push({ _type: "link", _key: k, href: m[2] });
        walk(m[1], [...marks, k]);
      } else if (m[3] !== undefined) walk(m[3], [...marks, "strong"]);
      else if (m[4] !== undefined) walk(m[4], [...marks, "em"]);
      else children.push({ _type: "span", _key: key(`${seed}:s${n++}`), text: m[5], marks: [...marks, "code"] });
      s = s.slice(m.index + m[0].length);
    }
  };
  walk(text, []);
  return { children, markDefs };
}

export function toPortableText(blocks, slug) {
  return blocks.map((b, i) => {
    const seed = `${slug}:${i}`;
    if (b.type === "callout") return { _type: "callout", _key: key(seed), text: plain(b.text) };
    const { children, markDefs } = inline(b.text, seed);
    const block = { _type: "block", _key: key(seed), style: "normal", markDefs, children };
    if (b.type === "h2" || b.type === "h3") block.style = b.type;
    if (b.type === "quote") block.style = "blockquote";
    if (b.type === "bullet" || b.type === "number") Object.assign(block, { listItem: b.type, level: 1 });
    return block;
  });
}

function iso(value) {
  if (!value) return undefined;
  // Date-only values publish at 9am Malaysia time.
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T09:00:00+08:00` : value);
  if (Number.isNaN(d.getTime())) throw new Error(`Bad date "${value}"`);
  return d.toISOString();
}

/** The Sanity document for a parsed post. `_id` is stable per slug so re-publishing updates in place. */
export function toSanityDoc(post) {
  const { meta, lede, blocks, faqs } = post;
  return {
    _id: `blog-${meta.slug}`,
    _type: "blog",
    title: meta.title,
    slug: { _type: "slug", current: meta.slug },
    lede,
    body: toPortableText(blocks, meta.slug),
    faqs: faqs.map((f, i) => ({ _type: "faq", _key: key(`${meta.slug}:faq${i}`), ...f })),
    description: meta.description,
    tags: meta.tags,
    publishedAt: iso(meta.publishedAt),
    ...(meta.updatedAt ? { updatedAt: iso(meta.updatedAt) } : {}),
    ...(meta.author ? { author: meta.author } : {}),
    ...(meta.footnote ? { footnote: meta.footnote } : {}),
  };
}
