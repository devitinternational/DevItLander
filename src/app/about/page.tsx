"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Eye, Target, Sparkles, Code2, ShieldCheck, HeartHandshake, Compass } from "lucide-react";
import Navbar from "@/components/navbar";
import { StarsBackground } from "@/components/ui/stars-background";
import DotGridBg from "@/components/dot-grid-bg";
import Footer from "@/components/footer";
import BookingModal from "@/components/ui/booking-modal";
import ScrollToTop from "@/components/scroll-to-top";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const values = [
    {
      icon: Code2,
      title: "Uncompromising Quality",
      description: "We don't cut corners. Every line of code is written to be clean, scalable, and highly performant.",
    },
    {
      icon: Eye,
      title: "Design-First Thinking",
      description: "We believe software should not only work beautifully but also look stunning and feel completely intuitive.",
    },
    {
      icon: HeartHandshake,
      title: "True Partnerships",
      description: "We treat your project as our own. We work collaboratively to achieve real business outcomes, not just check boxes.",
    },
    {
      icon: Compass,
      title: "Relentless Innovation",
      description: "Technology evolves rapidly, and so do we. We bring the latest frameworks and practices to keep you ahead of the curve.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar onBookDemoClick={() => setBookingModalOpen(true)} />

      {/* Hero Section */}
      <StarsBackground>
        <section className="relative min-h-[60vh] flex items-center justify-center pt-32 pb-20 px-6 lg:px-8">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-[#fcbd1c] rounded-full opacity-[0.03] blur-[120px]" />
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
              Who We Are
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold uppercase tracking-tight text-[clamp(2.5rem,8vw,5rem)] leading-none text-[#fcbd1c] mb-8"
            >
              CRAFTING SOFTWARE <br />
              WITHOUT LIMITS
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[#ECECEC] max-w-2xl mx-auto leading-relaxed"
            >
              We are a team of expert engineers, designers, and creators who build digital products that move the needle.
            </motion.p>
          </div>
        </section>
      </StarsBackground>

      {/* Vision & Mission Section */}
      <section className="relative py-20 px-6 lg:px-8 bg-zinc-950/40 border-y border-border/30">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl border border-border/30 bg-card/25 backdrop-blur-sm flex flex-col justify-between"
          >
            <div>
              <div className="p-3 bg-[#fcbd1c]/10 text-[#fcbd1c] rounded-xl w-fit mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-display font-bold text-white mb-4">OUR MISSION</h2>
              <p className="text-[#ECECEC] leading-relaxed">
                To build high-performance, beautifully-designed digital solutions that empower ambitious teams to scale rapidly, capture audiences, and operate without software limitations.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl border border-border/30 bg-card/25 backdrop-blur-sm flex flex-col justify-between"
          >
            <div>
              <div className="p-3 bg-[#fcbd1c]/10 text-[#fcbd1c] rounded-xl w-fit mb-6">
                <Users className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-display font-bold text-white mb-4">OUR VISION</h2>
              <p className="text-[#ECECEC] leading-relaxed">
                To be the world's most trusted partner for businesses seeking premium engineering and creative excellence. We turn complex requirements into clean, impactful user experiences.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="relative py-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">OUR CORE VALUES</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              These principles guide our work, our interactions, and how we shape client success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative p-6 rounded-2xl border border-border/30 bg-card/10 hover:bg-card/20 transition-all duration-300 flex flex-col gap-4"
              >
                <div className="p-3 bg-zinc-900 group-hover:bg-[#fcbd1c] text-[#fcbd1c] group-hover:text-black rounded-xl w-fit transition-colors duration-300">
                  <v.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white mt-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6 lg:px-8 bg-zinc-950/60 border-t border-border/30">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">READY TO BUILD SOMETHING EXTRAORDINARY?</h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
            Let's work together to turn your ideas into a polished, high-performance product.
          </p>
          <Button
            size="lg"
            onClick={() => setBookingModalOpen(true)}
            className="bg-[#fcbd1c] border-0 text-black font-semibold px-8 py-4 text-lg hover:scale-105 transition-transform"
          >
            Start a project
          </Button>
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
