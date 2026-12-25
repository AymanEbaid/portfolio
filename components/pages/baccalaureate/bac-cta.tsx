"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bacFinalCta } from "@/lib/data/baccalaureate";
import { PHONE_NUMBER, WHATSAPP_URL } from "@/lib/constants";

export function BacCta() {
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
              {bacFinalCta.badge}
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {bacFinalCta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {bacFinalCta.description}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="magnetic-btn bg-primary px-8 py-6 text-lg text-primary-foreground glow hover:bg-primary/90"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  {bacFinalCta.primaryCta}
                  <MessageCircle aria-hidden="true" className="mr-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border bg-transparent px-8 py-6 text-lg hover:bg-secondary/50"
              >
                <a href={`tel:${PHONE_NUMBER}`}>
                  {bacFinalCta.secondaryCta}
                  <Phone aria-hidden="true" className="mr-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
