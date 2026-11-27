#!/usr/bin/env node
/**
 * Blog post linter. Enforces the mechanical half of the devit-blog skill:
 * lengths, keyword placement, structure, links, FAQs, markets, and banned
 * phrasing. Judgement calls (is it useful, is it true) stay with the writer.
 *
 *   node scripts/blog/lint.mjs                 # every post in content/blog
 *   node scripts/blog/lint.mjs content/blog/x.md
 *
 * Exit code 1 if any post has errors. Warnings never fail the run.
 */
import { readdirSync, existsSync } from "node:fs";
import { join, basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parsePost, plain, links, TAGS } from "./post.mjs";
import { BANNED, SUSPECT, US_SPELLINGS } from "./voice.mjs";

const ROOT = resolve(fileURLToPath(import.meta.url), "../../..");
export const CONTENT_DIR = join(ROOT, "content/blog");

// Internal paths that resolve without a redirect. Blog slugs are added from content/blog.
const STATIC_PATHS = new Set([
  "/", "/services", "/work", "/about", "/contact", "/blogs",
  "/services/branding", "/services/web-development", "/services/mobile-apps", "/services/seo-analytics",
  "/work/klinik-mediviron", "/work/the-cradle", "/work/devit-learn", "/work/duebox",
]);

const STOP = new Set(
  "a an the of to in on for and or is are do does it how what why which vs versus with your you my i can should will be by at from".split(" ")
);

const words = (s) => plain(s).trim().split(/\s+/).filter(Boolean);
const sigWords = (s) => words(s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, " ")).filter((w) => !STOP.has(w));
// Loose stem: plurals off, and British -ise/-isation match American -ize/-ization.
const norm = (w) => w.replace(/is(ation|e|ed|ing)$/, "iz$1").replace(/ies$/, "y").replace(/([^s])s$/, "$1");

/** True if every significant word of `kw` appears (loosely) in `text`. */
function coversKeyword(text, kw, share = 1) {
  const have = new Set(sigWords(text).map(norm));
  const need = sigWords(kw).map(norm);
  if (!need.length) return true;
  return need.filter((w) => have.has(w)).length / need.length >= share;
}

