"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { whatsappUrl } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink"
    >
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1920&q=80&auto=format&fit=crop"
          alt="Barbero realizando un corte de precisión en Peluquería MDP"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/30 to-ink/70" />
        <div className="bg-noise absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 lg:px-10">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="eyebrow inline-block text-xs sm:text-sm text-gold"
        >
          Barbería Premium · Mar del Plata
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-6xl md:text-7xl"
        >
          Cortes que <span className="text-gradient-gold italic">marcan</span>{" "}
          tu estilo.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 max-w-lg text-base leading-relaxed text-cream-dim sm:text-lg"
        >
          Precisión, tradición y atención personalizada en cada visita.
          Descubrí la experiencia de una barbería pensada para quienes no
          negocian su imagen.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <a
            href={whatsappUrl("Hola! Quiero reservar un turno en Peluquería MDP.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 eyebrow text-xs text-ink transition-all duration-300 hover:bg-gold-light"
          >
            Reservar turno
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 px-8 py-4 eyebrow text-xs text-cream transition-all duration-300 hover:border-gold hover:text-gold"
          >
            Ver servicios
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 flex items-center gap-10 border-t border-cream/10 pt-8 sm:mt-24"
        >
          {[
            ["+12", "años de experiencia"],
            ["4.9★", "calificación promedio"],
            ["+3.000", "cortes realizados"],
          ].map(([stat, label]) => (
            <div key={label}>
              <p className="font-display text-2xl text-gold sm:text-3xl">{stat}</p>
              <p className="mt-1 max-w-[8rem] text-[11px] uppercase tracking-wider text-cream-dim">
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#nosotros"
        aria-label="Desplazarse hacia abajo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { duration: 1, delay: 1.2 }, y: { duration: 1.8, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-gold/80"
      >
        <ArrowDown className="h-5 w-5" strokeWidth={1.5} />
      </motion.a>
    </section>
  );
}
