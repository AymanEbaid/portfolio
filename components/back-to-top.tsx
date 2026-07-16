"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;

      const percent = (scrollTop / height) * 100;
      setProgress(percent);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        progress > 5
          ? "opacity-100 scale-100"
          : "opacity-0 scale-90 pointer-events-none"
      }`}
    >
      <div
        className="flex h-14 w-14 items-center justify-center rounded-full p-[3px]"
        style={{
          background: `conic-gradient(var(--primary) ${progress}%, rgba(148,163,184,.2) ${progress}%)`,
        }}
      >
        <div className="flex h-full w-full items-center justify-center rounded-full bg-background">
          <ArrowUp className="h-5 w-5 text-primary" />
        </div>
      </div>
    </button>
  );
}