function sentences(text) {
  const t = plain(text)
    .replace(/\b(e\.g|i\.e|vs|etc|approx|Dr|Mr|Ms|Sdn|Bhd|Pvt|Ltd|No)\./g, "$1")
    .replace(/\b([A-Z])\.(?=[A-Z]\.)/g, "$1");
  return t.split(/(?<=[.!?])["')\]]?\s+(?=["'(₹$]?[A-Z0-9₹])/).filter((s) => s.trim());
}

function phraseRegex(p, flags = "giu") {
  const esc = p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "['’]");
  return new RegExp(`(?<![\\p{L}\\p{N}-])${esc}(?![\\p{L}\\p{N}-])`, flags);
}

export function lintFile(file, knownSlugs) {
  const errors = [];
  const warns = [];
  let post;
  try {
    post = parsePost(file);
  } catch (e) {
    return { errors: [e.message], warns };
  }
  const { meta, lede, blocks, faqs } = post;
  const kw = meta.keyword ?? "";

  // ---- required fields
  for (const f of ["title", "slug", "keyword", "description", "publishedAt"]) {
    if (!meta[f]) errors.push(`frontmatter "${f}" is required`);
  }
  if (!meta.title || !meta.slug) return { errors, warns };

  // ---- title: rendered as "<title> | DevIt" (+8 chars)
  const tl = meta.title.length;
  if (tl > 54) errors.push(`title is ${tl} chars; max 54 (renders as ${tl + 8} with " | DevIt")`);
  else if (tl > 47) warns.push(`title is ${tl} chars; aim for 47 or less so the full title tag stays under 55`);
  if (!coversKeyword(meta.title, kw)) errors.push(`title must contain the keyword "${kw}" (or a close form of every word in it)`);
  else {
    const first = sigWords(kw).map(norm)[0];
    const pos = sigWords(meta.title).map(norm).indexOf(first);
    if (pos > Math.max(2, sigWords(meta.title).length / 2)) warns.push("keyword sits late in the title; move it toward the front");
  }
  if (/[A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+/.test(meta.title.replace(/^\S+\s/, ""))) {
    warns.push("title looks Title Cased; use sentence case");
  }

  // ---- slug
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.slug)) errors.push(`slug "${meta.slug}" must be lowercase words joined by hyphens`);
  if (basename(file, ".md") !== meta.slug) errors.push(`file name must equal the slug (${meta.slug}.md)`);
  if (meta.slug.length > 60) warns.push(`slug is ${meta.slug.length} chars; keep it short`);
  if (!coversKeyword(meta.slug.replace(/-/g, " "), kw, 0.6)) warns.push("slug is missing most of the keyword");

  // ---- description
  const dl = (meta.description ?? "").length;
  if (dl > 160 || dl < 110) errors.push(`description is ${dl} chars; must be 110-160`);
  else if (dl < 120 || dl > 155) warns.push(`description is ${dl} chars; 120-155 is the sweet spot`);
  if (!coversKeyword((meta.description ?? "").slice(0, 105), kw, 0.5)) {
    warns.push("description should carry the keyword (or a variant) in its first 105 chars, before mobile truncation");
  }

  // ---- lede
  const lw = words(lede).length;
  if (lw < 35 || lw > 65) errors.push(`lede is ${lw} words; must be 40-55`);
  else if (lw < 40 || lw > 55) warns.push(`lede is ${lw} words; aim for 40-55`);
  if (!coversKeyword(lede, kw, 0.75)) errors.push("lede must answer the keyword directly and contain it (or a close variant)");

  // ---- tags
  if (!meta.tags.length || meta.tags.length > 4) errors.push("1-4 tags required");
  for (const t of meta.tags) if (!TAGS.includes(t)) errors.push(`unknown tag "${t}" (allowed: ${TAGS.join(", ")})`);

  // ---- dates
  const pub = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(meta.publishedAt) ? meta.publishedAt + "T09:00:00+08:00" : meta.publishedAt);
  if (Number.isNaN(pub)) errors.push(`publishedAt "${meta.publishedAt}" is not a date`);
  if (meta.updatedAt && Date.parse(meta.updatedAt) < pub) errors.push("updatedAt is before publishedAt");

  // ---- structure
  const h2s = blocks.filter((b) => b.type === "h2");
  const paras = blocks.filter((b) => b.type === "p");
  const bodyText = blocks.map((b) => b.text).join("\n");
  const allText = [lede, bodyText, ...faqs.map((f) => `${f.question} ${f.answer}`)].join("\n");
  const bodyWords = words(bodyText).length;

  if (bodyWords < 800) errors.push(`body is ${bodyWords} words; minimum 800 (target 1,100-1,800)`);
  else if (bodyWords < 1000) warns.push(`body is ${bodyWords} words; target 1,100-1,800 unless the SERP says shorter wins`);
  if (bodyWords > 2600) warns.push(`body is ${bodyWords} words; check every section earns its place`);
  if (h2s.length < 4) errors.push(`only ${h2s.length} H2 sections; need at least 4`);
  if (!h2s.some((h) => coversKeyword(h.text, kw, 0.5))) warns.push("no H2 carries the keyword or a variant");
  if (blocks[0]?.type !== "h2") errors.push("body after the lede must start with an H2");

  // Words capitalised mid-sentence in the body are proper nouns (Flutter, Malaysia), not Title Case.
  const proper = new Set([...plain(bodyText).matchAll(/[a-z,]\s+([A-Z][\w.]+)/g)].map((m) => m[1]));
  for (const b of blocks) {
    if (b.type === "h2" || b.type === "h3") {
      const ws = b.text.split(/\s+/).slice(1).filter((w) => w.length > 3 && !/^[A-Z0-9]{2,}$/.test(w) && !proper.has(w.replace(/[?:,]$/, "")));
      if (ws.length >= 3 && ws.filter((w) => /^[A-Z]/.test(w)).length / ws.length > 0.5) warns.push(`heading "${b.text}" looks Title Cased; use sentence case`);
    }
  }

  blocks.forEach((b, i) => {
    if (b.type !== "p") return;
    const n = sentences(b.text).length;
    const snippet = plain(b.text).slice(0, 60);
    if (n > 4) errors.push(`paragraph has ${n} sentences (max 3): "${snippet}..."`);
    else if (n > 3) warns.push(`paragraph has ${n} sentences (max 3): "${snippet}..."`);
    if (blocks[i - 1]?.type === "h2" && n > 3) warns.push(`section "${blocks[i - 1].text}" should open with a short takeaway`);
    if (/^[^.!]*\?/.test(plain(b.text)) && sentences(b.text)[0]?.trim().endsWith("?")) {
      warns.push(`paragraph opens with a rhetorical question: "${snippet}..."`);
    }
  });

  // ---- links
  const all = links(bodyText);
  const internal = all.filter((l) => l.href.startsWith("/"));
  const external = all.filter((l) => /^https?:\/\//.test(l.href));
  if (internal.length < 3) errors.push(`${internal.length} internal links; need at least 3`);
  if (!internal.some((l) => l.href.startsWith("/services/"))) errors.push("link at least one /services/<slug> page");
  for (const l of internal) {
    const path = l.href.split("#")[0].replace(/\/$/, "") || "/";
    const blogSlug = path.match(/^\/blogs\/(.+)$/)?.[1];
    if (blogSlug ? !knownSlugs.has(blogSlug) : !STATIC_PATHS.has(path)) {
      errors.push(`internal link "${l.href}" does not resolve (redirects and 404s are not allowed)`);
    }
    if (blogSlug === meta.slug) errors.push("post links to itself");
  }
  if (external.length < 2) errors.push(`${external.length} external source links; cite at least 2`);
  for (const l of external) if (!l.href.startsWith("https://")) errors.push(`external link must be https: ${l.href}`);
  for (const l of all) {
    if (/^(click here|here|this|read more|link)$/i.test(l.text.trim())) errors.push(`vague anchor text "${l.text}"`);
  }

  // ---- numbers and markets
  const figures = (plain(bodyText).match(/\d[\d,.]*/g) ?? []).length;
  if (figures < 5) warns.push(`only ${figures} numbers in the body; specific figures make posts citable`);
  if (!/\bMalaysia(n)?\b|Kuala Lumpur/.test(allText)) errors.push("mention Malaysia: every post serves Malaysian and Indian readers");
  if (!/\bIndia(n)?\b|Bengaluru|Mumbai|Delhi|Chennai|Hyderabad/.test(allText)) errors.push("mention India: every post serves Malaysian and Indian readers");
  const hasRM = /\bRM\s?\d/.test(allText);
  const hasINR = /₹\s?\d|\bINR\b|\brupees?\b/i.test(allText);
  if (hasRM !== hasINR) warns.push("prices appear in only one market's currency; give both RM and ₹");
  if (/(?<![A-Z])\$\s?\d|\bUSD\b/.test(allText) && !(hasRM && hasINR)) warns.push("dollar prices without RM and ₹ equivalents");

  // ---- sources: any price claim must be sourced ("# Sources" section)
  const sources = post.sources ?? [];
  if ((hasRM || hasINR) && !sources.length) errors.push('quotes RM or ₹ figures but has no "# Sources" section');
  for (const src of sources) if (!src.url.startsWith("https://")) errors.push(`source must be https: ${src.url}`);
  if (sources.some((src) => !src.checked)) warns.push('some sources have no "checked YYYY-MM-DD" date');

  // ---- FAQs
  if (faqs.length < 3 || faqs.length > 5) (faqs.length < 2 || faqs.length > 6 ? errors : warns).push(`${faqs.length} FAQs; use 3-5`);
  for (const f of faqs) {
    if (!f.question.endsWith("?")) errors.push(`FAQ question must end with "?": ${f.question}`);
    const n = words(f.answer).length;
    if (n > 70) errors.push(`FAQ answer is ${n} words (max 50): ${f.question}`);
    else if (n > 50) warns.push(`FAQ answer is ${n} words (max 50): ${f.question}`);
    if (links(f.answer).length) errors.push(`FAQ answers render as plain text; remove the link in: ${f.question}`);
  }

  // ---- voice
  const voiceText = plain([meta.title, meta.description, allText].join("\n"));
  for (const p of BANNED) {
    const hits = voiceText.match(phraseRegex(p));
    if (hits) errors.push(`banned phrase "${p}" x${hits.length}`);
  }
  for (const p of SUSPECT) {
    const hits = voiceText.match(phraseRegex(p));
    if (hits) warns.push(`weak/AI-ish word "${p}" x${hits.length}; cut it or say something specific`);
  }
  const kwLower = kw.toLowerCase();
  for (const p of US_SPELLINGS) {
    // Case-sensitive, so capitalised proper nouns ("Pew Research Center", schema "Organization") pass.
    const hits = (plain(allText).match(phraseRegex(p, "gu")) ?? []).length - (kwLower.includes(p) ? (allText.toLowerCase().split(kwLower).length - 1) : 0);
    if (hits > 0) warns.push(`US spelling "${p}" x${hits}; use British spelling in body copy`);
  }
  const em = (voiceText.match(/—/g) ?? []).length;
  if (em) errors.push(`${em} em dash(es); use a comma, full stop, colon or brackets`);
  const en = (voiceText.match(/–/g) ?? []).length;
  if (en) errors.push(`${en} en dash(es); write ranges as "1 to 3 weeks"`);
  const spaced = (voiceText.match(/\s-\s/g) ?? []).length;
  if (spaced) errors.push(`${spaced} spaced hyphen(s) used as a dash`);
  const bangs = (voiceText.match(/!/g) ?? []).length;
  if (bangs) warns.push(`${bangs} exclamation mark(s)`);
  const exact = (bodyText.toLowerCase().match(phraseRegex(kwLower)) ?? []).length;
  if (exact > 5) warns.push(`exact keyword appears ${exact} times in the body; swap some for variants`);

  return { errors, warns, stats: { bodyWords, ledeWords: lw, titleChars: tl, descChars: dl, h2: h2s.length, internal: internal.length, external: external.length, faqs: faqs.length } };
}

