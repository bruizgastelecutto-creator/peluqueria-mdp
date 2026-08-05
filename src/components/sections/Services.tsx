"use client";

import { motion } from "framer-motion";
import {
  Scissors,
  Layers,
  Sparkles as SparklesIcon,
  Zap,
  Users2,
  Droplets,
  ArrowRight,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { services, whatsappUrl, type Service } from "@/lib/data";

const icons: Record<Service["icon"], typeof Scissors> = {
  scissors: Scissors,
  fade: Zap,
  beard: Users2,
  razor: Layers,
  combo: SparklesIcon,
  sparkles: Droplets,
};

export default function Services() {
  return (
    <section id="servicios" className="relative bg-ink-soft py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Servicios"
          title="Un servicio para cada estilo"
          description="Precios de referencia. Cada servicio incluye consulta, lavado y styling final con productos profesionales."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.name} delay={(i % 3) * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className={`group relative h-full overflow-hidden rounded-sm border p-8 transition-colors duration-300 ${
                    service.featured
                      ? "border-gold/40 bg-gradient-to-b from-charcoal to-ink"
                      : "border-cream/10 bg-charcoal/40 hover:border-gold/30"
                  }`}
                >
                  {service.featured && (
                    <span className="eyebrow absolute right-6 top-6 text-[10px] text-gold">
                      Popular
                    </span>
                  )}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-6 font-display text-xl text-cream">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-dim">
                    {service.description}
                  </p>

                  <div className="mt-8 flex items-end justify-between border-t border-cream/10 pt-5">
                    <div>
                      <p className="font-display text-2xl text-gold">
                        {service.price}
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-wider text-cream-dim/70">
                        {service.duration}
                      </p>
                    </div>
                    <a
                      href={whatsappUrl(
                        `Hola! Quiero reservar un turno para ${service.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Reservar ${service.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.3}>
          <p className="mt-10 text-center text-xs text-cream-dim/60">
            * Precios ficticios de referencia — editables según lista real de la barbería.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
