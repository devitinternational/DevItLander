#!/usr/bin/env node
/**
 * Lints, then publishes blog posts from content/blog to Sanity.
 *
 *   node scripts/blog/publish.mjs content/blog/a.md content/blog/b.md
 *   node scripts/blog/publish.mjs --dry-run content/blog/a.md   # print the Sanity doc
 *   node scripts/blog/publish.mjs --update content/blog/a.md    # overwrite an existing post
 *
 * Refuses to publish a post with lint errors, a slug already taken by another
 * document, or (without --update) a post that already exists. Documents get a
 * stable id (blog-<slug>) so --update edits in place instead of duplicating.
 */
import { basename, resolve } from "node:path";
import { parsePost, toSanityDoc } from "./post.mjs";
import { lintFile, postFiles } from "./lint.mjs";
import { query, mutate, revalidateSite } from "./sanity.mjs";
import { indexNow } from "./indexnow.mjs";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const update = args.includes("--update");
const files = args.filter((a) => !a.startsWith("--")).map((a) => resolve(a));

if (!files.length) {
  console.error("Usage: node scripts/blog/publish.mjs [--dry-run] [--update] <content/blog/slug.md> ...");
  process.exit(1);
}

const knownSlugs = new Set(postFiles().map((f) => basename(f, ".md")));
for (const s of await query(`*[_type == "blog" && defined(slug.current)].slug.current`)) knownSlugs.add(s);
const docs = [];
for (const f of files) {
  const { errors } = lintFile(f, knownSlugs);
  if (errors.length) {
    console.error(`✖ ${basename(f)} has ${errors.length} lint error(s). Run: node scripts/blog/lint.mjs ${f}`);
    process.exit(1);
  }
  docs.push(toSanityDoc(parsePost(f)));
}

if (dryRun) {
  console.log(JSON.stringify(docs, null, 2));
  process.exit(0);
}

const existing = await query(
  `*[_type == "blog" && (slug.current in $slugs || _id in $ids)]{_id, "slug": slug.current}`,
  { slugs: docs.map((d) => d.slug.current), ids: docs.map((d) => d._id) }
);

for (const d of docs) {
  const clash = existing.find((e) => e.slug === d.slug.current && e._id.replace(/^drafts\./, "") !== d._id);
  if (clash) {
    console.error(`✖ slug "${d.slug.current}" already belongs to ${clash._id} (created in the Studio?). Pick another slug.`);
    process.exit(1);
  }
  if (!update && existing.some((e) => e._id === d._id)) {
    console.error(`✖ ${d.slug.current} is already published. Re-run with --update to overwrite it.`);
    process.exit(1);
  }
}

const res = await mutate(docs.map((d) => ({ createOrReplace: d })));
console.log(`✔ published ${res.results?.length ?? docs.length} post(s) to Sanity (transaction ${res.transactionId})`);
for (const d of docs) console.log(`  https://www.devitinternational.com/blogs/${d.slug.current}`);
console.log(`revalidate: ${await revalidateSite()}`);
console.log(`indexnow: ${await indexNow([...docs.map((d) => `https://www.devitinternational.com/blogs/${d.slug.current}`), "https://www.devitinternational.com/blogs"])}`);
