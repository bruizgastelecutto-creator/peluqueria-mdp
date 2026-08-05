import { Clock, MapPin, Navigation } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { hours, site } from "@/lib/data";

export default function HoursLocation() {
  const todayIndex = (new Date().getDay() + 6) % 7;

  return (
    <section id="ubicacion" className="relative bg-ink-soft py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Horarios & Ubicación"
          title="Te esperamos"
          description="Turnos con y sin reserva previa, según disponibilidad del día."
        />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-6">
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-sm border border-cream/10 bg-charcoal/40 p-8">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-gold" strokeWidth={1.5} />
                <h3 className="font-display text-xl text-cream">Horarios</h3>
              </div>
              <ul className="mt-6 divide-y divide-cream/10">
                {hours.map((h, i) => (
                  <li
                    key={h.day}
                    className={`flex items-center justify-between py-3 text-sm ${
                      i === todayIndex ? "text-gold" : "text-cream-dim"
                    }`}
                  >
                    <span className={i === todayIndex ? "font-medium" : ""}>
                      {h.day}
                      {i === todayIndex && (
                        <span className="ml-2 text-[10px] uppercase tracking-wider">
                          Hoy
                        </span>
                      )}
                    </span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-cream-dim/60">
                * Horario de ejemplo, editable según la operatoria real del local.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <div className="h-full overflow-hidden rounded-sm border border-cream/10">
              <div className="relative h-72 w-full sm:h-full sm:min-h-[22rem]">
                <iframe
                  src={site.mapsEmbedSrc}
                  title="Ubicación de Peluquería MDP"
                  className="absolute inset-0 h-full w-full grayscale invert-[0.92] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex flex-col gap-4 border-t border-cream/10 bg-charcoal/40 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                  <p className="text-sm text-cream-dim">{site.address}</p>
                </div>
                <a
                  href={site.mapsLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap eyebrow text-[11px] text-gold hover:text-gold-light"
                >
                  Cómo llegar
                  <Navigation className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
