"use client";

import { Quote, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="opiniones" className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Opiniones"
          title="Lo que dicen nuestros clientes"
          description="Testimonios de ejemplo — reemplazalos por las opiniones reales de tus clientes."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-sm border border-cream/10 bg-charcoal/40 p-7 transition-colors duration-300 hover:border-gold/30">
                <Quote className="h-6 w-6 text-gold/60" strokeWidth={1.5} />
                <div className="mt-4 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-gold text-gold"
                      strokeWidth={0}
                    />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-cream-dim">
                  “{t.quote}”
                </p>
                <div className="mt-6 border-t border-cream/10 pt-4">
                  <p className="font-display text-sm text-cream">{t.name}</p>
                  <p className="mt-0.5 text-xs text-cream-dim/70">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
