export const WHATSAPP_URL = "https://wa.me/201228805144";
export const PHONE_NUMBER = "+201228805144";
export const EMAIL = "ayman.mohamed.ebaid@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/aymanmohamed-tech/";
export const GITHUB_URL = "https://github.com/AymanEbaid";
export const FACEBOOK_URL = "https://www.facebook.com/AymanMohamed.Tech/";
export const INSTAGRAM_URL = "https://www.instagram.com/AymanMohamed.Tech/";

export const PRIMARY_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
] as const;

export const TEACHING_LINKS = [
  {
    href: "/fullstack-mentorship",
    label: "Full Stack Mentorship",
    description: "1-on-1 mentorship focused on real projects, code reviews, and career growth.",
    comingSoon: false,
  },
  {
    href: "/baccalaureate-programming",
    label: "Baccalaureate Programming",
    description: "Programming course for Egyptian Baccalaureate students with practical lessons and exam-focused guidance.",
    comingSoon: false,
  },
] as const;

export const FOOTER_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
] as const;

export const ABOUT_STATS = [
  { value: "3+", label: "Years Building Web Applications" },
  { value: "25+", label: "Projects Delivered" },
  { value: "120+", label: "Students  Mentored" },
] as const;

export const ABOUT_TECH_STACK = [
  "Laravel",
  "React",
  "Next.js",
  "TypeScript",
  "MySQL",
] as const;

export const ABOUT_BIO =
  "I'm Ayman Mohamed, a Full-Stack Developer specializing in Laravel and React. I help startups and businesses build scalable web applications while mentoring aspiring developers through practical, project-based learning. My focus is delivering maintainable software that solves real business problems—not just writing code.";
export const MENTORSHIP_PREVIEW_FEATURES = [
  {
    title: "Real-World Projects",
    description: "Learn by building production-style apps instead of staying stuck in theory.",
  },
  {
    title: "1-on-1 Code Reviews",
    description: "Get direct feedback on your code, structure, and technical decisions.",
  },
  {
    title: "Interview & Career Preparation",
    description: "Move with more clarity toward freelance work, internships, or your first role.",
  },
  {
    title: "Clear Learning Roadmap",
    description: "Follow a structured path from fundamentals to job-ready full stack skills.",
  },
] as const;

export const MENTORSHIP_PREVIEW_AUDIENCE = [
  "Junior developers",
  "Computer science students",
  "Ambitious freelancers",
  "Career switchers"
] as const;
