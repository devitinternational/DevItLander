# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Inferred from the site, blog and case studies (confirm or correct):

- **Primary:** owners and founders of small and mid-sized businesses in Malaysia and India, such as clinics, schools, tuition centres, retailers (including Shopify stores) and early-stage startups. They need a website, web app, mobile app, brand or search visibility. Most are comparing a studio against freelancers and other agencies. They want a clear quote before they commit, and many first reach out on mobile.
- **Secondary:** people who arrive through the blog's cost and comparison guides, such as "website cost Malaysia" or "Flutter vs React Native", while researching a purchase.

## Product Purpose

DevIt International is a software studio based in Kuala Lumpur, Malaysia (confirmed by the owner, 2026-11-27). It serves businesses in Malaysia and India across four services: branding and marketing, web development, mobile apps, and SEO and analytics (including AEO). The website exists to turn qualified visitors into project briefs and discovery calls. Success means more qualified briefs and booked calls, with no loss of speed.

## Positioning

- One team covers brand, build and search. The same people design, engineer and rank the product.
- DevIt ships its own products (Duebox, karao, DevIt Learn) as well as client work.
- Clients own all code and design once the project is delivered and paid. There is no lock-in and no licensing fees.
- Median first reply is 24 hours. Nothing moves forward without client sign-off.

## Operating Context

- Contact today: tech@devitinternational.com, the /contact form and a booking modal. The booking modal collects a preferred slot but is not a live calendar. Leads arrive by Gmail via nodemailer.
- Blog: Sanity CMS at /blogs, with batches of posts every few days targeting Malaysia and India. Prices appear in RM and ₹.
- Process: Discovery → Design → Develop → Deploy, with support after launch.

## Capabilities and Constraints

- Stack: Next.js 16 (App Router), React 19, Tailwind 3, GSAP 3.15 (all plugins), Sanity, deployed on Vercel.
- Quoted timelines: marketing site 1–3 weeks; web app 6–16 weeks; mobile app 8–16 weeks; brand identity 2–4 weeks.
- **Pricing (decided 2026-11-26):** RM/₹ ranges appear only in FAQs and blog posts. Main pages and a pricing page show no prices. The site must collect each visitor's requirements so DevIt can send a tailored quote.
- **Primary conversion (decided 2026-11-26):** a multi-step project brief that flows into booking a discovery call, so one flow both qualifies the lead and schedules the call.

## Brand Commitments

- Name: DevIt (legal name DevIt International). Tagline: "Limitless Hustle, Measured Mastery."
- **Logo stays.** Palette and type are open for the revamp, **but the previous scheme (near-black with #fcbd1c yellow) must stay switchable back** through one config change.
- Voice: plain and specific, with British spelling in long-form copy. No AI-cliché words (the blog lint's banned list applies).
- Rejected motifs (2026-10-17): serif-italic accent words in headings, a hairline rule before eyebrow labels, and magnetic CTAs.

## Evidence on Hand

- Case studies (src/lib/site.ts): Klinik Mediviron (MY clinic), The Cradle (Montessori school, India), Duebox (tuition-centre operations, MY), DevIt Learn (internship platform).
- Not yet on the site: **TKO Malaysia** (Shopify store, owner Lynn).
- Named testimonial sources: Hima Bindu (Directress/owner, The Cradle), Lynn (owner, TKO Malaysia), Dr. Chandran a/l Vengedason (doctor/owner, Klinik Mediviron), Pranav (Duebox user). **Quotes must be approved by each person before publishing. Never ship unapproved words under a real name.**
- The user says client logos (with permission) and real outcome numbers are available. Nothing has been received yet, so no numbers or logos may be invented.
- About-page stats: 10+ projects shipped, 4 industries, clients in 3 countries, 24h median first reply.
- Gap: no real team photos or bios. This is the E-E-A-T gap the SEO audit flagged.

## Product Principles

1. Prove, don't claim: real shipped screens, approved quotes and real numbers.
2. Every page leads to the brief → call flow. Keep one primary action.
3. Speed is part of the pitch. A studio that sells fast websites cannot have a slow one.
4. Write for owners, not developers: outcomes and timelines first, stack second.

## Accessibility & Inclusion

Target WCAG 2.2 AA. All motion is gated by prefers-reduced-motion, and content stays visible when JS fails.
