"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "./hero-visual";
import { scrollToSection } from "./scroll-to-section";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
  },
};

export function AiCourseHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32 md:pb-24 md:pt-40">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-25" />
      <div aria-hidden="true" className="absolute inset-0 bg-radial-gradient" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8"
        >
          <div className="flex flex-col items-start text-start lg:col-span-7">
            <motion.div variants={itemVariants}>
              <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-xs font-medium text-emerald-300 sm:text-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                كورس عملي مباشر (LIVE) · دعم مستمر بعد الكورس
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-6 max-w-3xl text-3xl font-bold leading-[1.45] tracking-tight text-foreground text-balance sm:text-4xl lg:text-[2.85rem]"
            >
              ابني وانشر أول موقع بورتفوليو ليك بالذكاء الاصطناعي —{" "}
              <span className="text-gradient">لايف خطوة بخطوة.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              مش فيديوهات مسجلة بتتفرج عليها لوحدك… هتطبق معانا لايف من غير خبرة برمجية
              مسبقة، تطلع بموقع شغال أونلاين، وتفضل معاك في جروب الدعم بعد الكورس عشان أي
              سؤال يوقفك.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <Button
                asChild
                size="lg"
                className="magnetic-btn h-14 w-full rounded-xl bg-primary px-6 text-base font-bold text-primary-foreground glow hover:bg-primary/90 sm:w-auto sm:px-8 sm:text-lg"
              >
                <a
                  href="#booking"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection("booking");
                  }}
                >
                  احجز مكانك الآن — 499 جنيه
                  <ArrowLeft className="size-5" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-14 w-full rounded-xl border-border bg-transparent px-6 text-base font-medium hover:bg-secondary/50 sm:w-auto sm:px-8 sm:text-lg"
              >
                <a
                  href="#curriculum"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection("curriculum");
                  }}
                >
                  شوف تفاصيل الكورس
                </a>
              </Button>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-6 text-sm leading-relaxed text-muted-foreground/80"
            >
              جلسات لايف تفاعلية · مشروع بورتفوليو عملي · جروب دعم حتى بعد الكورس
            </motion.p>
          </div>

          <motion.div variants={itemVariants} className="w-full lg:col-span-5">
            <HeroVisual />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
