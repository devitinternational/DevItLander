---
name: devit-blog
description: Research, write, lint and publish blog posts for devitinternational.com/blogs (Sanity-backed). Use for ANY request to write, add, draft, edit, refresh or publish a DevIt blog post, including the 5-post batch the user asks for every 3 days ("add this week's blogs", "next batch"). Every post must pass these rules and scripts/blog/lint.mjs before it goes live.
---

# DevIt blog posts

Posts live in **Sanity** (project `7fbeyzla`, dataset `production`, type `blog`), not in the repo's pages. The site reads them through `src/lib/blogs.ts` and renders `/blogs` and `/blogs/<slug>`. We keep a Markdown source for every post in `content/blog/<slug>.md` so posts are reviewable in git, lintable, and re-publishable.

Readers are business owners and product people in **Malaysia and India**. Every post is written for both markets.

## Workflow

Do these in order. Don't skip the research or the lint.

1. **Check what exists.** `node scripts/blog/status.mjs` lists live posts and local-only drafts. Read `references/topics.md` for the backlog and what's already covered. Never write a post that targets a keyword an existing post already targets (that's cannibalisation); update the old post instead.
2. **Pick the topic and one primary keyword.** One post, one keyword. Pick from the backlog unless the user gave a topic. For a batch, mix services (web, mobile, SEO/AEO, branding/design, business) and search intents (informational, comparison, cost/commercial).
3. **Check search intent and whether we can win.** WebSearch the keyword (try the Malaysian and the Indian phrasing, e.g. "website cost Malaysia" and "website development cost in India"). Look at what ranks: is it a guide, a comparison, a price list, a checklist? Match that format. Note the questions the top results answer, and the ones they skip. Those gaps are your angle. Then apply "Ranking rules" below: if page one is all giants, narrow the keyword before writing.
4. **Gather facts with sources.** Every statistic, price, date, version number, law or tax rate needs a primary source you have opened with WebFetch in this session. Prefer: official docs (Google Search Central, web.dev, framework docs), government/regulator pages, original research (Pew, HTTP Archive, Stack Overflow survey, DataReportal), company earnings/blogs. Prefer data from the last 12 months. **Never invent a number, study, quote, client, or result.** If you can't source it, cut it or say it's our experience.
5. **Write the file** `content/blog/<slug>.md` in the format below.
6. **Lint.** `node scripts/blog/lint.mjs content/blog/<slug>.md`. Fix every ✖ error. Treat ⚠ warnings as things to fix unless you have a reason (write the reason in your summary).
7. **Voice pass.** Re-read the post against "Voice" below, out loud in your head. The linter catches banned words; it cannot catch a paragraph that says nothing. Cut those.
8. **Publish.** `node scripts/blog/publish.mjs content/blog/<slug>.md` (needs `SANITY_API_WRITE_TOKEN`). Use `--update` only when deliberately overwriting an existing post, and set `updatedAt` when you do.
9. **Verify.** Publishing also submits the new URLs to IndexNow (Bing, which feeds ChatGPT search and Copilot); check the `indexnow:` line says 200 or 202. `node scripts/blog/status.mjs` shows it live. Then `curl -s https://www.devitinternational.com/blogs/<slug>` should return 200 with the title. If it 404s, the Sanity webhook to `/api/revalidate` isn't firing; say so in your report (a redeploy also refreshes it).
10. **Link it in.** Add a link to the new post from 1 or 2 older posts in the same cluster where it genuinely helps, set their `updatedAt`, and re-publish them with `--update`. New posts with no internal links pointing at them get crawled late and rank late.
11. **Record it.** Move the topic from Backlog to Published in `references/topics.md` (slug + date), add 2 fresh backlog ideas if the backlog has under 15 left, and commit `content/blog/` + `topics.md`.

## Ranking rules

Nobody can guarantee a ranking. These rules are what moves the odds for a young domain like ours.

- **Pick keywords we can win.** If the top 10 results for a keyword are all giants (Google/web.dev, Wikipedia, HubSpot, Semrush, Canva, big publishers, global dev sites) and no small studio or blog ranks, don't target the head term. Narrow it with a market, audience or price angle ("app development cost Malaysia", "brand guidelines for multilingual brands"). A post that ranks third for a narrow query beats one on page five for a broad one.
- **Favour commercial-investigation topics close to a service**: costs, comparisons, "how to choose", timelines. They're the queries where a Malaysian or Indian business is about to hire someone, and where local results beat global ones. At least 2 of every 5 posts in a batch should be this kind.
- **Build clusters, not one-offs.** Every post belongs to one service cluster via its tags. Service pages list matching posts automatically (`SERVICE_BLOG_TAGS` in `src/lib/site.ts`), each post links up to its service page, and posts in the same cluster link to each other.
- **Add something the top results don't have.** Before writing, name the gap in one sentence: local prices in both currencies, tax or payment detail, a clearer direct answer, a decision rule, first-party process detail. If you can't name one, pick another topic. Pages that repeat what already ranks don't rank.
- **Scaled content is a risk, not a strategy.** Google's spam policies target pages mass-produced mainly to rank, however they're written. Five posts every three days is only safe if every one is sourced, specific and genuinely useful. When quality and volume conflict, publish fewer.
- **Keep old posts alive.** When a fact, price or version in a published post goes stale, fix it, set `updatedAt`, and `--update`. Freshness is a ranking and AI-citation signal, and a wrong price is worse than no price.

