/**
 * Central content + config for the DevIt site.
 *
 * Single source of truth so every page, the navigation, the sitemap, and the
 * JSON-LD schema all read from the same data. Pure data only (no JSX, no images)
 * so this module is safe to import from Server Components that generate metadata.
 */

export const SITE = {
  name: "DevIt",
  legalName: "DevIt International",
  url: "https://www.devitinternational.com",
  tagline: "Limitless Hustle, Measured Mastery.",
  description:
    "DevIt is a premium software development studio offering branding, web development, mobile apps, and SEO. We turn ideas into products people actually use.",
  email: "tech@devitinternational.com",
  careersEmail: "careers@devitinternational.com",
  country: "MY",
  locality: "Malaysia",
  brandColor: "#fcbd1c",
  /** Active colour scheme, stamped on <html data-palette>. "classic" restores
   *  the near-black + #fcbd1c look; tokens live in src/app/globals.css. */
  palette: "v2" as "classic" | "v2",
  /** Issue date of the current drawing set (the 2026-11 revamp). */
  issued: "27 Nov 2026",
  whatsapp: "60122472506",
  /** Cal.com "username/event" for the discovery call. Empty = request-a-slot fallback. */
  calLink: "",
  phoneDisplay: "+60 12-247 2506",
  social: {
    instagram: "https://instagram.com/devitintl",
    x: "https://x.com/devitintl",
    linkedin: "https://www.linkedin.com/company/devitintl/",
  },
} as const;

/** Primary navigation — real routes now, not hash anchors. */
export const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

