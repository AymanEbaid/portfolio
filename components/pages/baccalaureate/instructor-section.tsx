"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bacInstructor } from "@/lib/data/baccalaureate";
import { WHATSAPP_URL } from "@/lib/constants";

export function InstructorSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.55 }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-primary/10 blur-3xl" />
            <div className="glass relative overflow-hidden rounded-[2rem] border border-white/10 p-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-secondary/60">
                <Image
                  src="/me.jpeg"
                  alt="م/ أيمن محمد"
                  fill
                  sizes="(min-width: 1024px) 24rem, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              من سيرافق الطالب في هذه الرحلة؟
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {bacInstructor.name}
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {bacInstructor.title}
            </p>
            <div className="mt-6 rounded-2xl border border-border/50 bg-card/35 p-5 text-base leading-relaxed text-foreground/90">
              {bacInstructor.note}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {bacInstructor.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border/50 bg-secondary/40 px-4 py-2 text-sm font-medium text-foreground"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <Button
                asChild
                size="lg"
                className="magnetic-btn bg-primary px-8 py-6 text-primary-foreground glow hover:bg-primary/90"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  تواصل على واتساب
                  <MessageCircle aria-hidden="true" className="mr-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
