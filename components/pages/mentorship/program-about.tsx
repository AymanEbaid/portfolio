"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Compass, Layers3, Target, Workflow } from "lucide-react";
import { mentorshipPillars } from "@/lib/data/mentorship";

const iconMap = [Layers3, Workflow, Compass, Target];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
    },
  },
};

export function ProgramAbout() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 max-w-3xl"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            About The Program
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            More than tutorials. More than theory.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            This mentorship is designed for learners who want structure, accountability,
            practical implementation, and direct technical feedback. The goal is not just
            to finish lessons, but to build real understanding and move with clarity.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
        >
          {mentorshipPillars.map((pillar, index) => {
            const Icon = iconMap[index];

            return (
              <motion.div
                key={pillar.title}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/35 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card/55"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  <span>Built for real progress</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
