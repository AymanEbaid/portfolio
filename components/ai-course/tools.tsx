import { Github, Info, MessageSquareText, Sparkles, Triangle } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const tools = [
  {
    name: "v0",
    role: "تبني بيه صفحات الموقع بالـ AI",
    icon: Sparkles,
  },
  {
    name: "ChatGPT",
    role: "تكتب وتظبط الـ Prompts ومحتوى البورتفوليو",
    icon: MessageSquareText,
  },
  {
    name: "GitHub",
    role: "ترفع عليه كود المشروع",
    icon: Github,
  },
  {
    name: "Vercel",
    role: "تنشر الموقع وتاخد رابط أونلاين",
    icon: Triangle,
  },
];

export function ToolsSection() {
  return (
    <section id="tools" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tools we'll use"
          title="الأدوات اللي هنستخدمها"
          description="أدوات بسيطة ومنتشرة — هنستخدمها خطوة بخطوة جوه الجلسات."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <Reveal key={tool.name} delay={index * 0.07} className="h-full">
                <article className="glass flex h-full flex-col rounded-2xl p-5 transition-colors duration-300 hover:border-primary/40">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-base font-semibold text-foreground" dir="ltr">
                      {tool.name}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {tool.role}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-border/50 bg-card/40 p-4 text-sm leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              في أدوات ليها خطة مجانية محدودة وخطط مدفوعة اختيارية — هنوضح لك وقت الجلسة
              إيه اللي محتاجه بالظبط وإيه اللي مش محتاج تدفع فيه.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
