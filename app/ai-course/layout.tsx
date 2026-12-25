import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const description =
  "كورس تطبيقي مباشر (LIVE) لبناء ونشر أول موقع بورتفوليو ليك بالـ AI مع أيمن محمد — 4 جلسات لايف، مشروع بورتفوليو حقيقي أونلاين، وجروب دعم مستمر حتى بعد الكورس.";

export const metadata: Metadata = {
  title: "كورس AI: ابني وانشر أول موقع بورتفوليو ليك | أيمن محمد",
  description,
  keywords: [
    "كورس AI",
    "بورتفوليو",
    "v0",
    "الذكاء الاصطناعي",
    "كورس لايف",
    "Vercel",
    "GitHub",
    "أيمن محمد",
  ],
  alternates: { canonical: "/ai-course" },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: "https://aymanmohamed.dev/ai-course",
    title: "كورس AI: ابني وانشر أول موقع بورتفوليو ليك",
    description,
    siteName: "ayman mohamed.tech",
  },
  twitter: {
    card: "summary_large_image",
    title: "كورس AI: ابني وانشر أول موقع بورتفوليو ليك",
    description,
  },
};

export default function AiCourseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      lang="ar"
      dir="rtl"
      className={`${arabic.variable} min-h-screen bg-background text-foreground`}
      style={{ fontFamily: "var(--font-arabic), var(--font-sans), system-ui, sans-serif" }}
    >
      {children}
    </div>
  );
}
