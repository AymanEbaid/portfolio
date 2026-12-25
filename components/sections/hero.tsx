"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";

const techStack = [
  { name: "React", color: "from-cyan-400 to-blue-500" },
  { name: "Next.js", color: "from-white to-gray-400" },
  { name: "Laravel", color: "from-red-400 to-orange-500" },
  { name: "Tailwind", color: "from-teal-400 to-cyan-500" },
  { name: "TypeScript", color: "from-blue-400 to-blue-600" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.23, 1, 0.32, 1],
    },
  },
};

const floatingVariants = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute inset-0 bg-radial-gradient" />
      
      {/* Animated gradient orbs */}
      <motion.div
        aria-hidden="true"
        className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.4, 0.2],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container relative z-10 mx-auto flex flex-1 items-center px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto w-full max-w-4xl text-center"
        >
          {/* Status Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <a
              href="https://wa.me/201228805144"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Available for new projects on WhatsApp (opens in new tab)"
              className="inline-flex min-h-11 items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-sm text-green-400 transition-all hover:bg-green-500/20 hover:border-green-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Available for new projects
            </a>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
          >
            <span className="text-foreground">Building Scalable</span>
            <br />
            <span className="text-gradient">Digital Products</span>
            <br />
            <span className="text-foreground">with React & Laravel</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            I help startups and businesses turn complex ideas into high-performance 
            web applications. Focused on <span className="text-foreground font-medium">speed</span>, 
            {" "}<span className="text-foreground font-medium">security</span>, and 
            {" "}<span className="text-foreground font-medium">scalability</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button
              asChild
              size="lg"
              className="magnetic-btn bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-8 py-6 text-lg glow group"
            >
              <Link href="#contact">
                Start a Project
                <ArrowRight aria-hidden="true" className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="magnetic-btn border-border hover:bg-secondary/50 px-8 py-6 text-lg"
            >
              <Link href="#projects">View My Work</Link>
            </Button>
          </motion.div>

          {/* Floating Tech Stack */}
          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <p className="text-sm text-muted-foreground mb-6 uppercase tracking-wider">
              Tech Stack
            </p>
            <motion.div
              variants={floatingVariants}
              animate={shouldReduceMotion ? undefined : "animate"}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 1 + index * 0.1,
                    duration: 0.5,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="group relative"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${tech.color} rounded-lg opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
                  <div className="relative px-5 py-2.5 rounded-lg bg-secondary/50 border border-border/50 hover:border-primary/50 transition-all duration-300">
                    <span className="text-sm font-medium text-foreground">
                      {tech.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="pointer-events-none relative z-10 flex justify-center pb-6 pt-4"
      >
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown aria-hidden="true" className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
