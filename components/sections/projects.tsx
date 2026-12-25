"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp, Zap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "YallaArts",
    description:
      "A scalable multi-vendor marketplace for artists and vendors. Built to handle complex vendor workflows with high-performance architecture supporting large-scale operations.",
    image: "/projects/yallaarts.jpg",
    result: {
      icon: Users,
      label: "Multi-Vendor",
      description: "Scalable marketplace",
    },
    techStack: ["Laravel 12", "React", "MySQL"],
    category: "Multi-Vendor Marketplace",
    link: "/#contact",
  },
  {
    id: 2,
    title: "Naqsh",
    description:
      "A professional e-commerce store with a robust admin dashboard and integrated payment systems. Delivers a seamless end-to-end shopping experience with comprehensive management tools.",
    image: "/projects/naqsh.png",
    result: {
      icon: TrendingUp,
      label: "Full E-Commerce",
      description: "End-to-end solution",
    },
    techStack: ["Next.js", "Payment Gateway", "Tailwind"],
    category: "E-Commerce Store",
    link: "/#contact",
  },
  {
    id: 3,
    title: "ENE PRO",
    description:
      "An institutional premium platform for the medical aesthetic sector. Features high-end corporate branding with full SFDA regulatory compliance.",
    image: "/projects/enepro.png",
      link: "https://energies-of-prosperity.com/en",
    result: {
      icon: Zap,
      label: "SFDA Compliant",
      description: "Medical standards",
    },
    techStack: ["React", "Laravel", "Premium UI"],
    category: "Medical Platform",
  },
  {
    id: 4,
    title: "True Light Studio",
    description:
      "A high-conversion marketing landing page optimized for lead generation and brand storytelling. Built with modern animations and SEO best practices.",
    image: "/projects/truelight.png",
          link: "https://truelight-eg.com/",

    result: {
      icon: TrendingUp,
      label: "High Conversion",
      description: "Lead generation",
    },
    techStack: ["Next.js", "Framer Motion", "SEO"],
    category: "Marketing Landing Page",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const ResultIcon = project.result.icon;
  const isExternalLink = project.link.startsWith("http");

  return (
    <motion.article
      variants={cardVariants}
      className="group relative rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden transition-all duration-500 hover:border-primary/30"
    >
      {/* Hover glow effect */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
      </div>

      {/* Image container with zoom effect */}
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10" />
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Category badge */}
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1 text-xs font-medium rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-white">
            {project.category}
          </span>
        </div>

        {/* Result badge */}
        <div className="absolute top-4 right-4 z-20">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm border border-primary/30">
            <ResultIcon aria-hidden="true" className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-white">
              {project.result.label}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative p-6 lg:p-8">
        <h3 className="text-xl lg:text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h3>
        
        <p className="text-muted-foreground text-sm lg:text-base leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tech stack badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium rounded-md bg-white/[0.05] border border-white/[0.08] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <Button
          asChild
          variant="outline"
          className="w-full h-11 sm:w-auto group/btn border-white/10 transition-all duration-300 hover:border-primary/50 hover:bg-primary/10"
        >
          {isExternalLink ? (
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              <span>View Case Study</span>
              <ArrowUpRight aria-hidden="true" className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              <span className="sr-only"> — {project.title} (opens in new tab)</span>
            </a>
          ) : (
            <Link href={project.link}>
              <span>Start a Similar Project</span>
              <ArrowUpRight aria-hidden="true" className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              <span className="sr-only"> for {project.title}</span>
            </Link>
          )}
        </Button>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24 lg:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-medium tracking-wider uppercase rounded-full bg-primary/10 text-primary border border-primary/20">
            Featured Work
          </span>
          <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Projects that{" "}
            <span className="text-gradient">deliver results</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Selected case studies showcasing scalable solutions that drive real
            business outcomes.
          </p>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-8 md:grid-cols-2"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6">
            Want to see more? Let&apos;s discuss how I can help with your project.
          </p>
          <Button
            asChild
            size="lg"
            className="h-11 bg-primary text-primary-foreground glow hover:bg-primary/90"
          >
            <Link href="/#contact">
              Start a Project
              <ArrowUpRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
