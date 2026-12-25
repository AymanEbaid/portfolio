import { Check, X } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const forYou = [
  "مبتدئ تمامًا ومعندكش خبرة برمجية.",
  "عايز تبني بورتفوليو حقيقي لايف بدعم مباشر.",
  "بتفكر تدخل مجال الويب وعايز تجرّب قبل ما تبدأ كورس Full Stack كامل.",
];

const notForYou = [
  "برمجة Backend أو قواعد بيانات (Databases).",
  "أنظمة دفع إلكتروني أو تسجيل دخول (Authentication).",
  "لوحات تحكم (Dashboards) معقدة.",
];

export function Audience() {
  return (
    <section id="audience" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Who is it for" title="مناسب لمين؟ وإيه اللي مش جواه؟" />

        <Reveal delay={0.05}>
          <div className="glass mt-10 grid grid-cols-1 gap-8 rounded-3xl p-6 sm:p-8 md:grid-cols-2 md:gap-12 md:p-10">
            <div className="md:border-e md:border-border/60 md:pe-10">
              <h3 className="flex items-center gap-2.5 text-lg font-bold text-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                مناسب ليك لو…
              </h3>
              <ul className="mt-5 flex flex-col gap-4">
                {forYou.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-foreground/90">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-2.5 text-lg font-bold text-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/70 bg-secondary text-muted-foreground">
                  <X className="size-4" aria-hidden="true" />
                </span>
                مش ده اللي هتتعلمه هنا
              </h3>
              <ul className="mt-5 flex flex-col gap-4">
                {notForYou.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-muted-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                      <X className="size-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 rounded-xl border border-border/60 bg-secondary/40 p-4 text-sm leading-relaxed text-muted-foreground">
                كل ده هو موضوع كورس الـ Full Stack الأساسي اللي بنجهزه.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
