"use client";

import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";
import { scrollToSection } from "./scroll-to-section";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div aria-hidden="true" className="absolute inset-0 bg-radial-gradient" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass relative mx-auto max-w-3xl overflow-hidden rounded-3xl p-8 text-center sm:p-12">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/70 to-transparent"
            />

            <h2 className="text-2xl font-bold leading-[1.45] tracking-tight text-foreground text-balance sm:text-3xl md:text-4xl">
              جاهز تبني أول موقع ليك لايف؟
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              خطوتين بس: املأ نموذج الحجز، حوّل 499 جنيه، وابعت التأكيد على واتساب وهنأكد
              مكانك معاك.
            </p>

            <Button
              asChild
              size="lg"
              className="magnetic-btn mt-8 h-14 w-full rounded-xl bg-primary px-8 text-base font-bold text-primary-foreground glow hover:bg-primary/90 sm:w-auto sm:text-lg"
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
