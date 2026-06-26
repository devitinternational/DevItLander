"use client";
import { m as motion, useInView, AnimatePresence } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import codeChoreo from "@/assets/images/CodeChoreo.jpeg";
import gatePass from "@/assets/images/gatepass.jpeg";
import cradle from "@/assets/images/cradle.png";
import mediviron from "@/assets/images/project-healthsync.png";

type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  images: StaticImageData[];
  imageClassName?: string;
};

const projects: Project[] = [
  {
    title: "Klinik Mediviron",
    category: "Healthcare",
    description: "Your health, our priority. General practice clinic in Taman Semarak, Nilai. Part of the Mediviron network.",
    tags: ["React", "Node.js", "TailwindCSS"],
    images: [mediviron, mediviron, mediviron],
    imageClassName: "object-contain object-center bg-[#072635]",
  },
  {
    title: "The Cradle",
    category: "Montessori School Website",
    description: "A school that deserved a website as warm as its classrooms.",
    tags: ["React", "Node.js", "TailwindCSS"],
    images: [cradle, cradle, cradle],
  },
  {
    title: "CodeChoreo",
    category: "Real-time Collaborative Platform",
    description: "Built for teams who code together from different time zones.",
    tags: ["React", "Node.js", "Socket.IO", "Render", "Docker"],
    images: [codeChoreo, codeChoreo, codeChoreo],
  },
  {
    title: "GatePass",
    category: "Visitor Management Mobile App",
    description: "Tighter security and less paperwork for visitor management on mobile.",
    tags: ["Flutter", "Firebase", "Dart"],
    images: [gatePass, gatePass, gatePass],
  },
];

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="work" className="relative pt-20 pb-32" data-testid="section-work">
      <div className="absolute top-0 left-0 right-0 h-px glow-line" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-mono text-[#fcbd1c] tracking-wider uppercase">Portfolio</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4 tracking-tight" data-testid="text-work-title">
            Things We've <span className="text-[#fcbd1c]">Shipped</span>
          </h2>
          <p className="mt-6 text-[16px] lg:text-[18px] text-[#ECECEC] max-w-4xl mx-auto">
            A few projects we're proud of. From healthcare platforms to real-time collaboration
            tools, here is a small selection of the work we have designed, built, and shipped for
            clients around the world.
          </p>
        </motion.div>

        {/* Accordion list */}
        <div className="flex flex-col">
          {projects.map((project, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border-b border-border/30 last:border-b-0"
                data-testid={`card-project-${i}`}
              >
                {/* Row header — clickable */}
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between gap-6 py-7 px-2 text-left group outline-none focus-visible:ring-2 focus-visible:ring-[#fcbd1c]/50 rounded-sm"
                  data-testid={`button-project-${i}`}
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-6 flex-1 min-w-0">
                    <span className="font-mono text-sm tracking-wider text-muted-foreground shrink-0">
                      {`{${String(i + 1).padStart(2, "0")}}`}
                    </span>
                    <div className="flex items-baseline gap-4 flex-1 min-w-0">
                      <h3 className={`font-display font-bold text-3xl xl:text-4xl tracking-tight transition-colors duration-300 ${isOpen ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                        {project.title}
                      </h3>
                      <span className={`text-xs font-mono text-[#fcbd1c] tracking-wider uppercase hidden sm:block transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-60"}`}>
                        {project.category}
                      </span>
                    </div>
                  </div>


                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: [0.44, 0, 0.56, 1] }}
                    className="shrink-0 text-muted-foreground group-hover:text-[#fcbd1c] transition-colors"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                {/* Expanded panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`panel-${i}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: [0.44, 0, 0.56, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 px-2">
                        {/* Invisible spacer row aligns content with the title */}
                        <div className="flex gap-6 mb-5">
                          <span className="font-mono text-sm tracking-wider opacity-0 select-none shrink-0" aria-hidden>
                            {`{${String(i + 1).padStart(2, "0")}}`}
                          </span>
                          <div className="flex-1">
                            <p className="text-[#ECECEC] text-base leading-relaxed max-w-2xl">
                              {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-4">
                              {project.tags.map((tag) => (
                                <Badge
                                  key={tag}
                                  variant="outline"
                                  className="bg-[#fcbd1c]/10 border-[#fcbd1c]/30 text-[#fcbd1c] text-xs no-default-hover-elevate no-default-active-elevate"
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Three rectangular image cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {project.images.map((img, j) => (
                            <motion.div
                              key={j}
                              initial={{ opacity: 0, y: 16 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.35, delay: j * 0.08 }}
                              className="relative overflow-hidden rounded-xl aspect-[16/9] bg-zinc-900"
                            >
                              <Image
                                src={img}
                                alt={`${project.title} screenshot ${j + 1}`}
                                placeholder="blur"
                                fill
                                className={cn(
                                  "object-cover object-top",
                                  project.imageClassName
                                )}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
