import { Reveal } from "@/components/animations/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Project } from "@/data/projects";

/** Demos funcionales: cómo sería la solución para un tipo de negocio, con marca y datos de ejemplo. */
export function DemoProjects({ projects, headingLevel = "h2" }: { projects: Project[]; headingLevel?: "h2" | "h3" }) {
  if (projects.length === 0) return null;
  const Heading = headingLevel;
  return (
    <section aria-labelledby="demos-sector" className="container-x border-t border-white/[0.07] pb-8 pt-20 md:pt-28">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <Heading id="demos-sector" className="text-[1.9rem] font-medium tracking-[-0.04em] text-white md:text-[2.6rem] lg:col-span-7">
          Demos para tu sector
        </Heading>
        <p className="max-w-md text-sm leading-relaxed text-fog-400 lg:col-span-5">
          Webs completas y funcionales, con marca y datos de ejemplo, para que veas cómo sería la solución en un negocio
          como el tuyo antes de empezar.
        </p>
      </div>
      <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-10">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.1}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