## Source file format

```md
---
title: How long does it take to build a website?
slug: how-long-does-it-take-to-build-a-website
keyword: how long does it take to build a website
description: Marketing sites take 1 to 3 weeks, web apps 6 to 16. What drives the timeline in Malaysia and India, phase by phase, and how to keep it short.
tags: Web Development, Business
publishedAt: 2026-09-25T18:00:00+08:00
updatedAt:
author:
footnote:
---

The lede goes here as the first paragraph: 40 to 55 words that answer the title directly and stand alone.

## First section heading

Body copy...

- bullet
1. numbered
> a quote
> [!NOTE] a callout box (plain text only, no links or bold)

Table: Website build costs, 2026 (first build, before running costs)
| Option | Malaysia (RM) | India (₹) |
|---|---|---|
| Freelancer, template-based | RM1,500 to RM5,000 | ₹15,000 to ₹50,000 |
| Small studio, custom design | RM6,000 to RM15,000 | ₹80,000 to ₹1,50,000 |

Inline: **bold**, *italic*, `code`, [anchor text](/services/web-development), [source name](https://...).

# FAQ

### A question someone actually searches?
A direct answer under 50 words. Plain text, no links.

# Sources

- [Exact page title](https://primary-source.example/page), Publisher, checked 2026-11-27
```

- The file name must equal the slug. The body must not contain `#` H1s; the title is the page's H1. `# FAQ` is the one exception and marks the FAQ section.
- `publishedAt`: the real time you publish, with the `+08:00` offset. Never a future date (the site shows posts immediately, future date and all). In a batch, stagger by a minute per post in the order you want them listed (newest on top).
- `author`: leave empty unless the user names a real DevIt person. Never invent a byline. Empty means the post is credited to DevIt.
- `tags`: 1 to 4 from exactly this list: SEO, AEO, Web Development, Mobile Apps, Design, Branding, Performance, Business.
- **Tables**: put price ranges and side-by-side comparisons in a GFM pipe table, not a bullet list. The first row is the header; an optional `Table: caption` line goes directly above it (no blank line). Cells are plain text (no links or bold), ranges written "RM1,500 to RM5,000" (no dashes). The site renders them as ruled, scrollable tables.
- **`# Sources`** (after `# FAQ`): one line per primary source you actually used: `- [Exact page title](https://url), Publisher, checked YYYY-MM-DD`. Required for any post that quotes RM or ₹ figures (lint fails without it), and expected on every post. Sources render under the article and become `citation` entries in the BlogPosting schema. Only list pages you opened this session; never a source you didn't read.
- `footnote`: optional small print, e.g. "Prices checked September 2026. They move; ask us for a current quote."

## SEO rules

Based on Semrush's SEO blog post guide, adapted to this site.

- **Title** (also the H1): primary keyword as close to the front as it reads naturally. The site appends " | DevIt" (8 chars), so keep titles to **47 characters or less** (hard max 54). Unique across the site. Sentence case. Specific and click-worthy, no clickbait, no "Ultimate guide".
- **Slug**: short, lowercase, hyphenated, contains the keyword, no dates or stop-word padding when avoidable. Never change a published slug.
- **Meta description**: 120 to 155 characters (hard 110 to 160). Put the keyword or a close variant and the core value in the **first 105 characters**, because mobile cuts there. End with a reason to click, not "Learn more".
- **Keyword placement**: title, lede, at least one H2 (as a variant or question), naturally in the body. Use synonyms and variations; the exact phrase more than ~5 times is stuffing.
- **Length**: match what ranks. Default 1,100 to 1,800 words of body. Never pad to hit a number.
- **Structure**: H2 for each main question, H3 only inside an H2. At least 4 H2s. Headings say what the section answers ("What slows a project down"), not labels ("Challenges").
- **Paragraphs**: 1 to 3 sentences, one idea each. Open every section with its takeaway in the first sentence, then the detail.
- **Internal links**: at least 3, including at least one `/services/<slug>` page. Link where it helps the reader: `/services/web-development`, `/services/mobile-apps`, `/services/branding`, `/services/seo-analytics`, `/work/<slug>` case studies, other `/blogs/<slug>` posts, `/contact`. Descriptive anchor text, never "click here". Only paths that resolve directly (no redirects).
- **External links**: at least 2, to the primary sources for your facts. Never link to competing agencies or studios.
- **Freshness**: set `updatedAt` when you meaningfully revise a post. Put the year in the title only when the content is genuinely year-specific (prices, rankings, versions).
- **Images**: the schema supports a cover image and inline images, but we don't have an image pipeline yet. Don't add stock filler.

## AEO rules (getting quoted by AI answers)

