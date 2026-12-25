"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/constants";

export function MentorshipCta() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="glass relative overflow-hidden rounded-3xl border border-border/60 px-6 py-10 text-center sm:px-10 md:px-14 md:py-14"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
          <div className="relative z-10">
            <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Ready To Start?
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Start with clarity, consistency, and practical feedback.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              If you want a more focused path toward becoming a stronger full stack developer,
              this is the right place to begin.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="magnetic-btn bg-primary px-8 py-6 text-lg text-primary-foreground glow hover:bg-primary/90"
              >
                <Link href="/#contact">
                  Book Free Session
                  <ArrowRight aria-hidden="true" className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border bg-transparent px-8 py-6 text-lg hover:bg-secondary/50"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Message Me on WhatsApp
                  <MessageCircle aria-hidden="true" className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
