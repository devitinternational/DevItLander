"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, BookOpen, Clock, ArrowRight, ArrowLeftRight } from "lucide-react";
import Navbar from "@/components/navbar";
import { StarsBackground } from "@/components/ui/stars-background";
import DotGridBg from "@/components/dot-grid-bg";
import Footer from "@/components/footer";
import BookingModal from "@/components/ui/booking-modal";
import ScrollToTop from "@/components/scroll-to-top";
import { Button } from "@/components/ui/button";

interface Article {
  title: string;
  category: string;
  readTime: string;
  description: string;
  date: string;
}

export default function LearnPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Engineering", "Design", "Product", "SEO & Marketing"];

  const articles: Article[] = [
    {
      title: "Building Scalable Next.js Architectures in 2026",
      category: "Engineering",
      readTime: "8 min read",
      description: "A deep dive into folder structuring, client/server component boundaries, and optimizing metadata schemas for maximum performance.",
      date: "June 24, 2026",
    },
    {
      title: "The Power of Micro-Animations in Modern Web Design",
      category: "Design",
      readTime: "5 min read",
      description: "Why subtle hover states, spring physics, and staggered entrances can double user engagement and brand perception.",
      date: "June 18, 2026",
    },
    {
      title: "Why We Choose Framer Motion Over Raw CSS Transitions",
      category: "Engineering",
      readTime: "6 min read",
      description: "An in-depth look at physics-based animations, layout animations, and handling complex entrance/exit states in React.",
      date: "June 12, 2026",
    },
    {
      title: "How to Build an SEO Strategy That Actually Drives Revenue",
      category: "SEO & Marketing",
      readTime: "10 min read",
      description: "Forget simple keyword stuffing. Learn how semantic search, structured schema markups, and core web vitals determine rankings.",
      date: "May 28, 2026",
    },
    {
      title: "Scoping Minimum Lovable Products: The DevIt Process",
      category: "Product",
      readTime: "7 min read",
      description: "How to prioritize core features, validate assumptions, and deliver a premium first release without over-engineering.",
      date: "May 15, 2026",
    },
    {
      title: "Mastering Tailwind v4 and Container Queries",
      category: "Design",
      readTime: "5 min read",
      description: "Explore the new features of Tailwind CSS, focusing on native container query support and CSS variables configuration.",
      date: "April 29, 2026",
    },
  ];

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar onBookDemoClick={() => setBookingModalOpen(true)} />

      {/* Hero Section */}
      <StarsBackground>
        <section className="relative min-h-[50vh] flex items-center justify-center pt-32 pb-16 px-6 lg:px-8">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#fcbd1c] rounded-full opacity-[0.03] blur-[120px]" />
            <DotGridBg className="absolute inset-0 h-full w-full" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#fcbd1c]/30 bg-[#fcbd1c]/5 text-[#fcbd1c] text-sm font-semibold mb-6"
            >
              <Sparkles className="w-4 h-4" />
              DevIt Learn
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold uppercase tracking-tight text-[clamp(2.5rem,8vw,5rem)] leading-none text-[#fcbd1c] mb-6"
            >
              INSIGHTS, GUIDES & <br />
              ENGINEERING BLOGS
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[#ECECEC] max-w-2xl mx-auto leading-relaxed"
            >
              Discover how we think, build, and scale world-class software.
            </motion.p>
          </div>
        </section>
      </StarsBackground>

      {/* Search & Filters */}
      <section className="relative max-w-6xl mx-auto px-6 lg:px-8 pb-12">
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between border-b border-border/30 pb-8 mb-12">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-[#fcbd1c] text-black"
                    : "bg-zinc-900 text-muted-foreground border border-border/30 hover:bg-zinc-800 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-3 flex items-center text-muted-foreground">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-border/50 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-muted-foreground focus:outline-none focus:border-[#fcbd1c] transition-colors"
            />
          </div>
        </div>

        {/* Articles Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[200px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredArticles.map((article, index) => (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={article.title}
                className="group relative flex flex-col justify-between p-6 rounded-2xl border border-border/30 bg-card/10 hover:bg-card/20 transition-colors duration-300"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-zinc-900 border border-border/50 text-[#fcbd1c]">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white group-hover:text-[#fcbd1c] transition-colors duration-300 mb-3">
                    {article.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {article.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border/30">
                  <span className="text-xs text-muted-foreground">{article.date}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#fcbd1c] group-hover:translate-x-1 transition-transform cursor-pointer">
                    Read Article
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-20">
            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No articles found matching your search.</p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6 lg:px-8 bg-zinc-950/60 border-t border-border/30">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">WANT GEEK-LEVEL INSIGHTS DIRECT TO YOUR INBOX?</h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
            Get practical advice on tech stack design, UI architecture, and high-conversion engineering frameworks.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-zinc-900 border border-border/50 rounded-xl py-3 px-4 text-sm text-white placeholder-muted-foreground focus:outline-none focus:border-[#fcbd1c] transition-colors"
            />
            <Button
              className="w-full sm:w-auto bg-[#fcbd1c] text-black font-semibold px-6 py-3 whitespace-nowrap"
            >
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />
    </div>
  );
}
