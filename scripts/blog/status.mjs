#!/usr/bin/env node
/**
 * What's live, what's local-only, and whether a new batch is due.
 *
 *   node scripts/blog/status.mjs              # table of posts
 *   node scripts/blog/status.mjs --due 3      # DUE or NOT_DUE: newest post at least 3 days old?
 *
 * Reads the public dataset, so it works without a token.
 */
import { basename } from "node:path";
import { postFiles } from "./lint.mjs";
import { parsePost } from "./post.mjs";
import { query } from "./sanity.mjs";

const args = process.argv.slice(2);
const dueIdx = args.indexOf("--due");

const live = await query(
  `*[_type == "blog" && !(_id in path("drafts.**"))] | order(publishedAt desc){title, "slug": slug.current, publishedAt, tags}`
);

if (dueIdx !== -1) {
  const days = Number(args[dueIdx + 1] ?? 3);
  const newest = live[0]?.publishedAt ? Date.parse(live[0].publishedAt) : 0;
  const ageDays = (Date.now() - newest) / 86_400_000;
  // 2h of slack so a run that fires slightly early still counts.
  console.log(ageDays >= days - 1 / 12 ? "DUE" : "NOT_DUE");
  console.log(`newest post: ${live[0]?.slug ?? "none"} (${ageDays.toFixed(1)} days old)`);
  process.exit(0);
}

const liveSlugs = new Set(live.map((p) => p.slug));
console.log(`Live in Sanity (${live.length}):`);
for (const p of live) console.log(`  ${p.publishedAt?.slice(0, 10)}  ${p.slug}  [${(p.tags ?? []).join(", ")}]`);

const local = postFiles().map((f) => ({ f, slug: basename(f, ".md") }));
const unpublished = local.filter((l) => !liveSlugs.has(l.slug));
console.log(`\nLocal only, not yet published (${unpublished.length}):`);
for (const u of unpublished) console.log(`  ${u.slug}  (${parsePost(u.f).meta.publishedAt})`);
