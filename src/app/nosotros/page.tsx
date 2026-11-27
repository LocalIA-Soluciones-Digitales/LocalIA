import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { SectorsSection } from "@/components/sections/SectorsSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Reveal } from "@/components/animations/Reveal";
import { PROCESS } from "@/data/process";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sobre LocalIA",
  description:
    "LocalIA Soluciones Digitales: digitalización de empresas desde Bizkaia. Entendemos cómo funciona tu negocio y construimos la tecnología que necesita: webs, software a medida, automatización e IA.",
  path: "/nosotros",
});

export default function NosotrosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nosotros"
        breadcrumbs={[{ name: "Nosotros", path: "/nosotros" }]}
        title={["Construimos tecnología", { text: "que resuelve problemas reales.", className: "serif-accent text-fog-300" }]}
        intro="LocalIA Soluciones Digitales trabaja desde Bizkaia con negocios del País Vasco y, en remoto, de cualquier lugar. Hacemos webs, pero sobre todo hacemos que las cosas funcionen: sistemas conectados, procesos automáticos y herramientas a medida."
      />
      <AboutSection index="01" />
      <SectorsSection index="02" />

      <section aria-labelledby="proceso-teaser-title" className="relative border-t border-white/[0.06] py-24 md:py-32">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionIntro index="03" label="Cómo trabajamos" />
              <h2 id="proceso-teaser-title" className="display mt-6 text-[clamp(2rem,4.6vw,3.6rem)]">
                Siete pasos, de la idea a la producción.
              </h2>
            </div>
          </div>
          <Reveal className="mt-10">
            <ol className="flex flex-wrap gap-x-8 gap-y-4 border-t border-white/[0.08] pt-8 text-sm text-fog-400">
              {PROCESS.map((s) => (
                <li key={s.index} className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-fog-500">{s.index}</span>
                  {s.title}
                </li>
              ))}
            </ol>
            <Link
              href="/proceso"
              className="mt-10 inline-flex items-center gap-1.5 font-medium text-fog-100 underline-offset-4 hover:underline"
            >
              Ver el proceso completo <ArrowRight aria-hidden className="size-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
