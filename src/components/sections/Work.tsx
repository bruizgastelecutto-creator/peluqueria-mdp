"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { workImages } from "@/lib/data";

export default function Work() {
  return (
    <section className="relative bg-ink-soft py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Nuestro Trabajo"
          title="Estilos que hablan por sí solos"
          description="Una muestra de los cortes que definen a Peluquería MDP."
        />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {workImages.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-sm"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-90" />
                <span className="absolute bottom-3 left-3 right-3 text-[11px] uppercase tracking-wider text-cream">
                  {img.label}
                </span>
                <div className="absolute inset-0 ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:ring-gold/40" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
