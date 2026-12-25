"use client";

import { motion } from "framer-motion";
import {
  BookCheck,
  BookOpenText,
  ClipboardCheck,
  FileStack,
  Laptop,
  TerminalSquare,
  UserRoundCheck,
  Wrench,
} from "lucide-react";
import { bacFeatures } from "@/lib/data/baccalaureate";

const icons = [
  BookOpenText,
  TerminalSquare,
  Laptop,
  UserRoundCheck,
  ClipboardCheck,
  BookCheck,
  FileStack,
  Wrench,
];

export function CourseFeatures() {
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
            ما الذي يميز طريقة الشرح؟
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            أسلوب تعليمي يساعد الطالب على الفهم بثقة
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {bacFeatures.map((feature, index) => {
            const Icon = icons[index];

            return (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="group rounded-2xl border border-border/50 bg-card/35 p-5 transition-all duration-300 hover:border-primary/30 hover:bg-card/55"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{feature}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
