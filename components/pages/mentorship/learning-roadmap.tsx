"use client";

import { motion, type Variants } from "framer-motion";
import { Code2, Database, Flag, Layers3, Rocket } from "lucide-react";
import { mentorshipRoadmap } from "@/lib/data/mentorship";

const iconMap = [Layers3, Code2, Database, Rocket, Flag];

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
    },
  },
};

export function LearningRoadmap() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-1/4 top-1/4 h-80 w-80 rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Learning Roadmap
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            A path designed to help you progress with clarity
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            The roadmap is built to reduce confusion, close knowledge gaps, and move you
            from isolated topics into connected full stack understanding.
          </p>
        </motion.div>

        <div className="space-y-8">
          {mentorshipRoadmap.map((step, index) => {
            const Icon = iconMap[index];

            return (
              <motion.div
                key={step.step}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="relative grid gap-6 md:grid-cols-[88px_1fr] md:gap-8"
              >
                <div className="relative hidden md:flex md:flex-col md:items-center">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary bg-background">
                    <Icon aria-hidden="true" className="h-6 w-6 text-primary" />
                  </div>
                  {index < mentorshipRoadmap.length - 1 && (
                    <div className="absolute left-1/2 top-14 h-[calc(100%+2rem)] w-px -translate-x-1/2 bg-border/50">
                      <div className="h-full w-full bg-gradient-to-b from-primary to-primary/40" />
                    </div>
                  )}
                </div>

                <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/30 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card/50 md:p-8">
                  <div className="mb-4 flex items-center gap-4 md:hidden">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background">
                      <Icon aria-hidden="true" className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-primary">
                      Step {step.step}
                    </span>
                  </div>

                  <span className="mb-2 hidden text-sm font-medium text-primary md:inline-block">
                    Step {step.step}
                  </span>
                  <h3 className="text-xl font-semibold text-foreground md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {step.outcomes.map((outcome) => (
                      <span
                        key={outcome}
                        className="rounded-full border border-border/50 bg-muted/30 px-3 py-1 text-xs font-medium text-foreground/85"
                      >
                        {outcome}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
