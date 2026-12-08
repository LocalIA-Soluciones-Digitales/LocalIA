import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Las imágenes de /public ya salen optimizadas de scripts/optimize-media.mjs.
    // Servirlas tal cual evita depender de la cuota de optimización de Vercel:
    // al agotarse, /_next/image responde 402 y las imágenes salen rotas.
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  // Slugs antiguos (enlaces ya compartidos o indexados) → slugs actuales.
  async redirects() {
    return [
      ["palomita-bar", "demo-bar-de-cocteles"],
      ["reformas-integrales-martin", "demo-reformas-integrales"],
      ["amway-barakaldo", "nutri-yuly"],
      ["plataforma-hosteleria", "demo-bar-de-cocteles"],
      ["reformas-integrales", "demo-reformas-integrales"],
    ].map(([from, to]) => ({ source: `/proyectos/${from}`, destination: `/proyectos/${to}`, permanent: true }));
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/projects/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
