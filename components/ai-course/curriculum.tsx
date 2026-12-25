"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, UsersRound } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const sessions = [
  {
    title: "التخطيط وكتابة Prompt احترافي",
    duration: "≈ 90 دقيقة",
    description:
      "فهم أساسيات الـ AI في بناء المواقع وتجهيز محتوى البورتفوليو.",
    chips: ["أساسيات AI", "محتوى البورتفوليو", "Prompt احترافي"],
  },
  {
    title: "بناء الموقع باستخدام v0",
    duration: "≈ 90 دقيقة",
    description:
      "توليد التصميم الأساسي وبناء أقسام البورتفوليو لايف خطوة بخطوة.",
    chips: ["v0", "تصميم أساسي", "أقسام البورتفوليو"],
  },
  {
    title: "التخصيص والموبايل وحل المشاكل",
    duration: "≈ 90 دقيقة",
    description:
      "تعديل الألوان والخطوط، تظبيط الـ Responsive، وحل أخطاء الكود البسيطة.",
    chips: ["ألوان وخطوط", "Responsive", "حل الأخطاء"],
  },
  {
    title: "النشر أونلاين + الطريق للـ Full Stack",
    duration: "≈ 90 دقيقة",
    description:
      "رفع المشروع على GitHub ونشره على Vercel برابط حقيقي، وتوضيح إيه اللي ناقص عشان تعمل تطبيقات Full Stack كاملة.",
    chips: ["GitHub", "Vercel", "Full Stack"],
  },
];

export function Curriculum() {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="curriculum" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curriculum · Live"
          title="نظام الكورس وجدول الجلسات اللايف"
          description="4 جلسات لايف تفاعلية + جروب متابعة مستمر — حوالي 6–7 ساعات تطبيق عملي."
        />

        <Reveal delay={0.05}>
          <div className="glass mt-10 overflow-hidden rounded-3xl">
            <div className="divide-y divide-border/50">
              {sessions.map((session, index) => {
                const isOpen = openIndex === index;
                const triggerId = `session-trigger-${index}`;
                const panelId = `session-panel-${index}`;

                return (
                  <div key={session.title}>
                    <h3>
                      <button
                        type="button"
                        id={triggerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? -1 : index)}
                        className="flex w-full items-center gap-4 px-5 py-5 text-start transition-colors duration-200 hover:bg-secondary/30 sm:px-6"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 font-mono text-sm font-semibold text-primary">
                          {`0${index + 1}`}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                            <span className="font-medium text-emerald-300">
                              الجلسة {index + 1}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-[11px]" dir="ltr">
                              LIVE
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{session.duration}</span>
                          </span>
                          <span className="mt-1 block text-base font-bold leading-snug text-foreground sm:text-lg">
                            {session.title}
                          </span>
                        </span>
                        <ChevronDown
                          className={`size-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-primary" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.3,
                            ease: [0.23, 1, 0.32, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-6 sm:px-6 sm:ps-20">
                            <p className="text-[15px] leading-relaxed text-muted-foreground">
                              {session.description}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {session.chips.map((chip) => (
                                <span
                                  key={chip}
                                  className="rounded-md border border-border/70 bg-secondary/60 px-2.5 py-1 text-xs text-muted-foreground"
                                >
                                  {chip}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-5 flex items-start gap-4 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] p-5 sm:p-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
              <UsersRound className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-bold text-foreground sm:text-lg">
                جروب المتابعة والدعم المستمر
              </h3>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                مفتوح بعد انتهاء الجلسات للرد على أسئلتك ومراجعة موقعك.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
