"use client";

import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { bacLocation } from "@/lib/data/baccalaureate";
import { PHONE_NUMBER } from "@/lib/constants";

export function LocationSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="glass rounded-3xl border border-border/60 p-8 sm:p-10"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            مكان الحضور
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {bacLocation.place}
          </h2>
          <p className="mt-3 text-lg font-medium text-primary">{bacLocation.city}</p>
          <p className="mt-3 text-lg font-medium text-primary">{bacLocation.address}</p>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {bacLocation.description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin aria-hidden="true" className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground">مكان واضح ومباشر</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                سيتم تأكيد كل التفاصيل التنظيمية الخاصة بالمكان والمواعيد عند التواصل.
              </p>
            </div>

            <a
              href={`tel:${PHONE_NUMBER}`}
              aria-label={`استفسار مباشر — ${PHONE_NUMBER}`}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-primary/30 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Phone aria-hidden="true" className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground">استفسار مباشر</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                يمكنك أيضًا الاتصال مباشرة لتأكيد الحجز أو السؤال عن أي تفاصيل إضافية.
              </p>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
