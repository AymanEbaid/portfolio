"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const faqs = [
  {
    question: "هل محتاج أكون بعرف برمجة؟",
    answer:
      "لأ خالص. الكورس معمول للمبتدئين من الصفر، وهتتعلم إزاي تستخدم الـ AI في بناء الموقع خطوة بخطوة من غير ما تكتب كود من دماغك.",
  },
  {
    question: "الكورس لايف ولا مسجّل؟ ولو فاتتني جلسة؟",
    answer:
      "الكورس كله جلسات لايف تفاعلية، مش فيديوهات مسجلة. ولو فاتتك جلسة، هتلاقي في جروب المتابعة مساحة تسأل فيها عن أي جزء فاتك وتكمّل موقعك معانا خطوة بخطوة.",
  },
  {
    question: "إزاي بيتم تأكيد الحجز والدفع؟",
    answer:
      "بتملأ نموذج الحجز هنا، وبعدها بتحوّل 499 جنيه بفودافون كاش أو InstaPay على الرقم اللي هيظهرلك، وتبعت تأكيد التحويل على واتساب. مفيش دفع إلكتروني تلقائي — بنأكد حجزك معاك يدويًا.",
  },
  {
    question: "هل فعلًا هتفضل موجود في الجروب بعد ما الكورس يخلص؟",
    answer:
      "أيوه. جروب الدعم والمتابعة مفتوح بعد انتهاء الجلسات، وهكون موجود بنفسي للرد على أسئلتك ومراجعة موقعك ومساعدتك في أي تعديل.",
  },
  {
    question: "هل هقدر أعمل موقع فيه Backend أو دفع إلكتروني بعد الكورس؟",
    answer:
      "الكورس ده هيعلمك تبني وتنشر موقع بورتفوليو بالـ AI، ومش بيغطي Backend ولا قواعد بيانات ولا أنظمة دفع أو تسجيل دخول. دي بالظبط مواضيع كورس الـ Full Stack الأساسي اللي بنجهزه، وهتلاقي أولوية وأخباره في جروب الدعم.",
  },
  {
    question: "هل محتاج جهاز كمبيوتر قوي؟",
    answer:
      "لأ. أي لابتوب عادي متصل بالإنترنت كفاية، لأن التصميم والبناء والنشر بيتم على أدوات أونلاين زي v0 و Vercel.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState(-1);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="FAQ" title="الأسئلة الشائعة" />

        <Reveal delay={0.05}>
          <div className="glass mt-10 overflow-hidden rounded-3xl">
            <div className="divide-y divide-border/50">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const triggerId = `faq-trigger-${index}`;
                const panelId = `faq-panel-${index}`;

                return (
                  <div key={faq.question}>
                    <h3>
                      <button
                        type="button"
                        id={triggerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? -1 : index)}
                        className="flex w-full items-center gap-4 px-5 py-5 text-start transition-colors duration-200 hover:bg-secondary/30 sm:px-6"
                      >
                        <span className="min-w-0 flex-1 text-base font-bold leading-snug text-foreground sm:text-lg">
                          {faq.question}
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
                          <p className="px-5 pb-6 text-[15px] leading-relaxed text-muted-foreground sm:px-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
