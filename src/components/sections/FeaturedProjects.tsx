import { SectionIntro } from "@/components/ui/SectionIntro";
import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { FEATURED_PROJECTS, MORE_PROJECTS, PROJECTS } from "@/data/projects";

/**
 * `limit`: para la home, muestra solo los primeros N casos destacados y
 * enlaza al resto en /proyectos en vez de repetir el portfolio completo.
 */
export function FeaturedProjects({ index = "02", limit }: { index?: string; limit?: number }) {
  const shown = limit ? FEATURED_PROJECTS.slice(0, limit) : FEATURED_PROJECTS;
  const remaining = PROJECTS.length - shown.length;

  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="relative overflow-x-clip pt-24 md:pt-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionIntro index={index} label="Proyectos" />
            <TextReveal
              id="proyectos-title"
              as="h2"
              lines={["No hablamos de posibilidades.", { text: "Las construimos.", className: "serif-accent text-gradient" }]}
              className="display mt-6 text-[clamp(2.3rem,5.6vw,4.6rem)]"
            />
          </div>
          <Reveal className="self-end lg:col-span-4" delay={0.2}>
            <p className="text-base leading-relaxed text-fog-400 md:text-lg">
              Cada proyecto es un negocio real, con un problema concreto y una solución en producción. Esto es lo que
              hemos construido.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-8 md:mt-12">
        {shown.map((p, i) => (
          <ProjectShowcase key={p.slug} project={p} index={i} total={shown.length} />
        ))}
      </div>

      {limit ? (
        remaining > 0 && (
          <div className="container-x border-t border-white/[0.07] pb-8 pt-16 md:pt-20">
            <div className="flex items-center justify-between gap-6">
              <p className="text-base text-fog-400">Y {remaining} proyecto{remaining === 1 ? "" : "s"} más en el portfolio.</p>
              <Button href="/proyectos" variant="ghost">
                Ver todo el portfolio
              </Button>
            </div>
          </div>
        )
      ) : (
        MORE_PROJECTS.length > 0 && (
          <div className="container-x border-t border-white/[0.07] pb-8 pt-20 md:pt-28">
            <div className="flex items-end justify-between gap-6">
              <h3 className="text-[1.9rem] font-medium tracking-[-0.04em] md:text-[2.6rem]">Más proyectos</h3>
              <Button href="/proyectos" variant="ghost" className="hidden sm:inline-flex">
                Ver todo el portfolio
              </Button>
            </div>
            <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-10">
              {MORE_PROJECTS.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.1}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          </div>
        )
      )}
    </section>
  );
}
