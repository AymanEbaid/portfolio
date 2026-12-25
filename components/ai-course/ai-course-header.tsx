"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "./scroll-to-section";

export function AiCourseHeader() {
  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-b border-border/50">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="العودة إلى الموقع الرئيسي لـ Ayman Mohamed"
        >
          <span className="text-lg font-bold tracking-tight sm:text-xl" dir="ltr">
            <span className="text-foreground">Ayman</span>
            <span className="text-primary"> Mohamed</span>
          </span>
          <span className="hidden h-5 w-px bg-border sm:block" aria-hidden="true" />
          <span className="hidden rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary sm:inline-block">
            كورس AI
          </span>
        </Link>

        <Button
          asChild
          className="magnetic-btn h-11 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground glow hover:bg-primary/90 sm:px-5"
        >
          <a
            href="#booking"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection("booking");
            }}
          >
            احجز مكانك
            <ArrowLeft className="size-4" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </header>
  );
}
