import { Sparkles, Workflow } from "lucide-react";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";

const CARDS = [
  {
    icon: Workflow,
    tone: "cyan" as const,
    title: "Automatización",
    text: "Conectamos tus herramientas y eliminamos las tareas que hoy haces a mano: copiar datos, avisar, revisar, actualizar.",
  },
  {
    icon: Sparkles,
    tone: "violet" as const,
    title: "Inteligencia artificial",
    text: "Asistentes, clasificación de mensajes, extracción de datos de documentos o cualificación de contactos, conectados a tu negocio.",
  },
];

const ICON_TONE = { cyan: "border-cyan/40 bg-cyan/10 text-cyan", violet: "border-violet/40 bg-violet/10 text-violet" };

/** Versión compacta, para la home, de lo que /servicios desarrolla en detalle. */
export function CapabilitiesTeaser({ index = "04" }: { index?: string }) {
  return (
    <section aria-labelledby="capacidades-title" className="relative border-t border-white/[0.06] py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionIntro index={index} label="Automatización e IA" tone="cyan" />
            <TextReveal
              id="capacidades-title"
              as="h2"
              lines={["Tu negocio funcionando", { text: "sin tareas repetitivas.", className: "serif-accent text-fog-300" }]}
              className="display mt-6 text-[clamp(2.2rem,5vw,4rem)]"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t border-white/[0.08] pt-10 sm:grid-cols-2 md:mt-16">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <span className={`grid size-11 place-items-center rounded-xl border ${ICON_TONE[c.tone]}`}>
                <c.icon aria-hidden className="size-5" strokeWidth={1.6} />
              </span>
              <h3 className="mt-4 text-xl font-medium tracking-[-0.03em] text-white">{c.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-fog-400">{c.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-10">
          <Button href="/servicios" variant="ghost">
            Ver automatización e IA en detalle
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
