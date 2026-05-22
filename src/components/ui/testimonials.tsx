"use client"

import { m as motion, useInView } from "framer-motion"
import { Code2 } from "lucide-react"
import { useRef } from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="testimonials"
      className="relative py-16 md:py-32"
      data-testid="section-testimonials"
    >
      <div className="absolute top-0 left-0 right-0 h-px glow-line" />
      <div className="mx-auto max-w-6xl space-y-8 px-6 md:space-y-16">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="relative z-10 mx-auto max-w-3xl space-y-5 text-center md:space-y-8"
          >
            <span className="text-sm font-mono text-[#ffff00] tracking-wider uppercase">
              Testimonials
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight">
              What our <span className="text-gradient">clients</span> say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Don&apos;t just take our word for it. Here&apos;s what the people
              we&apos;ve worked with have to say.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-rows-2 mt-10 md:mt-14"
          >
            <Card className="grid grid-rows-[auto_1fr] gap-8 sm:col-span-2 sm:p-6 lg:row-span-2 transition-transform duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Code2 className="h-6 w-6 text-primary" aria-hidden="true" />
                  <span className="text-sm font-medium">DevIt Clients</span>
                </div>
              </CardHeader>
              <CardContent>
                <blockquote className="grid h-full grid-rows-[1fr_auto] gap-6">
                  <p className="text-xl font-medium">
                    DevIt transformed the way we ship web apps. Their component
                    system and engineering rigor accelerated our roadmap without
                    sacrificing quality.
                  </p>

                  <div className="grid grid-cols-[auto_1fr] items-center gap-3">
                    <Avatar className="size-12">
                      <AvatarImage
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&h=256&q=80"
                        alt="Sarah Chen"
                        height="256"
                        width="256"
                        loading="lazy"
                      />
                      <AvatarFallback>SC</AvatarFallback>
                    </Avatar>

                    <div>
                      <cite className="text-sm font-medium">Sarah Chen</cite>
                      <span className="text-muted-foreground block text-sm">
                        Product Lead
                      </span>
                    </div>
                  </div>
                </blockquote>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 transition-transform duration-300 hover:-translate-y-1">
              <CardContent className="h-full pt-6">
                <blockquote className="grid h-full grid-rows-[1fr_auto] gap-6">
                  <p className="text-xl font-medium">
                    Clear communication, fast iterations, and a polished result.
                    It felt like having a senior team embedded with us.
                  </p>

                  <div className="grid grid-cols-[auto_1fr] items-center gap-3">
                    <Avatar className="size-12">
                      <AvatarImage
                        src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=256&h=256&q=80"
                        alt="Jonathan Yombo"
                        height="256"
                        width="256"
                        loading="lazy"
                      />
                      <AvatarFallback>JY</AvatarFallback>
                    </Avatar>
                    <div>
                      <cite className="text-sm font-medium">Jonathan Yombo</cite>
                      <span className="text-muted-foreground block text-sm">
                        Founder
                      </span>
                    </div>
                  </div>
                </blockquote>
              </CardContent>
            </Card>

            <Card className="transition-transform duration-300 hover:-translate-y-1">
              <CardContent className="h-full pt-6">
                <blockquote className="grid h-full grid-rows-[1fr_auto] gap-6">
                  <p>
                    One of the cleanest handoffs we've had: solid docs, well
                    structured code, and a UI that feels premium.
                  </p>

                  <div className="grid items-center gap-3 [grid-template-columns:auto_1fr]">
                    <Avatar className="size-12">
                      <AvatarImage
                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=256&h=256&q=80"
                        alt="Yucel Faruksahan"
                        height="256"
                        width="256"
                        loading="lazy"
                      />
                      <AvatarFallback>YF</AvatarFallback>
                    </Avatar>
                    <div>
                      <cite className="text-sm font-medium">
                        Yucel Faruksahan
                      </cite>
                      <span className="text-muted-foreground block text-sm">
                        Creator
                      </span>
                    </div>
                  </div>
                </blockquote>
              </CardContent>
            </Card>

            <Card className="bg-muted/40 transition-transform duration-300 hover:-translate-y-1">
              <CardContent className="h-full pt-6">
                <blockquote className="grid h-full grid-rows-[1fr_auto] gap-6">
                  <p>
                    They move fast, think ahead, and sweat the details. The new
                    UI shipped with fewer bugs than our previous refactor.
                  </p>

                  <div className="grid grid-cols-[auto_1fr] gap-3">
                    <Avatar className="size-12">
                      <AvatarImage
                        src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=256&h=256&q=80"
                        alt="Rodrigo Aguilar"
                        height="256"
                        width="256"
                        loading="lazy"
                      />
                      <AvatarFallback>RA</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">Rodrigo Aguilar</p>
                      <span className="text-muted-foreground block text-sm">
                        Engineering Lead
                      </span>
                    </div>
                  </div>
                </blockquote>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