- The **lede** is the answer: 40 to 55 words, self-contained, answers the title as if it were the only paragraph an engine lifts. No "In this post" setup.
- Specific numbers beat vague claims ("48% of mobile sites pass", not "many sites fail"). Each stat is one or two short sentences with its source linked right there.
- **FAQs**: 3 to 5 real follow-up questions (the "People also ask" kind) that the body doesn't already answer word for word. Each answer under 50 words, direct, plain text. They render on the page and emit FAQPage schema.
- Name things precisely: product names, versions, standards (e.g. "React Native 0.76", "WCAG 2.2 AA", "SST at 8%").

## Malaysia and India

Every post serves both markets. The linter fails a post that doesn't mention both.

- **Prices** in both RM and ₹ when you give prices. Don't lead with USD. If you convert, say it's approximate and give the date.
- **Local detail that's true and useful**, where the topic touches it: taxes (Malaysia SST 8% on taxable services since 1 March 2024; India GST 18% on IT services, exports zero-rated under LUT), payments (FPX, DuitNow, Touch 'n Go eWallet; UPI, Razorpay, Paytm), messaging (WhatsApp Business is the default channel in both), languages (Bahasa Malaysia, Chinese, Tamil; Hindi and regional languages), data law (Malaysia PDPA 2010; India DPDP Act 2023), domains (.my / .com.my; .in / .co.in), holidays that shift timelines (Hari Raya, Chinese New Year, Deepavali/Diwali).
- Don't force it. If a detail doesn't change the reader's decision, leave it out. One precise local paragraph beats a sprinkle of place names.
- **British spelling** in body copy (optimise, colour, behaviour, centre, organisation), which is standard in both countries. Titles and the `keyword` field may use the spelling people search ("optimization") when that's the dominant query.

## Voice: no AI-sounding language

Write like a senior developer at DevIt explaining something to a client they respect: direct, concrete, a bit opinionated, never salesy. Read `references/voice.md` for examples. The rules:

- **Lead with the answer.** No warm-up, no "In today's digital age", no defining the obvious.
- **Be specific.** Numbers, tool names, versions, prices, timeframes, real trade-offs. If a sentence would fit in any article on any topic, cut it.
- **Have an opinion when we have one**, and say when the cheaper or simpler option is the right call. That's what makes it trustworthy.
- **Vary rhythm.** Mix short sentences with longer ones. Contractions are fine.
- **No em dashes or en dashes.** Use commas, full stops, colons or brackets. Ranges are "1 to 3 weeks", "RM5,000 to RM15,000".
- **Banned words and phrases** are in `scripts/blog/voice.mjs` (delve, seamless, leverage, robust, landscape, crucial, unlock, elevate, "when it comes to", "in conclusion", ...). The linter fails on them. Don't swap in a synonym; rewrite the sentence to say the concrete thing.
- **No stock structures**: no "X isn't just Y, it's Z"; no triplets of adjectives; no paragraphs that open with a rhetorical question; no section-ending summary lines ("The bottom line: ..."); no "Let's dive in"; no hedging stacks ("can potentially help to").
- **Headings in sentence case.** Bold sparingly (a phrase or two per post, not per paragraph).
- **"We" means DevIt** and only backs claims that are true. First-party facts we can state are in `references/devit-facts.md`. Nothing else: no invented clients, results, percentages, testimonials or years of experience.
- **One closing CTA at most**, plain and specific (e.g. link to `/services/mobile-apps` or `/contact`). Don't end with a pitch in every section.

## Batches (5 posts, requested every 3 days)

- 5 posts per batch, each a different primary keyword, spread across at least 3 service areas.
- The user triggers batches by hand, roughly every 3 days. Run `node scripts/blog/status.mjs --due 3` first: if it prints `NOT_DUE`, tell the user when the last batch went out and ask whether to go ahead anyway.
- Research, write and lint all 5 before publishing any. Publish them in one run.
- Quality bar doesn't drop for volume. If you can only get 4 posts to pass properly, publish 4 and say why.
- Commit message: `blog: add <n> posts (<YYYY-MM-DD>)` listing the slugs.

## Tooling

| Command | What it does |
|---|---|
| `node scripts/blog/status.mjs` | Live posts, local-only drafts |
| `node scripts/blog/status.mjs --due 3` | `DUE` / `NOT_DUE`: has it been 3 days since the newest post? |
| `node scripts/blog/lint.mjs [files]` | Enforces the mechanical rules above; exit 1 on errors |
| `node scripts/blog/publish.mjs [--dry-run] [--update] files` | Lints, then writes to Sanity, then pings IndexNow; optionally revalidates the site |
| `node scripts/blog/indexnow.mjs [urls] [--sitemap]` | Re-submits URLs (or the whole live sitemap) to IndexNow |

Environment: `SANITY_API_WRITE_TOKEN` (Sanity Editor token, required to publish), `SANITY_REVALIDATE_SECRET` (optional; lets publish bust the site cache itself if the Sanity webhook isn't set up). Both go in `.env.local` at the repo root (gitignored). Never commit them or print them.
