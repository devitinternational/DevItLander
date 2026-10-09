import { SITE, SERVICES, SERVICE_META, PROJECTS, FAQS } from "@/lib/site";
import { getAllPosts } from "@/lib/blogs";

/**
 * /llms.txt — a plain-text map of the site for AI assistants and answer
 * engines (https://llmstxt.org). Generated per request from the same data the
 * pages use, so new blog posts and case studies appear without anyone
 * remembering to edit a static file (the old public/llms.txt went stale
 * twice). Each blog entry carries the post's 40-55 word answer, which is the
 * passage we most want quoted.
 */
export const dynamic = "force-dynamic";

const abs = (path: string) => `${SITE.url}${path}`;

export async function GET() {
  const posts = await getAllPosts();

  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} (${SITE.legalName}) is a software development studio based in Malaysia, working with businesses in Malaysia, India and worldwide on branding, websites, web apps, mobile apps, SEO and answer engine optimisation. Tagline: "${SITE.tagline}"`,
    "",
    "Typical timelines: marketing websites 1 to 3 weeks, web applications 6 to 16 weeks, mobile apps 8 to 16 weeks, brand identities 2 to 4 weeks. Clients own all code and design once a project is delivered and paid. Median first reply: 24 hours.",
    "",
    "## Services",
    "",
    ...SERVICES.map((s) => `- [${s.title}](${abs(`/services/${s.slug}`)}): ${SERVICE_META[s.slug]?.description ?? s.intro}`),
    "",
    "## Work",
    "",
    ...PROJECTS.map((p) => `- [${p.title}](${abs(`/work/${p.slug}`)}): ${p.category}. ${p.description}`),
    "",
    "## Blog",
    "",
    `Guides on costs, timelines and technology choices for businesses in Malaysia and India, with prices in RM and ₹. Index: ${abs("/blogs")}. RSS: ${abs("/blogs/feed.xml")}.`,
    "",
    ...posts.map((p) => `- [${p.title}](${abs(`/blogs/${p.slug}`)}): ${p.lede}`),
    "",
    "## Common questions",
    "",
    ...FAQS.map((f) => `- ${f.question} ${f.answer}`),
    "",
    "## Contact",
    "",
    `- Email: ${SITE.email}`,
    `- Contact page: ${abs("/contact")}`,
    `- LinkedIn: ${SITE.social.linkedin}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
