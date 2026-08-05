import Image from "next/image";
import { Award, Users, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const points = [
  {
    icon: Award,
    title: "+12 años de trayectoria",
    text: "Formados en las mejores academias de barbería clásica y moderna.",
  },
  {
    icon: Users,
    title: "Atención personalizada",
    text: "Cada corte empieza con una charla: entendemos tu estilo antes de tocar la tijera.",
  },
  {
    icon: Sparkles,
    title: "Productos premium",
    text: "Trabajamos solo con líneas profesionales para un acabado impecable.",
  },
];

export default function About() {
  return (
    <section id="nosotros" className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1512690459411-b9245aed614b?w=1000&q=80&auto=format&fit=crop"
                alt="Sillón de barbero vintage en Peluquería MDP"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/20" />
            </div>
            <div className="absolute -bottom-8 -right-6 hidden w-48 rounded-sm border border-gold/20 bg-ink/95 p-6 backdrop-blur sm:block">
              <p className="font-display text-4xl text-gold">2013</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-cream-dim">
                Desde el primer sillón
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Sobre Nosotros"
            title="Una tradición de barbería, con estándar de estudio."
            align="left"
          />

          <Reveal delay={0.2}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-cream-dim">
              <p>
                Peluquería MDP nació en 2013 en el corazón de Mar del Plata, de la
                mano de un grupo de barberos que soñaba con un espacio donde la
                técnica clásica conviviera con las tendencias actuales. Lo que
                empezó como un sillón y una tijera se convirtió en un estudio de
                barbería de referencia en la ciudad.
              </p>
              <p>
                Hoy seguimos con la misma filosofía: cada cliente recibe tiempo,
                escucha y un servicio hecho a medida. No trabajamos en serie —
                trabajamos con vos, tu forma de cara, tu rutina y tu estilo de
                vida.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {points.map((point, i) => (
              <Reveal key={point.title} delay={0.25 + i * 0.08}>
                <div className="border-t border-gold/20 pt-4">
                  <point.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
                  <h3 className="mt-3 font-display text-sm text-cream">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-dim">
                    {point.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
