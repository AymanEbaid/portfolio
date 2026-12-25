import { FolderKanban, Lock, Mail, Sparkles, UserRound } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

function HeroWireframe() {
  return (
    <div className="flex h-full items-center gap-4">
      <div className="flex flex-1 flex-col gap-2">
        <div className="h-4 w-20 rounded-full border border-emerald-400/40 bg-emerald-400/10" />
        <div className="h-3 w-11/12 rounded-full bg-foreground/80" />
        <div className="h-3 w-2/3 rounded-full bg-foreground/35" />
        <div className="flex gap-2 pt-1.5">
          <div className="h-5 w-16 rounded-md bg-primary/80" />
          <div className="h-5 w-16 rounded-md border border-border bg-secondary/60" />
        </div>
      </div>
      <div className="h-16 w-16 shrink-0 rounded-full border-2 border-primary/50 bg-primary/20" />
    </div>
  );
}

const projectThumbnails = [
  "from-primary/70 to-primary/10",
  "from-primary/45 to-secondary",
  "from-primary/25 to-background",
];

function ProjectsWireframe() {
  return (
    <div className="grid h-full grid-cols-3 items-center gap-2.5">
      {projectThumbnails.map((gradient) => (
        <div
          key={gradient}
          className="flex h-full flex-col gap-1.5 rounded-lg border border-border/50 bg-card/60 p-2"
        >
          <div className={`flex-1 rounded-md bg-linear-to-br ${gradient}`} />
          <div className="h-1.5 w-3/4 rounded-full bg-muted" />
          <div className="h-1.5 w-1/2 rounded-full bg-muted/60" />
        </div>
      ))}
    </div>
  );
}

const skills = ["React", "Next.js", "TypeScript", "Tailwind"];

function AboutSkillsWireframe() {
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <div className="flex flex-col gap-1.5">
        <div className="h-2.5 w-1/3 rounded-full bg-foreground/70" />
        <div className="h-2 w-full rounded-full bg-muted" />
        <div className="h-2 w-5/6 rounded-full bg-muted" />
      </div>
      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function ContactWireframe() {
  return (
    <div className="flex h-full flex-col justify-center gap-2.5">
      <div className="grid grid-cols-2 gap-2">
        <div className="h-7 rounded-md border border-border/60 bg-input/60" />
        <div className="h-7 rounded-md border border-border/60 bg-input/60" />
      </div>
      <div className="h-10 rounded-md border border-border/60 bg-input/60" />
      <div className="h-7 w-28 self-end rounded-md bg-primary/80" />
    </div>
  );
}

const portfolioSections = [
  {
    title: "واجهة تعريفية قوية",
    tag: "Hero",
    icon: UserRound,
    preview: <HeroWireframe />,
  },
  {
    title: "عرض المشاريع والأعمال",
    tag: "Projects",
    icon: FolderKanban,
    preview: <ProjectsWireframe />,
  },
  {
    title: "المهارات والنبذة",
    tag: "About & Skills",
    icon: Sparkles,
    preview: <AboutSkillsWireframe />,
  },
  {
    title: "تواصل مباشر",
    tag: "Contact",
    icon: Mail,
    preview: <ContactWireframe />,
  },
];

export function PortfolioPreview() {
  return (
    <section id="project" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The practical project"
          title="هتطلع بموقع Portfolio جاهز للنشر."
          description="مش تمرين على الورق — هتبني أقسام موقعك الحقيقية خطوة بخطوة، وتخرج بيه أونلاين برابط تقدر تحطه في البايو أو تبعته لأي حد."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioSections.map((section, index) => {
            const Icon = section.icon;
            return (
              <Reveal key={section.tag} delay={index * 0.07} className="h-full">
                <article className="glass flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-300 hover:border-primary/40">
                  <div
                    aria-hidden="true"
                    className="h-36 border-b border-border/50 bg-background/60 p-4"
                  >
                    {section.preview}
                  </div>
                  <div className="flex items-center justify-between gap-2 p-4">
                    <h3 className="flex items-center gap-2 text-[15px] font-bold text-foreground">
                      <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                      {section.title}
                    </h3>
                    <span className="shrink-0 rounded-md border border-border/70 bg-secondary/60 px-2 py-0.5 font-mono text-[11px] text-primary">
                      {section.tag}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-5 flex items-center justify-center gap-2.5 rounded-2xl border border-border/50 bg-card/40 px-4 py-3 font-mono text-xs text-muted-foreground sm:text-sm">
            <Lock className="size-4 shrink-0 text-emerald-400" aria-hidden="true" />
            <span dir="ltr">https://your-name.vercel.app</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
