"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { bacGrades } from "@/lib/data/baccalaureate";

export function TargetGrades() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            اختر المرحلة المناسبة لك
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            دعم مناسب لمستوى كل طالب
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {bacGrades.map((grade, index) => (
            <motion.div
              key={grade.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-border/50 bg-card/35 p-8 transition-all duration-300 hover:border-primary/30 hover:bg-card/55"
            >
              <div className="pointer-events-none absolute -left-10 -top-10 h-28 w-28 rounded-full bg-primary/5 blur-2xl transition-all duration-300 group-hover:bg-primary/10" />
              <div className="relative z-10">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">{grade.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {grade.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {grade.focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border/50 bg-secondary/40 px-3 py-1 text-sm font-medium text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
