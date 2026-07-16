import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { AboutMe } from "@/components/sections/about-me";
import { Services } from "@/components/sections/services";
import { MentorshipPreview } from "@/components/sections/mentorship-preview";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <AboutMe />
      <Services />
      <MentorshipPreview />
      <Process />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
