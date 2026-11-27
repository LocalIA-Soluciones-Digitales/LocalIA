import { Hero } from "@/components/sections/hero/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { ServicesSection } from "@/components/sections/services/ServicesSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Showreel } from "@/components/sections/showreel/Showreel";
import { CapabilitiesTeaser } from "@/components/sections/CapabilitiesTeaser";
import { FinalCta } from "@/components/sections/FinalCta";
import { ContactSection } from "@/components/contact/ContactSection";
import { buildShowreel } from "@/lib/showreel";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ path: "/" });

/**
 * Home deliberadamente corta: qué hacemos → lo que hemos construido → cómo
 * lo hacemos → contacto. El detalle de cada bloque (servicios a fondo,
 * automatización e IA, proceso, sectores, quiénes somos) vive en su propia
 * página — así no se repite contenido completo dos veces.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <ServicesSection index="01" />
      <FeaturedProjects index="02" limit={3} />
      <Showreel items={buildShowreel()} index="03" />
      <CapabilitiesTeaser index="04" />
      <FinalCta />
      <ContactSection index="05" />
    </>
  );
}
