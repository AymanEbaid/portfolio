import Link from "next/link";

export function AiCourseFooter() {
  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-base font-bold tracking-tight"
          dir="ltr"
          aria-label="العودة إلى الموقع الرئيسي لـ Ayman Mohamed"
        >
          <span className="text-foreground">Ayman</span>
          <span className="text-primary"> Mohamed</span>
        </Link>

        <p className="font-mono text-xs text-muted-foreground" dir="ltr">
          ayman mohamed.tech
        </p>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
