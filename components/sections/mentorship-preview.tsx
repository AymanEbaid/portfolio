"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, BookOpenCheck, BriefcaseBusiness, Code2, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  MENTORSHIP_PREVIEW_AUDIENCE,
  MENTORSHIP_PREVIEW_FEATURES,
} from "@/lib/constants";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
    },
  },
};

const mentorshipSignals = [
  {
    icon: Code2,
    label: "Practical Learning",
  },
  {
    icon: BookOpenCheck,
    label: "Structured Progress",
  },
  {
    icon: BriefcaseBusiness,
    label: "Job-Ready Focus",
  },
];

export function MentorshipPreview() {
  return (
    <section id="mentorship-preview" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Private Mentorship
          </span>
          <h2 className="mx-auto max-w-4xl text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Learn Full Stack Development with
            {" "}
            <span className="text-gradient">Real-World Guidance</span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Practical mentorship for aspiring developers who want to go from fundamentals
            to job-ready skills through structured learning, hands-on projects, and direct feedback.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <motion.div
            variants={itemVariants}
            className="group relative overflow-hidden rounded-3xl border border-border/50 bg-card/40 p-8 backdrop-blur-sm transition-all duration-500 hover:border-primary/30 hover:bg-card/60 lg:p-10"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
            </div>

            <div className="relative z-10">
              <div className="mb-6 flex flex-wrap gap-3">
                {mentorshipSignals.map((item) => (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-foreground"
                  >
                    <item.icon aria-hidden="true" className="h-4 w-4 text-primary" />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

              <h3 className="max-w-2xl text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                A focused mentorship path built for developers who want faster,
                clearer progress.
              </h3>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Whether you are starting from fundamentals or trying to break through to the
                next level, the program is designed around practical work, direct reviews, and
                a roadmap you can actually follow.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {MENTORSHIP_PREVIEW_AUDIENCE.map((audience) => (
                  <span
                    key={audience}
                    className="rounded-full border border-border/50 bg-secondary/40 px-4 py-2 text-sm font-medium text-foreground"
                  >
                    {audience}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="min-h-11 bg-primary text-primary-foreground glow hover:bg-primary/90"
                >
                  <Link href="/fullstack-mentorship">
                    View Mentorship Program
                    <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="min-h-11 border-border bg-transparent hover:bg-secondary/50"
                >
                  <Link href="/#contact">
                    Contact Me About Mentorship
                    <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-sm text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Explore the full mentorship path and reach out when you&apos;re ready to start.
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
          >
            {MENTORSHIP_PREVIEW_FEATURES.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/35 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card/55"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {index === 0 && <Code2 aria-hidden="true" className="h-5 w-5" />}
                    {index === 1 && <BookOpenCheck aria-hidden="true" className="h-5 w-5" />}
                    {index === 2 && <BriefcaseBusiness aria-hidden="true" className="h-5 w-5" />}
                    {index === 3 && <GraduationCap aria-hidden="true" className="h-5 w-5" />}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
