"use client";

import { motion } from "framer-motion";
import { BadgeCheck, BookOpenCheck, GraduationCap, NotebookPen } from "lucide-react";
import { bacHighlights } from "@/lib/data/baccalaureate";

const icons = [BookOpenCheck, GraduationCap, NotebookPen, BadgeCheck];

export function KeyHighlights() {
  return (
    <section className="relative pb-24 md:pb-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {bacHighlights.map((item, index) => {
            const Icon = icons[index];

            return (
              <div
                key={item}
                className="glass rounded-2xl border border-border/50 bg-card/35 p-5"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium leading-relaxed text-foreground sm:text-base">
                  {item}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
