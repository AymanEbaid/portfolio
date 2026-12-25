"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { BriefcaseBusiness, GraduationCap, Layers3 } from "lucide-react";
import {
  ABOUT_BIO,
  ABOUT_STATS,
  ABOUT_TECH_STACK,
} from "@/lib/constants";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
    },
  },
};

const roleHighlights = [
  {
    icon: Layers3,
    title: "Product-Focused Builder",
    description: "Turning complex ideas into scalable, polished digital products.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Laravel & React Specialist",
    description: "Shipping robust applications with a strong focus on clarity and performance.",
  },
  {
    icon: GraduationCap,
    title: "Programming Instructor",
    description: "Helping developers grow through practical mentorship and real-world guidance.",
  },
];

export function AboutMe() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
        >
          <motion.div variants={itemVariants} className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[2rem] bg-primary/10 blur-3xl" />
            <div className="glass relative overflow-hidden rounded-[2rem] border border-white/10 p-4 sm:p-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-secondary/60">
                <Image
                  src="/me.jpeg"
                  alt="Ayman Mohamed"
                  fill
                  sizes="(min-width: 1024px) 32rem, 90vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm font-medium text-foreground">
                  Based in Egypt, building for startups, businesses, and future developers.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                About Me
              </span>
              
              <h2 className="max-w-3xl text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                I build production-ready Laravel & React applications and help developers grow through practical mentorship.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {ABOUT_BIO}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {ABOUT_STATS.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  className="rounded-2xl border border-border/50 bg-card/40 p-5 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-card/60"
                >
                  <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {roleHighlights.map((item) => (
                <motion.div
                  key={item.title}
                  variants={itemVariants}
                  className="group rounded-2xl border border-border/50 bg-card/30 p-5 transition-all duration-300 hover:border-primary/30 hover:bg-card/50"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                    <item.icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants}>
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground/80">
                Core Stack
              </p>
              <div className="flex flex-wrap gap-3">
                {ABOUT_TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border/50 bg-secondary/40 px-4 py-2 text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary/30 hover:text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
