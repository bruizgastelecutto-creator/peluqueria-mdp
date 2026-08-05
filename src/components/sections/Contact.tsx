"use client";

import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import InstagramIcon from "@/components/ui/InstagramIcon";
import { site, whatsappUrl } from "@/lib/data";

export default function Contact() {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      `Hola! Soy ${name || "un cliente"}.`,
      service && `Me interesa: ${service}.`,
      message && `Mensaje: ${message}`,
    ]
      .filter(Boolean)
      .join(" ");
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contacto" className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Contacto"
          title="Reservá tu próximo turno"
          description="Escribinos por WhatsApp, seguinos en Instagram o dejanos tu consulta acá abajo."
        />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-6">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <a
                href={whatsappUrl("Hola! Quiero reservar un turno en Peluquería MDP.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-sm border border-cream/10 bg-charcoal/40 p-6 transition-colors duration-300 hover:border-gold/40"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                  <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="font-display text-base text-cream">WhatsApp</p>
                  <p className="mt-1 text-sm text-cream-dim">{site.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-sm border border-cream/10 bg-charcoal/40 p-6 transition-colors duration-300 hover:border-gold/40"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                  <InstagramIcon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="font-display text-base text-cream">Instagram</p>
                  <p className="mt-1 text-sm text-cream-dim">{site.instagramHandle}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-sm border border-cream/10 bg-charcoal/40 p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                  <Mail className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="font-display text-base text-cream">Email</p>
                  <p className="mt-1 text-sm text-cream-dim">{site.email}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="h-full rounded-sm border border-cream/10 bg-charcoal/40 p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label className="eyebrow text-[11px] text-cream-dim" htmlFor="name">
                    Nombre
                  </label>
                  <input
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="mt-2 w-full border-b border-cream/20 bg-transparent py-2.5 text-sm text-cream outline-none transition-colors focus:border-gold placeholder:text-cream-dim/40"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label className="eyebrow text-[11px] text-cream-dim" htmlFor="service">
                    Servicio de interés
                  </label>
                  <input
                    id="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    placeholder="Ej: Fade + Barba"
                    className="mt-2 w-full border-b border-cream/20 bg-transparent py-2.5 text-sm text-cream outline-none transition-colors focus:border-gold placeholder:text-cream-dim/40"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="eyebrow text-[11px] text-cream-dim" htmlFor="message">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Contanos qué día y horario te queda mejor..."
                    className="mt-2 w-full resize-none border-b border-cream/20 bg-transparent py-2.5 text-sm text-cream outline-none transition-colors focus:border-gold placeholder:text-cream-dim/40"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 eyebrow text-xs text-ink transition-colors duration-300 hover:bg-gold-light"
              >
                Enviar por WhatsApp
                <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <p className="mt-4 text-xs text-cream-dim/60">
                Al enviar, se abrirá WhatsApp con tu mensaje precargado.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
