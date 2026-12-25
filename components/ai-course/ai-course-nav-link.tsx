"use client";

import Link from "next/link";
import { IBM_Plex_Sans_Arabic } from "next/font/google";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["500"],
  display: "swap",
});

type AiCourseNavLinkProps = {
  variant?: "desktop" | "mobile";
  onClick?: () => void;
};

export function AiCourseNavLink({ variant = "desktop", onClick }: AiCourseNavLinkProps) {
  const className =
    variant === "desktop"
      ? "rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-sm font-medium text-primary transition-colors duration-200 hover:bg-primary/20"
      : "inline-flex w-fit items-center rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-base font-medium text-primary transition-colors hover:bg-primary/20";

  return (
    <Link
      href="/ai-course"
      dir="rtl"
      onClick={onClick}
      className={`${arabic.className} ${className}`}
    >
      كورس AI
    </Link>
  );
}
