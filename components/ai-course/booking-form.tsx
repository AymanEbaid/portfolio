"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Pencil,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ===== عدّل بيانات التواصل والتحويل من هنا فقط =====
export const WHATSAPP_NUMBER = "201228805144";
export const VODAFONE_CASH_NUMBER = "[ضع رقم فودافون كاش هنا]";
export const INSTAPAY_HANDLE = "[ضع حساب InstaPay هنا]";

const COURSE_PRICE = "499 جنيه";

const PAYMENT_METHODS = ["فودافون كاش", "InstaPay"] as const;
type PaymentMethod = (typeof PAYMENT_METHODS)[number];

const GOALS = [
  { id: "portfolio", label: "عايز أبني موقع بورتفوليو لنفسي بالـ AI فقط" },
  { id: "fullstack", label: "عايز أبدأ بالـ AI وبعدين أكمّل في كورس Full Stack" },
] as const;
type GoalId = (typeof GOALS)[number]["id"];

type FormValues = {
  fullName: string;
  email: string;
  whatsapp: string;
  paymentMethod: PaymentMethod | "";
  goal: GoalId | "";
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type BookingPayload = {
  fullName: string;
  email: string;
  whatsapp: string;
  paymentMethod: PaymentMethod;
  goal: string;
};

// ===== اربط قاعدة البيانات أو Google Sheets أو أي Webhook من هنا =====
async function submitBooking(payload: BookingPayload): Promise<void> {
  // مثال: await fetch("/api/ai-course/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  void payload;
  await new Promise((resolve) => setTimeout(resolve, 700));
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EGYPT_PHONE_PATTERN = /^(?:\+?20|0)?1[0125]\d{8}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.fullName.trim().length < 3) {
    errors.fullName = "اكتب اسمك الكامل (3 حروف على الأقل).";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "اكتب بريد إلكتروني صحيح، مثال: name@example.com";
  }
  const phone = values.whatsapp.replace(/[\s-]/g, "");
  if (!EGYPT_PHONE_PATTERN.test(phone)) {
    errors.whatsapp = "اكتب رقم واتساب مصري صحيح، مثال: 01012345678";
  }
  if (!values.paymentMethod) {
    errors.paymentMethod = "اختار طريقة التحويل المفضلة.";
  }
  if (!values.goal) {
    errors.goal = "اختار هدفك الأساسي من الكورس.";
  }

  return errors;
}

function buildWhatsappMessage(booking: BookingPayload) {
  return [
    "مرحبًا أيمن، عايز أأكد حجز مكاني في كورس «ابني وانشر أول موقع بورتفوليو ليك بالـ AI».",
    "",
    `الاسم: ${booking.fullName}`,
    `البريد الإلكتروني: ${booking.email}`,
    `رقم الواتساب: ${booking.whatsapp}`,
    `طريقة التحويل: ${booking.paymentMethod}`,
    `الهدف من الكورس: ${booking.goal}`,
    `المبلغ: ${COURSE_PRICE}`,
    "",
    "هبعتلك صورة إيصال التحويل.",
  ].join("\n");
}

const inputClassName =
  "min-h-12 w-full rounded-xl border border-border/70 bg-input/60 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

const inputErrorClassName = "border-red-400/70 focus:border-red-400 focus:ring-red-400/30";

const radioLabelClassName =
  "relative flex min-h-12 cursor-pointer select-none items-center justify-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/70 has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1.5 text-sm text-red-400">
      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

