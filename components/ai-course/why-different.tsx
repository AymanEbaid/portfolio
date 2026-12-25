import { MessagesSquare, Radio, Route } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const reasons = [
  {
    icon: Radio,
    title: "تعليم لايف وتطبيق مباشر",
    body: "بتبني موقعك قدامنا وتسأل في نفس اللحظة بدل ما تتفرج على تسجيلات لوحدك.",
  },
  {
    icon: MessagesSquare,
    title: "جروب دعم مستمر حتى بعد الكورس",
    body: "هكون موجود بنفسي في الجروب للرد على أسئلتك ومساعدتك لو وقف معاك أي تعديل.",
  },
  {
    icon: Route,
    title: "بداية صح قبل الـ Full Stack",
    body: "تفهم إيه اللي الـ AI يقدر يبنيه وإمتى هتحتاج تتعلم Full Stack حقيقي.",
  },
];

export function WhyDifferent() {
  return (
    <section id="why" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why this course" title="ليه الكورس ده مختلف؟" />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={index * 0.08} className="h-full">
                <article className="glass group flex h-full flex-col rounded-2xl p-6 transition-colors duration-300 hover:border-primary/40 md:p-7">
                  <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary/15">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold leading-snug text-foreground">
                    {reason.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                    {reason.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
