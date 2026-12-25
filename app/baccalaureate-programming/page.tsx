import type { Metadata } from "next";
import { AuthorityBar } from "@/components/pages/baccalaureate/AuthorityBar";
import { BacCta } from "@/components/pages/baccalaureate/bac-cta";
import { BacFaq } from "@/components/pages/baccalaureate/bac-faq";
import { BacHero } from "@/components/pages/baccalaureate/bac-hero";
import { CourseFeatures } from "@/components/pages/baccalaureate/course-features";
import { InstructorSection } from "@/components/pages/baccalaureate/instructor-section";
import { KeyHighlights } from "@/components/pages/baccalaureate/key-highlights";
import { LocationSection } from "@/components/pages/baccalaureate/location-section";
import { SubjectIntro } from "@/components/pages/baccalaureate/subject-intro";
import { TargetGrades } from "@/components/pages/baccalaureate/target-grades";
import { TeachingMethod } from "@/components/pages/baccalaureate/teaching-method";
import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";

export const metadata: Metadata = {
  title: "مادة البرمجة للبكالوريا | أيمن محمد",
  description:
    "صفحة مخصصة لمساعدة طلاب البكالوريا على فهم مادة البرمجة من الصفر والاستعداد للاختبارات بأسلوب منظم وتطبيق عملي ومتابعة مستمرة.",
  alternates: {
    canonical: "/baccalaureate-programming",
  },
};

export default function BaccalaureateProgrammingPage() {
  return (
    <>
      <Navbar />
      <main dir="rtl" className="relative overflow-hidden text-right">
        <BacHero />

        <AuthorityBar />

        <KeyHighlights />

        <SubjectIntro />

        <TargetGrades />

        <TeachingMethod />

        <CourseFeatures />

        <InstructorSection />

        <LocationSection />

        <BacFaq />

        <BacCta />
      </main>
      <Footer />
    </>
  );
}
