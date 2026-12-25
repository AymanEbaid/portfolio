import Image from "next/image";
import { Check } from "lucide-react";
import { BookingForm } from "./booking-form";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const included = [
  "4 جلسات لايف تفاعلية وتطبيق عملي.",
  "بناء ونشر موقع Portfolio شخصي برابط حقيقي.",
  "جروب دعم خاص مع المحاضر حتى بعد الكورس.",
  "مكتبة Prompts جاهزة للاستخدام.",
  "أولوية وأخبار كورس الـ Full Stack القادم.",
];

export function BookingSection() {
  return (
    <section id="booking" className="relative scroll-mt-24 py-16 md:py-24">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div aria-hidden="true" className="absolute inset-0 bg-radial-gradient" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Direct booking"
          title="الحجز المباشر — 499 جنيه"
          description="خطوتين بس: املأ بياناتك هنا، وبعدها حوّل 499 جنيه وابعت التأكيد على واتساب — من غير أي دفع إلكتروني تلقائي."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <Reveal className="h-full">
            <div className="glass relative overflow-hidden rounded-3xl p-6 md:p-8 lg:sticky lg:top-24">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/70 to-transparent"
              />

              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                حجز مباشر · جلسات LIVE
              </span>

              <h3 className="mt-4 text-xl font-bold leading-snug text-foreground sm:text-2xl">
                كورس ابني أول موقع بورتفوليو بالـ AI
              </h3>

              <div className="mt-5 flex items-end gap-2">
                <span className="text-5xl font-bold leading-none tracking-tight text-foreground">
                  499
                </span>
                <span className="pb-1 text-lg font-semibold text-muted-foreground">جنيه</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                سعر ثابت للدفعة الحالية — بدون خصومات وهمية ولا عدّاد وقت.
              </p>

              <div className="my-6 h-px bg-border/70" aria-hidden="true" />

              <ul className="flex flex-col gap-3.5">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-foreground/90">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex items-center gap-3 rounded-2xl border border-border/60 bg-secondary/40 p-4">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-primary/40">
                  <Image src="/me.jpeg" alt="" fill sizes="44px" className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">مع أيمن محمد</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    Full Stack Developer · متابعة شخصية في جروب الدعم
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <BookingForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