function RadioDot({ selected, spaced = false }: { selected: boolean; spaced?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`${spaced ? "mt-0.5 " : ""}flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
        selected ? "border-primary bg-primary/10" : "border-muted-foreground/50"
      }`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full bg-primary transition-opacity ${
          selected ? "opacity-100" : "opacity-0"
        }`}
      />
    </span>
  );
}

export function BookingForm() {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    whatsapp: "",
    paymentMethod: "",
    goal: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<BookingPayload | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (submitted) successHeadingRef.current?.focus();
  }, [submitted]);

  function updateField<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstErrorField = Object.keys(nextErrors)[0];
    if (firstErrorField) {
      const field = formRef.current?.querySelector<HTMLElement>(`[name="${firstErrorField}"]`);
      field?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: BookingPayload = {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        whatsapp: values.whatsapp.trim(),
        paymentMethod: values.paymentMethod as PaymentMethod,
        goal: GOALS.find((goal) => goal.id === values.goal)?.label ?? "",
      };
      await submitBooking(payload);
      setSubmitted(payload);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    const isVodafoneCash = submitted.paymentMethod === "فودافون كاش";
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      buildWhatsappMessage(submitted),
    )}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="glass rounded-3xl border-emerald-400/25 p-6 md:p-8"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
            <CheckCircle2 className="size-6" aria-hidden="true" />
          </span>
          <div>
            <h3
              ref={successHeadingRef}
              tabIndex={-1}
              className="text-xl font-bold leading-snug text-foreground outline-none sm:text-2xl"
            >
              تم تسجيل حجزك — باقي خطوة التحويل
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              بياناتك جاهزة. حوّل المبلغ على الرقم اللي تحت، وبعدها ابعت تأكيد التحويل على
              واتساب وهنأكد مكانك معاك.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-border/60 bg-secondary/40 p-4 sm:grid-cols-2 sm:p-5">
          <div>
            <dt className="text-xs text-muted-foreground">الاسم</dt>
            <dd className="mt-1 break-words text-sm font-semibold text-foreground">
              {submitted.fullName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">طريقة التحويل</dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">
              {submitted.paymentMethod}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">المبلغ</dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">{COURSE_PRICE}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">هدفك من الكورس</dt>
            <dd className="mt-1 text-sm font-semibold leading-relaxed text-foreground">
              {submitted.goal}
            </dd>
          </div>
        </dl>

        <div className="mt-5 rounded-2xl border border-primary/25 bg-primary/[0.06] p-5">
          <h4 className="text-sm font-bold text-foreground">
            حوّل مبلغ {COURSE_PRICE} على:
          </h4>
          <div className="mt-3 flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">
              {isVodafoneCash ? "رقم فودافون كاش" : "حساب InstaPay"}
            </span>
            <span
              dir="auto"
              className="select-all break-all text-lg font-bold tracking-wide text-primary"
            >
              {isVodafoneCash ? VODAFONE_CASH_NUMBER : INSTAPAY_HANDLE}
            </span>
          </div>

          <ol className="mt-4 flex list-none flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
            <li>
              1. حوّل {COURSE_PRICE} على {isVodafoneCash ? "رقم فودافون كاش" : "حساب InstaPay"}{" "}
              اللي فوق.
            </li>
            <li>2. خد لقطة شاشة لإيصال التحويل.</li>
            <li>3. اضغط زر واتساب تحت وابعت التأكيد.</li>
          </ol>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-base font-bold text-[#04231a] shadow-[0_14px_34px_-12px_rgba(37,211,102,0.65)] transition-all duration-200 hover:bg-[#2ee06f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-lg"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            إرسال تأكيد التحويل على واتساب
          </a>

          <Button
            type="button"
            variant="outline"
            onClick={() => setSubmitted(null)}
            className="h-12 w-full rounded-xl border-border bg-transparent text-sm font-medium hover:bg-secondary/50"
          >
            <Pencil className="size-4" aria-hidden="true" />
            تعديل بيانات الحجز
          </Button>
        </div>

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>
            مفيش دفع إلكتروني تلقائي — التحويل يدوي والتأكيد بيتم معاك على واتساب.
          </span>
        </p>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-6 md:p-8">
      <div>
        <h3 className="text-xl font-bold text-foreground sm:text-2xl">املأ بيانات الحجز</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          دقيقة واحدة وهتكون جاهز للتحويل. بياناتك مستخدمة بس لتأكيد حجزك والتواصل معاك.
        </p>
      </div>

      <form
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
        aria-busy={isSubmitting}
        className="mt-6 flex flex-col gap-5"
      >
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-foreground">
            الاسم الكامل{" "}
            <span className="text-primary" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            placeholder="مثلاً: أحمد محمد علي"
            value={values.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={`${inputClassName} ${errors.fullName ? inputErrorClassName : ""}`}
          />
          <FieldError id="fullName-error" message={errors.fullName} />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
              البريد الإلكتروني{" "}
              <span className="text-primary" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              dir="ltr"
              required
              placeholder="name@example.com"
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`${inputClassName} text-left ${errors.email ? inputErrorClassName : ""}`}
            />
            <FieldError id="email-error" message={errors.email} />
          </div>

          <div>
            <label htmlFor="whatsapp" className="mb-2 block text-sm font-medium text-foreground">
              رقم الواتساب{" "}
              <span className="text-primary" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="whatsapp"
              name="whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              required
              placeholder="01012345678"
              value={values.whatsapp}
              onChange={(event) => updateField("whatsapp", event.target.value)}
              aria-invalid={Boolean(errors.whatsapp)}
              aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
              className={`${inputClassName} text-left ${errors.whatsapp ? inputErrorClassName : ""}`}
            />
            <FieldError id="whatsapp-error" message={errors.whatsapp} />
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 block text-sm font-medium text-foreground">
            طريقة التحويل المفضلة{" "}
            <span className="text-primary" aria-hidden="true">
              *
            </span>
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {PAYMENT_METHODS.map((method) => {
              const selected = values.paymentMethod === method;
              return (
                <label
                  key={method}
                  className={`${radioLabelClassName} ${
                    selected
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border/70 bg-input/40 text-muted-foreground hover:border-border hover:text-foreground"
                  } ${errors.paymentMethod && !selected ? "border-red-400/60" : ""}`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={selected}
                    onChange={() => updateField("paymentMethod", method)}
                    className="sr-only"
                  />
                  <RadioDot selected={selected} />
                  <span>{method}</span>
                </label>
              );
            })}
          </div>
          <FieldError id="paymentMethod-error" message={errors.paymentMethod} />
        </fieldset>

        <fieldset>
          <legend className="mb-2 block text-sm font-medium text-foreground">
            سؤال مهم: إيه هدفك الأساسي من الكورس؟{" "}
            <span className="text-primary" aria-hidden="true">
              *
            </span>
          </legend>
          <div className="flex flex-col gap-3">
            {GOALS.map((goal) => {
              const selected = values.goal === goal.id;
              return (
                <label
                  key={goal.id}
                  className={`${radioLabelClassName} justify-start text-start ${
                    selected
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border/70 bg-input/40 text-muted-foreground hover:border-border hover:text-foreground"
                  } ${errors.goal && !selected ? "border-red-400/60" : ""}`}
                >
                  <input
                    type="radio"
                    name="goal"
                    value={goal.id}
                    checked={selected}
                    onChange={() => updateField("goal", goal.id)}
                    className="sr-only"
                  />
                  <RadioDot selected={selected} spaced />
                  <span className="text-[15px] font-medium leading-relaxed text-foreground">
                    {goal.label}
                  </span>
                </label>
              );
            })}
          </div>
          <FieldError id="goal-error" message={errors.goal} />
        </fieldset>

        <div className="flex flex-col gap-3 pt-1">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="magnetic-btn h-14 w-full rounded-xl bg-primary px-6 text-base font-bold text-primary-foreground glow hover:bg-primary/90 disabled:opacity-70 sm:text-lg"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                جاري تسجيل الحجز…
              </>
            ) : (
              "تأكيد الحجز المباشر — 499 جنيه"
            )}
          </Button>
          <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>
              بياناتك بتُستخدم بس لتأكيد حجزك والتواصل معاك. مفيش دفع إلكتروني تلقائي —
              التحويل يدوي على فودافون كاش أو InstaPay.
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}
