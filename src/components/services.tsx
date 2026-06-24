"use client";
import { m as motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import serviceBranding from "@/assets/images/branding.jpeg";
import serviceDevelopment from "@/assets/images/web.jpeg";
import serviceApps from "@/assets/images/mobile.jpeg";
import serviceAnalytics from "@/assets/images/seo.jpeg";

const services = [
  {
    number: "01",
    title: "Branding & Marketing",
    description: "Brands that stick and identities that speak. We craft visual systems, messaging, and marketing that make your company impossible to ignore.",
    image: serviceBranding,
  },
  {
    number: "02",
    title: "Web Development",
    description: "Clean code and a seamless experience. We build fast, responsive websites and web apps that are engineered to scale as your business grows.",
    image: serviceDevelopment,
  },
  {
    number: "03",
    title: "Mobile Apps",
    description: "Mobile-first and user-obsessed. We design and develop native and cross-platform apps that people genuinely love to open every day.",
    image: serviceApps,
  },
  {
    number: "04",
    title: "SEO & Analytics",
    description: "Less guessing and more knowing. We improve your search rankings and turn analytics into clear decisions that drive measurable growth.",
    image: serviceAnalytics,
  },
];

const transition = { duration: 0.4, ease: [0.44, 0, 0.56, 1] };

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="services" className="relative pt-20 pb-32 overflow-hidden" data-testid="section-services">
      <div className="absolute top-0 left-0 right-0 h-px glow-line" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-mono text-[#fcbd1c] tracking-wider uppercase" data-testid="text-services-label">What we do</span>
          <h2 className="font-display font-bold text-3xl md:text-5xl lg:text-6xl mt-4 tracking-tighter" data-testid="text-services-title">
            From Ideas To <br className="sm:hidden" /> <span className="text-[#fcbd1c]">Impact</span>
          </h2>
          <p className="mt-6 text-[16px] lg:text-[18px] text-[#ECECEC] max-w-2xl mx-auto">
            Four services, one studio, zero compromises. From the first sketch to the final
            deploy, our team designs, builds, and ships digital products that are fast,
            reliable, and genuinely enjoyable to use.
          </p>
        </motion.div>

        <div className="hidden lg:flex gap-8 items-center">
          <div className="flex-[0_0_320px] sticky top-72 z-50">
            <div className="relative w-full aspect-[3/4] rounded-md overflow-hidden">
              <AnimatePresence mode="wait">
                {activeIndex !== null && (
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={transition}
                    className="absolute inset-0"
                  >
                    <Image src={services[activeIndex].image} alt={services[activeIndex].title} placeholder="blur" sizes="(min-width: 1024px) 45vw, 90vw" className="w-full h-full object-cover"
                      data-testid={`img-service-${activeIndex}`}
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-1/2"
                      style={{
                        background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 100%)",
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-white text-base font-medium leading-relaxed" data-testid={`text-service-desc-${activeIndex}`}>
                        {services[activeIndex].description}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {activeIndex === null && (
                <div className="absolute inset-0 rounded-md border border-border/20 flex items-center justify-center">
                  <span className="text-muted-foreground/40 font-mono text-sm tracking-wider" data-testid="text-service-placeholder">
                    Hover a service
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex-[1_1_60%]" onMouseLeave={() => setActiveIndex(null)}>
            {services.map((service, i) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onMouseEnter={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
                tabIndex={0}
                role="button"
                className="cursor-pointer border-b border-border/30 outline-none focus-visible:ring-2 focus-visible:ring-[#fcbd1c]/50 focus-visible:rounded-md"
                data-testid={`card-service-${i}`}
              >
                <div className="flex items-baseline gap-6 py-8 px-4">
                  <span
                    className={`font-mono text-sm tracking-wider transition-colors duration-300 ${activeIndex === i ? "text-[#fcbd1c]" : "text-muted-foreground"}`}
                    data-testid={`text-service-number-${i}`}
                  >
                    {`{${service.number}}`}
                  </span>
                  <h3
                    className={`font-display font-bold text-3xl xl:text-4xl tracking-tight transition-colors duration-300 ${activeIndex === i ? "text-foreground" : "text-muted-foreground"}`}
                    data-testid={`text-service-title-${i}`}
                  >
                    {service.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:hidden flex flex-col gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative overflow-hidden rounded-md"
              data-testid={`card-service-mobile-${i}`}
            >
              <Image src={service.image} alt={service.title} placeholder="blur" sizes="(max-width: 1023px) 92vw, 45vw" className="w-full h-64 object-cover" />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(180deg, rgba(0,0,0,0) 20%, rgba(0,0,0,0.85) 100%)",
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="font-mono text-xs text-[#fcbd1c] tracking-wider" data-testid={`text-service-mobile-number-${i}`}>{`{${service.number}}`}</span>
                {/* Visual title only. Desktop layout already renders the semantic <h3>,
                    so this responsive duplicate stays a non-heading to keep one clean outline. */}
                <div className="font-display font-bold text-3xl text-white mt-1" data-testid={`text-service-mobile-title-${i}`}>{service.title}</div>
                <p className="text-white/70 text-sm mt-2">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

