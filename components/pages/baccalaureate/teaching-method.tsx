"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Brain, CircleCheckBig, Lightbulb, PenTool, Repeat2 } from "lucide-react";
import { bacTeachingMethod } from "@/lib/data/baccalaureate";

const icons = [Brain, Lightbulb, PenTool, CircleCheckBig, Repeat2];

export function TeachingMethod() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            كيف يتم الشرح؟
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            رحلة تعلم واضحة خطوة بخطوة
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            يبدأ الشرح من الفهم، ثم ينتقل إلى المثال والتطبيق والتدريب، حتى يصبح
            الطالب أكثر استعدادًا للتعامل مع المادة بثقة قبل الاختبارات.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {bacTeachingMethod.map((item, index) => {
            const Icon = icons[index];

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group rounded-2xl border border-border/50 bg-card/35 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card/55"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  {index < bacTeachingMethod.length - 1 && (
                    <ArrowLeft aria-hidden="true" className="h-4 w-4 text-primary/70" />
                  )}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