export function postFiles() {
  if (!existsSync(CONTENT_DIR)) return [];
  return readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md")).map((f) => join(CONTENT_DIR, f));
}

// ---- CLI
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const files = args.length ? args.map((a) => resolve(a)) : postFiles();
  const every = postFiles();
  const knownSlugs = new Set(every.map((f) => basename(f, ".md")));
  // Posts already live in Sanity are valid link targets even if their source isn't in this checkout.
  try {
    const { query } = await import("./sanity.mjs");
    for (const s of await query(`*[_type == "blog" && defined(slug.current)].slug.current`)) knownSlugs.add(s);
  } catch {
    console.log("(offline: checking internal blog links against content/blog only)");
  }

  // Cross-post duplicate checks.
  const titles = new Map();
  const dupes = [];
  for (const f of every) {
    try {
      const t = parsePost(f).meta.title?.toLowerCase();
      if (titles.has(t)) dupes.push(`duplicate title in ${basename(f)} and ${basename(titles.get(t))}`);
      titles.set(t, f);
    } catch {}
  }

  let failed = dupes.length > 0;
  dupes.forEach((d) => console.log(`✖ ${d}`));
  for (const f of files) {
    const { errors, warns, stats } = lintFile(f, knownSlugs);
    const status = errors.length ? "FAIL" : "ok";
    console.log(`\n${status}  ${basename(f)}${stats ? `  (${stats.bodyWords} words, title ${stats.titleChars}c, desc ${stats.descChars}c, lede ${stats.ledeWords}w, ${stats.h2} H2, ${stats.internal} int / ${stats.external} ext links, ${stats.faqs} FAQs)` : ""}`);
    errors.forEach((e) => console.log(`  ✖ ${e}`));
    warns.forEach((w) => console.log(`  ⚠ ${w}`));
    if (errors.length) failed = true;
  }
  process.exit(failed ? 1 : 0);
}
