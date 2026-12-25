import type { Metadata } from "next";
import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";
import { MentorshipCta } from "@/components/pages/mentorship/mentorship-cta";
import { MentorshipFaq } from "@/components/pages/mentorship/mentorship-faq";
import { MentorshipHero } from "@/components/pages/mentorship/mentorship-hero";
import { LearningRoadmap } from "@/components/pages/mentorship/learning-roadmap";
import { ProgramAbout } from "@/components/pages/mentorship/program-about";
import { Technologies } from "@/components/pages/mentorship/technologies";
import { WhyLearn } from "@/components/pages/mentorship/why-learn";

export const metadata: Metadata = {
  title: "Full Stack Mentorship | Ayman Mohamed",
  description:
    "Private full stack mentorship focused on practical learning, code reviews, real-world projects, and career-ready growth.",
  alternates: {
    canonical: "/fullstack-mentorship",
  },
};

export default function FullStackMentorshipPage() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden">
        <MentorshipHero />
        <ProgramAbout />
        <Technologies />
        <WhyLearn />
        <LearningRoadmap />
        <MentorshipFaq />
        <MentorshipCta />
      </main>
      <Footer />
    </>
  );
}
