"use client";

import { motion, type Variants } from "framer-motion";
import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bacHero } from "@/lib/data/baccalaureate";
import { PHONE_NUMBER, WHATSAPP_URL } from "@/lib/constants";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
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

export function BacHero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="absolute inset-0 bg-grid-pattern opacity-25" />
      <div className="absolute inset-0 bg-radial-gradient" />
      <div className="absolute right-1/2 top-16 h-96 w-96 translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-5xl text-center"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              {bacHero.badge}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mx-auto mt-8 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {bacHero.title}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            {bacHero.subtitle}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="magnetic-btn bg-primary px-8 py-6 text-lg text-primary-foreground glow hover:bg-primary/90"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                {bacHero.primaryCta}
                <MessageCircle className="mr-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border bg-transparent px-8 py-6 text-lg hover:bg-secondary/50"
            >
              <a href={`tel:${PHONE_NUMBER}`}>
                {bacHero.secondaryCta}
                <Phone className="mr-2 h-5 w-5" />
              </a>
            </Button>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-sm font-medium text-muted-foreground"
          >
            {bacHero.note}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
