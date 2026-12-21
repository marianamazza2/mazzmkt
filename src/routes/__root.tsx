import { createRootRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { Helmet } from "react-helmet-async";
import { SmoothScroll } from "@/components/effects/smooth-scroll";
import { TransitionProvider } from "@/components/transition/transition-context";
import { PageTransition } from "@/components/transition/page-transition";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageCTA } from "@/components/sections/page-cta";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { CookieBanner } from "@/components/ui/cookie-banner";
import { installWhatsappTracking } from "@/lib/analytics";
import { useEffect } from "react";
import { LazyMotion } from "framer-motion";
// Las dos tipografías de lo primero que se ve (titular y texto), pedidas desde el principio
import fuenteTitular from "@fontsource/inter-tight/files/inter-tight-latin-700-normal.woff2?url";
import fuenteTexto from "@fontsource-variable/dm-sans/files/dm-sans-latin-opsz-normal.woff2?url";

const cargarAnimaciones = () => import("@/lib/motion-features").then((r) => r.default);

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  // Las demás páginas se refieren a la empresa con este @id
  "@id": "https://www.mazzmkt.com/#empresa",
  name: "MAZZMKT",
  alternateName: ["MazzMkt", "MazzMkt | Soluciones digitales"],
  url: "https://www.mazzmkt.com",
  logo: "https://www.mazzmkt.com/favicon.png",
  image: "https://www.mazzmkt.com/images/og-image.jpg",
  email: "hola@mazzmkt.com",
  telephone: "+34 672 340 061",
  priceRange: "€€",
  founder: {
    "@type": "Person",
    "@id": "https://www.mazzmkt.com/#mariana",
    name: "Mariana Mazzariello",
    jobTitle: "Fundadora",
  },
  description: "Soluciones digitales en Barcelona: diseño web, branding y desarrollo a medida. Diseñamos marcas y webs con código propio, y automatizamos procesos con IA.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Barcelona",
    addressCountry: "ES",
  },
  areaServed: {
    "@type": "City",
    name: "Barcelona",
  },
  serviceType: [
    "Diseño web a medida",
    "Landing pages",
    "Branding e imagen corporativa",
    "Publicidad en Google e Instagram",
    "Software a medida para empresas",
    "Automatización de procesos",
    "Tiqsi, recepcionista con IA",
  ],
  sameAs: [
    "https://instagram.com/mazzmkt",
    "https://linkedin.com/company/mazzmkt",
    // Ficha de Google (Perfil de Empresa)
    "https://www.google.com/maps?cid=12119492444743001724",
  ],
};

function RootComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // whatsapp_click en todos los enlaces a WhatsApp de la web (solo sale si se aceptaron las cookies)
  useEffect(() => installWhatsappTracking(), []);
  const hidePageCTA = pathname === "/auditor";
  // En Tiqsi, el cierre solo en móvil (en ordenador la página se queda como estaba, sin cierre)
  const pageCTAMobileOnly = pathname === "/productos/recepcionista-ia";
  const bookCallCTA = pathname.startsWith("/servicios/") || pathname.startsWith("/productos/");

  return (
    <>
      <Helmet>
        <link rel="preload" as="font" type="font/woff2" href={fuenteTitular} crossOrigin="" />
        <link rel="preload" as="font" type="font/woff2" href={fuenteTexto} crossOrigin="" />
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
      </Helmet>
      {/* Las animaciones cargan sus funciones aparte, después de pintar: el código inicial pesa menos */}
      <LazyMotion features={cargarAnimaciones}>
      <SmoothScroll>
        <TransitionProvider>
          <Header />
          <main>
            <Outlet />
          </main>
          {!hidePageCTA && <PageCTA
              bookCall={bookCallCTA}
              mobileOnly={pageCTAMobileOnly}
              lines={pageCTAMobileOnly ? ["¿Lo vemos", "funcionando en", "tu negocio?"] : undefined}
            />}
          <Footer />
          <WhatsAppButton />
          <CookieBanner />
          <PageTransition />
        </TransitionProvider>
      </SmoothScroll>
      </LazyMotion>
    </>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
});
