import { motion } from "framer-motion";
import { SectionHeading } from "@/components/sections/section-heading";
import { ProductSpotlight } from "@/components/product/product-spotlight";

// Home · 02 Inteligencia artificial.
// Escritorio: bloque blanco (el único de la home) solo para nuestro producto, con su tarjeta en negro.
// Móvil: sin caja dentro de caja; titular sobre el negro y una sola tarjeta oscura con borde fino.
export function AiAgents() {
  return (
    <section className="bg-dark py-16 border-t border-light/10 md:border-t-0 md:py-12">
      <div className="container mx-auto px-5 md:hidden">
        <SectionHeading
          number="04"
          hideNumberOnMobile
          label="Inteligencia artificial"
          title="Un recepcionista que no duerme."
          className="mb-6"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <ProductSpotlight onLight className="border border-light/13" />
        </motion.div>
      </div>

      <div className="container mx-auto hidden md:block md:px-6">
        <div className="relative overflow-hidden rounded-sm bg-light text-dark">
          <div className="relative px-5 py-8 md:p-14 lg:p-20 grid gap-7 md:gap-10 xl:grid-cols-[1.2fr_1fr] xl:gap-16 xl:items-center">
            <SectionHeading
              onLight
              duplicate
              number="04"
              label="Inteligencia artificial"
              title={
                <>
                  Un recepcionista <br className="hidden xl:inline" />
                  que no duerme. <br className="hidden xl:inline" />
                </>
              }
              titleSize="text-section-title xl:text-subsection-title"
              className=""
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <ProductSpotlight onLight duplicate />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
