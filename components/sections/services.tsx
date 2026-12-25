"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  Server,
  Gauge,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Layers,
    title: "Custom Business Platforms",
    description:
      "Tailored web applications that automate workflows, manage operations, and support business growth.",
    features: ["Multi-Vendor", "CRM", "ERP" , "Internal Dashboards"],
    span: "md:col-span-2",
  },
  {
    icon: Code2,
    title: "E-Commerce Solutions",
    description:
      "Professional .",
    features: ["Payment Gateway", "Admin Dashboard", "Inventory Management"],
    span: "md:col-span-1",
  },
  {
    icon: Server,
    title: "Medical & Corporate Platforms",
    description:
      "Institutional premium platforms for healthcare and corporate sectors. High-end branding with regulatory compliance and enterprise-grade security.",
    features: ["SFDA Compliance", "Premium UI", "Enterprise Security"],
    span: "md:col-span-1",
  },
  {
    icon: Gauge,
    title: "Marketing Landing Pages",
    description:
      "High-converting landing pages designed to generate leads, launch products, and strengthen your online presence.",
    features: ["Lead Generation", "SEO Optimized", "Fast Performance" , "Responsive Design"],
    span: "md:col-span-1",
  },
  {
    icon: Code2,
    title: "Technical Consultation",
    description:
      "Expert guidance on architecture, code reviews, and best practices. Leverage my experience as an instructor to level up your team and projects.",
    features: ["Code Review", "Architecture Design", "Team Training"],
    span: "md:col-span-1",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            Services
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
Digital Products Built Around Your Business Goals
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
       From custom business platforms to scalable SaaS products, I build software that helps businesses streamline operations, serve customers better, and grow with confidence.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-4 md:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all duration-500 hover:border-primary/50 hover:bg-card/80 ${service.span}`}
            >
              {/* Hover Glow Effect */}
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <service.icon aria-hidden="true" className="h-6 w-6" />
                </div>

                {/* Title */}
                <h3 className="mb-2 text-xl font-semibold text-foreground">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Hover Arrow */}
                <Link
                  href="/#contact"
                  aria-label={`Discuss your idea for ${service.title}`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-primary transition-all duration-300 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 md:focus-visible:opacity-100"
                >
                  <span>Discuss Your Idea</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