export type Service = {
  slug: string;
  number: string;
  title: string;
  /** Short card description used on the home + services hub. */
  excerpt: string;
  /** One-line value prop for hero/meta. */
  tagline: string;
  /** Longer intro for the service detail page. */
  intro: string;
  /** Two-paragraph overview rendered on the detail page. */
  overview: string[];
  /** What the engagement includes. */
  capabilities: string[];
  /** Outcome-focused bullets. */
  outcomes: string[];
  /** Common tech / deliverables. */
  deliverables: string[];
  /** Service-specific FAQs (AEO). */
  faqs: { question: string; answer: string }[];
  /** image key resolved in the client layer */
  image: string;
  /** SEO-targeted keywords for the service detail page meta tag. */
  seoKeywords: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "branding",
    number: "01",
    title: "Branding & Marketing",
    excerpt:
      "Brands that stick and identities that speak. We craft visual systems, messaging, and marketing that make your company impossible to ignore.",
    tagline: "Logo, colours, type and a guidelines file your team can use without us.",
    intro:
      "A brand is the promise people remember. We build visual systems, voice, and go-to-market assets that make ambitious companies impossible to ignore, and easy to trust.",
    overview: [
      "Branding is more than a logo. It's the entire impression your company leaves, the colours, the words, the feeling someone gets in the first three seconds. We start by understanding what makes you different, then translate that into a coherent identity that works everywhere your audience meets you, from your website to a single social post.",
      "Every brand we build is documented and reusable, so your team can keep shipping on-brand long after we hand it over. You get clear guidelines, a flexible visual system, and messaging that turns first impressions into lasting trust, not a one-off design that falls apart the moment you grow.",
    ],
    capabilities: [
      "Brand strategy & positioning",
      "Logo & visual identity systems",
      "Messaging & tone of voice",
      "Marketing collateral & social kits",
      "Pitch decks & launch campaigns",
    ],
    outcomes: [
      "A coherent identity that scales across every touchpoint",
      "Messaging that converts attention into trust",
      "Assets your team can actually reuse",
    ],
    deliverables: ["Brand Guidelines", "Logo Suite", "Design System", "Social Templates"],
    faqs: [
      {
        question: "How long does a brand identity project take?",
        answer:
          "A focused brand identity usually takes 2 to 4 weeks, depending on scope. You get a clear timeline upfront and sign off at every stage.",
      },
      {
        question: "Do I own the final brand assets?",
        answer:
          "Yes. Once the project is delivered and paid, every file, source artwork included, is fully yours with no licensing fees.",
      },
      {
        question: "How much does logo and brand design cost in Malaysia and India?",
        answer:
          "An experienced freelancer usually charges RM1,000 to RM3,000, or ₹15,000 to ₹50,000, for a logo. A studio identity with guidelines typically runs RM3,000 to RM10,000, or ₹25,000 to ₹75,000. Our logo design cost guide breaks down what each level includes.",
      },
    ],
    image: "branding",
    seoKeywords: [
      "branding agency Malaysia",
      "brand identity design",
      "logo design agency",
      "brand strategy for startups",
      "visual identity design",
      "marketing agency Malaysia",
      "branding and marketing",
    ],
  },
  {
    slug: "web-development",
    number: "02",
    title: "Web Development",
    excerpt:
      "Clean code and fast pages. We build responsive websites and web apps engineered to scale as your business grows.",
    tagline: "Marketing sites and web apps on Next.js, handed over with the code.",
    intro:
      "We design and engineer websites and web apps that load fast, rank well, and feel effortless, from marketing sites to complex, data-heavy platforms.",
    overview: [
      "A great website is fast, findable, and effortless to use. We build on modern foundations like React, Next.js, and TypeScript, so your site loads in milliseconds, ranks well in search, and scales cleanly as you add features. No bloated templates, no fragile plugins, no surprises six months down the line.",
      "Whether you need a marketing site that converts or a full web application with dashboards, authentication, and integrations, we architect it to last. Performance and SEO are baked in from the first commit, not bolted on at the end, so the product you launch keeps performing as your traffic and team grow.",
    ],
    capabilities: [
      "Marketing & landing sites",
      "Web applications & dashboards",
      "Headless CMS & content platforms",
      "API design & integrations",
      "Performance & Core Web Vitals tuning",
    ],
    outcomes: [
      "Sub-second loads and clean Lighthouse scores",
      "A codebase that scales without rewrites",
      "SEO-ready architecture from day one",
    ],
    deliverables: ["Next.js / React Build", "Responsive UI", "CMS Integration", "Analytics Setup"],
    faqs: [
      {
        question: "How long does it take to build a website?",
        answer:
          "A marketing website typically takes 1 to 3 weeks. A full web application takes longer and is scoped upfront with a detailed timeline before any work begins.",
      },
      {
        question: "Which tech stack do you build on?",
        answer:
          "We build modern web apps on React and Next.js with TypeScript and TailwindCSS, deployed on fast, scalable infrastructure.",
      },
      {
        question: "How much does a website cost in Malaysia and India?",
        answer:
          "A custom-designed marketing site from a studio usually costs RM6,000 to RM15,000 in Malaysia, or ₹80,000 to ₹1,50,000 in India. Online stores and web apps cost more. Our website cost guide has the full ranges, including running costs.",
      },
    ],
    image: "web",
    seoKeywords: [
      "web development agency Malaysia",
      "custom website development",
      "Next.js development agency",
      "React web development",
      "web app development India",
      "website design and development",
      "web development company",
    ],
  },
  {
    slug: "mobile-apps",
    number: "03",
    title: "Mobile Apps",
    excerpt:
      "Mobile-first and user-obsessed. We design and develop native and cross-platform apps that people genuinely love to open every day.",
    tagline: "iOS and Android apps, from first screens to the store listing.",
    intro:
      "We design and build native and cross-platform mobile apps that feel fast, look sharp, and earn a place on the home screen.",
    overview: [
      "Mobile is where your users already are, and the bar is high, a slow, clunky app gets deleted within a day. We design for the small screen first and build with the right tools for the job, whether that's fully native for platform-specific power or Flutter and React Native when a shared codebase saves you time and money.",
      "We handle the whole journey: product and UX design, a solid backend with real-time sync and push notifications, and submission to the App Store and Play Store. The result isn't a prototype that demos well, it's a launch-ready product that feels native, performs reliably, and earns a permanent spot on the home screen.",
    ],
    capabilities: [
      "iOS & Android apps",
      "Cross-platform (Flutter / React Native)",
      "Product & UX design",
      "Backend & real-time sync",
      "App Store & Play Store launch",
    ],
    outcomes: [
      "Smooth, native-feeling experiences",
      "One codebase across platforms where it fits",
      "A launch-ready product, not just a prototype",
    ],
    deliverables: ["Mobile App Build", "Backend API", "Push & Auth", "Store Submission"],
    faqs: [
      {
        question: "How long does it take to build a mobile app?",
        answer:
          "A full mobile app typically takes 8 to 16 weeks depending on complexity. You get a detailed milestone plan and sign off at each stage.",
      },
      {
        question: "Do you build native or cross-platform apps?",
        answer:
          "Both. We recommend the right approach for your product, native for platform-specific needs, or Flutter/React Native when a shared codebase makes sense.",
      },
      {
        question: "How much does app development cost in Malaysia and India?",
        answer:
          "A simple cross-platform app usually costs RM30,000 to RM60,000 in Malaysia, or ₹4 lakh to ₹8 lakh in India. Apps with payments, accounts and an admin panel typically run RM60,000 to RM150,000, or ₹8 lakh to ₹15 lakh.",
      },
    ],
    image: "mobile",
    seoKeywords: [
      "mobile app development Malaysia",
      "iOS Android app development",
      "Flutter app development",
      "React Native development",
      "cross-platform mobile app",
      "mobile app development agency",
      "app development company",
    ],
  },
  {
    slug: "seo-analytics",
    number: "04",
    title: "SEO & Analytics",
    excerpt:
      "Less guessing and more knowing. We improve your search rankings and turn analytics into clear decisions that drive measurable growth.",
    tagline: "Technical fixes, schema and content, with tracking so you can see what works.",
    intro:
      "We make your product easy to find and easy to measure, improving search and AI-engine visibility while turning analytics into decisions you can act on.",
    overview: [
      "Search has changed. People still use Google, but they also ask ChatGPT, Perplexity, and AI Overviews, and those engines cite the sources that are clearest and best structured. We optimise for both: solid technical SEO and Core Web Vitals for traditional rankings, plus answer-engine optimisation (AEO) and structured data so AI tools quote you as the answer.",
      "Visibility is only half the story. We set up analytics and conversion tracking so you can see what's actually working, then turn that data into clear decisions: what to double down on, what to cut, and where the next bit of growth is hiding. Less guessing, more knowing.",
    ],
    capabilities: [
      "Technical SEO & Core Web Vitals",
      "Answer-engine optimisation (AEO/GEO)",
      "Structured data & schema",
      "Content & keyword strategy",
      "Analytics & conversion tracking",
    ],
    outcomes: [
      "Higher rankings on Google and AI search",
      "Clear, measurable growth signals",
      "Decisions backed by data, not guesses",
    ],
    deliverables: ["SEO Audit", "Schema Markup", "Analytics Dashboards", "Content Plan"],
    faqs: [
      {
        question: "What is answer-engine optimisation (AEO)?",
        answer:
          "AEO optimises your content to be cited by AI search engines like ChatGPT, Perplexity, and Google AI Overviews, using structured data, clear answers, and question-shaped content.",
      },
      {
        question: "How soon will I see SEO results?",
        answer:
          "Technical fixes can lift rankings within weeks, while content-driven growth typically compounds over 3 to 6 months. We report on measurable signals throughout.",
      },
      {
        question: "How much does SEO cost in Malaysia and India?",
        answer:
          "Ongoing SEO for a small business usually costs RM1,500 to RM5,000 a month in Malaysia, or ₹15,000 to ₹50,000 in India. Competitive industries and online stores pay more. Be wary of anyone who guarantees a first-place ranking.",
      },
    ],
    image: "seo",
    seoKeywords: [
      "SEO agency Malaysia",
      "technical SEO services",
      "answer engine optimization",
      "Core Web Vitals optimization",
      "SEO audit",
      "analytics setup",
      "AEO optimization",
      "search engine optimization company",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  /** Extended case-study narrative. */
  challenge: string;
  approach: string;
  result: string;
  tags: string[];
  link?: string;
  year: string;
  image: string;
  imageClassName?: string;
  /** Viewport captures of the live site (keys in src/lib/images.ts). */
  shots?: { desktop: string; mobile?: string };
  /** "product" = built and run by DevIt; "client" = built for a client. */
  owner: "product" | "client";
  /** Where the business operates, shown in the drawing title block. */
  location: string;
  /**
   * Measured on the live site (mobile, emulated slow 4G, 4x CPU, 27 Nov 2026):
   * transfer weight of the home page and cumulative layout shift.
   */
  measured?: { kb: number; cls: string };
};

/** Order matters: our own products lead, client work follows. */
export const PROJECTS: Project[] = [
  {
    slug: "karao",
    title: "karao",
    category: "Errands marketplace",
    description:
      "Verified Taskers in Bengaluru stand in queues, check on flats and collect forms. Full price shown before you pay.",
    challenge:
      "Hours in bank, RTO and government-office queues are part of life in Bengaluru, and there was no trusted way to hand that time to someone nearby.",
    approach:
      "We built karao: verified Taskers, a reward you set with the full price shown upfront, start and finish codes for every task, and photos on record, in English and Kannada.",
    result:
      "A Tasker holds your place from opening time and messages you when you are five away. You walk in as your token is called.",
    tags: ["Next.js", "English + Kannada", "Vercel"],
    link: "https://karao.in/",
    year: "2026",
    image: "karaoDesktop",
    shots: { desktop: "karaoDesktop", mobile: "karaoMobile" },
    owner: "product",
    location: "Bengaluru, India",
    measured: { kb: 636, cls: "0.00" },
  },
  {
    slug: "duebox",
    title: "Duebox",
    category: "Operations platform",
    description:
      "The operations platform for India's tuition centres. Billing, attendance, WhatsApp updates and compliance, handled in one place.",
    challenge:
      "Tuition centres juggle fees, attendance and parent updates across spreadsheets and chat apps, and chasing payments takes up the week.",
    approach:
      "We built one platform for billing over WhatsApp, UPI and net-banking payments, attendance in a tap, and GST e-invoicing.",
    result:
      "Billing runs from invoice to receipt with nobody chasing, and parents get their updates on WhatsApp.",
    tags: ["Next.js", "PostgreSQL", "WhatsApp Business"],
    link: "https://www.duebox.in/",
    year: "2026",
    image: "dueboxDesktop",
    shots: { desktop: "dueboxDesktop", mobile: "dueboxMobile" },
    owner: "product",
    location: "India",
    measured: { kb: 379, cls: "0.00" },
  },
  {
    slug: "klinik-mediviron",
    title: "Klinik Mediviron",
    category: "Healthcare",
    description:
      "A website for a general practice clinic in Taman Semarak, Nilai, part of the Mediviron network.",
    challenge:
      "A growing clinic needed a credible, fast website that patients could trust and find, without clinical jargon getting in the way of booking a visit.",
    approach:
      "We designed a warm, accessible site with clear service information, location details, and a calm visual identity aligned with the Mediviron network.",
    result:
      "A polished web presence that helps local patients find the clinic, understand its services, and reach out with confidence.",
    tags: ["Next.js", "PostgreSQL", "TailwindCSS"],
    link: "https://klinikmediviron.my/",
    year: "2026",
    image: "medivironDesktop",
    shots: { desktop: "medivironDesktop", mobile: "medivironMobile" },
    owner: "client",
    location: "Nilai, Malaysia",
    measured: { kb: 320, cls: "0.00" },
  },
  {
    slug: "the-cradle",
    title: "The Cradle",
    category: "Montessori School Website",
    description: "A school that deserved a website as warm as its classrooms.",
    challenge:
      "A Montessori school wanted an online home that felt as nurturing and considered as the experience they give children every day.",
    approach:
      "We built a soft, welcoming website with gentle motion, clear information for parents, and imagery that captures the school's character.",
    result:
      "A warm, professional site that reflects the school's values and reassures prospective parents from the first scroll.",
    tags: ["Next.js", "PostgreSQL", "TailwindCSS"],
    link: "https://thecradle.co.in/",
    year: "2026",
    image: "cradleDesktop",
    shots: { desktop: "cradleDesktop" },
    owner: "client",
    location: "Mysuru, India",
  },
  {
    slug: "sedge",
    title: "Sedge",
    category: "ESG Compliance Tool",
    description: "Turn scattered paperwork into a number a stranger will trust.",
    challenge:
      "Malaysian SMEs face increasing ESG data requests from public-listed buyers, but lack the tools to easily compile and share this data.",
    approach:
      "We developed a platform that takes raw bills and operational data, processing them into a Simplified ESG Disclosure Guide pack that is fully verifiable.",
    result:
      "SMEs generate ESG figures their buyers can check, each one backed by the original documents.",
    tags: ["Next.js", "PostgreSQL", "TailwindCSS"],
    link: "https://sedge-web.vercel.app/",
    year: "2026",
    image: "sedgeDesktop",
    shots: { desktop: "sedgeDesktop", mobile: "sedgeMobile" },
    owner: "product",
    location: "Malaysia",
    measured: { kb: 587, cls: "0.00" },
  },
  {
    slug: "devit-learn",
    title: "DevIt Learn",
    category: "EdTech Platform",
    description:
      "Project-based developer internships with real tasks and a verifiable certificate. Tracks in FDE, SDE, Frontend, Backend, GenAI and Rust.",
    challenge:
      "We needed a platform to offer hands-on software engineering internships with practical project-based learning, moving away from theoretical-only approaches.",
    approach:
      "We built a complete internship portal where students can enroll in tracks, complete tasks, take quizzes, and earn verifiable certificates.",
    result:
      "Students finish with real project work and a certificate anyone can verify.",
    tags: ["Next.js", "PostgreSQL", "TailwindCSS"],
    link: "https://www.devitlearn.com/",
    year: "2026",
    image: "devitlearnDesktop",
    shots: { desktop: "devitlearnDesktop", mobile: "devitlearnMobile" },
    owner: "product",
    location: "Malaysia & India",
    measured: { kb: 743, cls: "0.00" },
  },
];

/**
 * Client register: every business on the books, including ones without a
 * public case study yet. Shown as set type (no logo files supplied).
 */
export const CLIENTS: { name: string; sector: string; location: string; slug?: string }[] = [
  { name: "Klinik Mediviron", sector: "GP clinic", location: "Nilai, MY", slug: "klinik-mediviron" },
  { name: "The Cradle", sector: "Montessori school", location: "Mysuru, IN", slug: "the-cradle" },
  { name: "TKO Malaysia", sector: "Shopify store", location: "Malaysia" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  projectSlug?: string;
  /**
   * DRAFTS. A quote renders on the site only when `approved` is true, which
   * means the named person has read and signed off these exact words.
   * Never flip this without their written approval.
   */
  approved: boolean;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Parents tell us the website feels like walking into our classrooms. DevIt understood what a Montessori school is about, and it shows on every page.",
    name: "Hima Bindu",
    role: "Directress",
    company: "The Cradle",
    projectSlug: "the-cradle",
    approved: false,
  },
  {
    quote:
      "Patients find us, check our hours and services, and walk in already knowing what to expect. DevIt made the whole process easy for a busy clinic.",
    name: "Dr. Chandran a/l Vengedason",
    role: "Doctor and owner",
    company: "Klinik Mediviron",
    projectSlug: "klinik-mediviron",
    approved: false,
  },
  {
    quote:
      "DevIt set up our Shopify store so we can run products and orders ourselves, and they were quick whenever we needed a change.",
    name: "Lynn",
    role: "Owner",
    company: "TKO Malaysia",
    approved: false,
  },
  {
    quote:
      "Fee reminders and receipts go out on WhatsApp without anyone chasing. It took over the part of the week we dreaded most.",
    name: "Pranav",
    role: "Duebox user",
    company: "Duebox",
    projectSlug: "duebox",
    approved: false,
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
  icon: "MessageSquare" | "PenTool" | "Code2" | "Rocket";
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    icon: "MessageSquare",
    description:
      "A call and your brief cover goals, users, budget and deadlines. You get a written scope, a timeline and a quote before any work starts.",
  },
  {
    step: "02",
    title: "Design",
    icon: "PenTool",
    description:
      "We design the key screens and flows first. You review them and sign them off before any production code is written.",
  },
  {
    step: "03",
    title: "Develop",
    icon: "Code2",
    description:
      "We build against the signed-off designs in milestones and test each one, so you see working progress at every milestone.",
  },
  {
    step: "04",
    title: "Deploy",
    icon: "Rocket",
    description:
      "We launch, hand over the code and accounts, and stay on for fixes, monitoring and changes after go-live.",
  },
];

export const FAQS: { category: string; question: string; answer: string }[] = [
  {
    category: "Timelines",
    question: "How long does it take?",
    answer:
      "A marketing website usually takes 1 to 3 weeks. A full mobile app takes 8 to 16 weeks. You get a detailed timeline upfront, and nothing moves forward without your approval.",
  },
  {
    category: "Clients",
    question: "Do you work with early-stage startups or only established businesses?",
    answer:
      "Both. We scope first products for founders and rebuild sites for established businesses. What matters is a clear problem to solve.",
  },
  {
    category: "Ownership",
    question: "Will I own the code and design after the project?",
    answer:
      "Yes, fully. Once the project is paid and delivered, everything is yours. No lock-ins, no licensing fees.",
  },
  {
    category: "Location",
    question: "Where are you based, and do you work with clients outside Malaysia?",
    answer:
      "We're based in Malaysia and work with clients worldwide. Most of our process is async-friendly, so time zones rarely get in the way.",
  },
  {
    category: "Support",
    question: "What happens after launch?",
    answer:
      "We offer support and maintenance after launch, and stay available for fixes and changes. You own the code either way.",
  },
];

export const STATS: { value: string; suffix: string; label: string }[] = [
  { value: "10", suffix: "+", label: "Projects shipped" },
  { value: "4", suffix: "", label: "Industries served" },
  { value: "3", suffix: "", label: "Countries with active clients" },
  { value: "24", suffix: "h", label: "Median first reply" },
];

/**
 * Blog tags surfaced on each service page. Posts link up to their service page;
 * this links back down, so every post sits in a two-way cluster with the page
 * it supports. Values must match TAGS in src/sanity/schemaTypes/blog.ts.
 */
/**
 * Search titles and meta descriptions for the service pages. Kept separate
 * from the visible headings: the H1 stays short ("Web Development") while the
 * title tag carries the query buyers type ("web development company Malaysia").
 * The site template appends " | DevIt", so titles stay under ~52 characters.
 */
export const SERVICE_META: Record<string, { title: string; description: string }> = {
  branding: {
    title: "Branding Agency in Malaysia & India",
    description:
      "Brand identity, logo design and guidelines for businesses in Malaysia and India. Strategy, visual systems and templates, delivered in 2 to 4 weeks.",
  },
  "web-development": {
    title: "Web Development Company in Malaysia & India",
    description:
      "Custom websites and web apps on Next.js for businesses in Malaysia and India. Fast, SEO-ready and fully yours. Marketing sites in 1 to 3 weeks.",
  },
  "mobile-apps": {
    title: "Mobile App Development in Malaysia & India",
    description:
      "iOS and Android apps in Flutter or React Native for businesses in Malaysia and India, from design and backend to store launch in 8 to 16 weeks.",
  },
  "seo-analytics": {
    title: "SEO & AEO Services in Malaysia & India",
    description:
      "Technical SEO, content and answer engine optimisation for businesses in Malaysia and India, so you rank on Google and get cited by AI search.",
  },
};

/**
 * Meta descriptions for case studies. The on-page taglines are written for
 * mood ("A school that deserved a website as warm as its classrooms") and are
 * too short and vague to work as search snippets.
 */
export const PROJECT_META_DESCRIPTION: Record<string, string> = {
  "klinik-mediviron":
    "How DevIt built a fast, trustworthy website for Klinik Mediviron, a general practice clinic in Taman Semarak, Nilai, part of the Mediviron network.",
  "the-cradle":
    "Case study: a warm, welcoming website for The Cradle, a Montessori school in Mysuru, India, built on Next.js with clear information for parents.",
  "devit-learn":
    "Case study: DevIt Learn, a project-based internship platform where students complete real tasks, take quizzes and earn verifiable certificates.",
  duebox:
    "Case study: Duebox, an operations platform for India's tuition centres: billing over WhatsApp, UPI payments, attendance and GST e-invoicing.",
  karao:
    "Case study: karao, a Bengaluru errands marketplace where verified Taskers stand in queues, check on flats and collect forms, in English and Kannada.",
  sedge:
    "Case study: Sedge turns Malaysian SMEs' bills and operating data into a verifiable Simplified ESG Disclosure Guide pack for their buyers.",
};

export const SERVICE_BLOG_TAGS: Record<string, string[]> = {
  branding: ["Branding", "Design"],
  "web-development": ["Web Development", "Performance"],
  "mobile-apps": ["Mobile Apps"],
  "seo-analytics": ["SEO", "AEO", "Performance"],
};

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
