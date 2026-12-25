import { AiCourseFooter } from "@/components/ai-course/ai-course-footer";
import { AiCourseHeader } from "@/components/ai-course/ai-course-header";
import { AiCourseHero } from "@/components/ai-course/ai-course-hero";
import { Audience } from "@/components/ai-course/audience";
import { BookingSection } from "@/components/ai-course/booking-section";
import { Curriculum } from "@/components/ai-course/curriculum";
import { Faq } from "@/components/ai-course/faq";
import { FinalCta } from "@/components/ai-course/final-cta";
import { PortfolioPreview } from "@/components/ai-course/portfolio-preview";
import { ToolsSection } from "@/components/ai-course/tools";
import { WhyDifferent } from "@/components/ai-course/why-different";

export default function AiCoursePage() {
  return (
    <>
      <AiCourseHeader />
      <main className="relative">
        <AiCourseHero />
        <WhyDifferent />
        <PortfolioPreview />
        <Curriculum />
        <ToolsSection />
        <Audience />
        <BookingSection />
        <Faq />
        <FinalCta />
      </main>
      <AiCourseFooter />
    </>
  );
}
