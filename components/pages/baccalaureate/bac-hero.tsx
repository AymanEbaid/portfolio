"use client";

import { motion, type Variants } from "framer-motion";
import { MessageCircle, Phone, Sparkles, Terminal, Braces, Cpu } from "lucide-react";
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

// العنصر البصري الذكي مدمج أو مستدعى هنا
function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-[480px] mx-auto lg:mr-auto lg:ml-0 px-2 pt-10 pb-10 select-none font-mono text-left"
      dir="ltr"
    >
      {/* هالة إضاءة خلفية خفيفة */}
      <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl -z-10" />

      {/* نافذة الكود الرئيسية بستايل زجاجي فاخر */}
      <div className="relative border border-border/40 bg-card/40 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden text-sm md:text-base">
        
        {/* شريط التحكم العلوي */}
        <div className="flex items-center justify-between px-4 py-3 bg-muted/40 border-b border-border/40">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive/60" />
            <div className="w-3 h-3 rounded-full bg-amber-500/60" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
          </div>
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <Terminal className="w-3.5 h-3.5" />
            <span>main.js</span>
          </div>
        </div>

        {/* أسطر الكود */}
        <div className="p-5 space-y-2 leading-relaxed">
          <div>
            <span className="text-purple-400">function</span>{" "}
            <span className="text-blue-400">learnProgramming</span>
            <span className="text-foreground">() &#123;</span>
          </div>
          <div className="pl-6 text-muted-foreground">
            <span className="text-amber-400">// أنا فاهم البرمجة مش حافظها</span>
          </div>
          <div className="pl-6">
            <span className="text-purple-400">const</span>{" "}
            <span className="text-foreground">logic = </span>
            <span className="text-green-400">"Logical Thinking"</span>
            <span className="text-foreground">;</span>
          </div>
          <div className="pl-6">
            <span className="text-purple-400">return</span>{" "}
            <span className="text-blue-400">buildFuture</span>
            <span className="text-foreground">(logic);</span>
          </div>
          <div>
            <span className="text-foreground">&#125;</span>
          </div>
        </div>
      </div>

      {/* الكروت العائمة المحيطة المحاكية لعناصر المنهج */}
      <div className="absolute top-0 -right-2 bg-popover/90 border border-border/60 shadow-xl px-3.5 py-2 rounded-xl flex items-center gap-2.5 animate-bounce motion-reduce:animate-none [animation-duration:4s]">
        <Braces className="w-4 h-4 text-primary" />
        <div className="flex flex-col text-right" dir="rtl">
          <span className="text-xs font-bold text-foreground">المنطق البرمجي</span>
          <span className="text-[10px] text-muted-foreground">Loops & Functions</span>
        </div>
      </div>

      <div className="absolute bottom-0 left-4 bg-popover/90 border border-border/60 shadow-xl px-3.5 py-2 rounded-xl flex items-center gap-2.5 animate-bounce motion-reduce:animate-none [animation-duration:5s]">
        <Cpu className="w-4 h-4 text-primary" />
        <div className="flex flex-col text-right" dir="rtl">
          <span className="text-xs font-bold text-foreground">الذكاء الاصطناعي</span>
          <span className="text-[10px] text-muted-foreground">AI Essentials</span>
        </div>
      </div>
    </div>
  );
}

export function BacHero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="absolute inset-0 bg-grid-pattern opacity-25" />
      <div className="absolute inset-0 bg-radial-gradient" />
      {/* قمنا بنقل هالة الضوء لليمين قليلاً لتتناسب مع النص المحاذى لليمين */}
      <div className="absolute right-1/4 top-16 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* الجانب الأيمن: النصوص وعناصر التحويل (7 أعمدة من أصل 12) */}
          <div className="flex flex-col text-right items-start space-y-6 lg:col-span-7">
            
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Sparkles aria-hidden="true" className="h-4 w-4" />
                {bacHero.badge}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              {bacHero.title}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl max-w-2xl"
            >
              {bacHero.subtitle}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center justify-start gap-4 sm:flex-row w-full sm:w-auto pt-2"
            >
              <Button
                asChild
                size="lg"
                className="magnetic-btn bg-primary px-8 py-6 text-lg text-primary-foreground glow hover:bg-primary/90 w-full sm:w-auto"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                  <span>{bacHero.primaryCta}</span>
                  <MessageCircle aria-hidden="true" className="ml-2 h-5 w-5 shrink-0" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border bg-transparent px-8 py-6 text-lg hover:bg-secondary/50 w-full sm:w-auto"
              >
                <a href={`tel:${PHONE_NUMBER}`} className="flex items-center justify-center">
                  <span>{bacHero.secondaryCta}</span>
                  <Phone aria-hidden="true" className="ml-2 h-5 w-5 shrink-0" />
                </a>
              </Button>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-sm font-medium text-muted-foreground/80 pt-1"
            >
              {bacHero.note}
            </motion.p>
          </div>

          {/* الجانب الأيسر: الكارت البرمجي العائم (5 أعمدة من أصل 12) */}
          <motion.div 
            variants={itemVariants} 
            className="w-full lg:col-span-5 flex justify-center lg:justify-end"
          >
            <HeroVisual />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
