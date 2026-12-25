"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Search,
  PenTool,
  Code,
  TestTube,
  Rocket,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery",
    description:
      "We start with understanding your business, goals, and challenges. Through detailed conversations, I identify the core problems to solve and opportunities to capture.",
    deliverables: ["Requirements Document", "Technical Scope", "Project Timeline"],
  },
  {
    number: "02",
    icon: PenTool,
    title: "Planning",
    description:
      "Architecture decisions, tech stack selection, and detailed planning. I create wireframes and technical specifications to ensure we're aligned before writing any code.",
    deliverables: ["System Architecture", "Database Schema", "API Design"],
  },
  {
    number: "03",
    icon: Code,
    title: "Development",
    description:
      "Iterative development with regular check-ins. You'll see progress weekly, provide feedback, and stay involved throughout the build process.",
    deliverables: ["Working Features", "Code Reviews", "Progress Updates"],
  },
  {
    number: "04",
    icon: TestTube,
    title: "Testing",
    description:
      "Rigorous quality assurance across devices and browsers. Performance optimization, security audits, and user acceptance testing ensure a polished final product.",
    deliverables: ["QA Reports", "Performance Metrics", "Security Audit"],
  },
  {
    number: "05",
    icon: Rocket,
    title: "Deployment",
    description:
      "Smooth launch with zero-downtime deployment strategies. Post-launch support, documentation, and training to ensure your team can maintain and grow the product.",
    deliverables: ["Production Deployment", "Documentation", "Training Session"],
  },
];

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

function ProcessStep({
  step,
  index,
  isLast,
}: {
  step: (typeof steps)[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const dotScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 1]);
  const dotOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 1]);

  return (
    <motion.div
      ref={ref}
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="relative grid gap-6 md:grid-cols-[80px_1fr] md:gap-8"
    >
      {/* Timeline Column */}
      <div className="relative hidden md:flex md:flex-col md:items-center">
        {/* Dot */}
        <motion.div
          style={{ scale: dotScale, opacity: dotOpacity }}
          className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary bg-background"
        >
          <step.icon aria-hidden="true" className="h-6 w-6 text-primary" />
        </motion.div>

        {/* Line */}
        {!isLast && (
          <div className="absolute left-1/2 top-14 h-[calc(100%+2rem)] w-px -translate-x-1/2 bg-border/50">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-primary to-primary/50"
            />
          </div>
        )}
      </div>

      {/* Content Column */}
      <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-card/50 md:p-8">
        {/* Mobile Icon */}
        <div className="mb-4 flex items-center gap-4 md:hidden">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background">
            <step.icon aria-hidden="true" className="h-5 w-5 text-primary" />
          </div>
          <span className="text-sm font-medium text-primary">{step.number}</span>
        </div>

        {/* Number Badge - Desktop */}
        <span className="mb-2 hidden text-sm font-medium text-primary md:inline-block">
          Step {step.number}
        </span>

        {/* Title */}
        <h3 className="mb-3 text-xl font-semibold text-foreground md:text-2xl">
          {step.title}
        </h3>

        {/* Description */}
        <p className="mb-6 leading-relaxed text-muted-foreground">
          {step.description}
        </p>

        {/* Deliverables */}
        <div className="space-y-2">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Deliverables
          </span>
          <div className="flex flex-wrap gap-2">
            {step.deliverables.map((deliverable) => (
              <span
                key={deliverable}
                className="rounded-full border border-border/50 bg-muted/30 px-3 py-1 text-xs font-medium text-foreground/80"
              >
                {deliverable}
              </span>
            ))}
          </div>
        </div>

        {/* Corner Gradient */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/5 blur-3xl transition-all duration-500 group-hover:bg-primary/10" />
      </div>
    </motion.div>
  );
}

export function Process() {
  return (
    <section id="process" className="relative scroll-mt-24 py-24 md:py-32">
      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/3 blur-[128px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            Process
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            How We Work Together
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A transparent, collaborative approach designed to deliver exceptional
            results. Every step is focused on turning your vision into reality.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <ProcessStep
              key={step.number}
              step={step}
              index={index}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Start Your Project
            <Rocket aria-hidden="true" className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
