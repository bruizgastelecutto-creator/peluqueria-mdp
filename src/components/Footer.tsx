import { Scissors, MessageCircle, MapPin } from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";
import { navLinks, site, whatsappUrl } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-gold/10 bg-ink">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <a href="#inicio" className="flex items-center gap-2">
              <Scissors className="h-5 w-5 text-gold" strokeWidth={1.5} />
              <span className="font-display text-xl text-cream">
                Peluquería <span className="text-gold">MDP</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-dim">
              Barbería premium en {site.city}. Cortes que marcan tu estilo,
              atención personalizada y la calidad que tu imagen merece.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors hover:bg-gold hover:text-ink"
              >
                <InstagramIcon className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={whatsappUrl("Hola! Quiero consultar por un turno en Peluquería MDP.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors hover:bg-gold hover:text-ink"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="eyebrow text-xs text-gold">Navegación</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream-dim transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-xs text-gold">Contacto</h3>
            <ul className="mt-5 space-y-3 text-sm text-cream-dim">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
                <span>{site.address}</span>
              </li>
              <li>{site.phoneDisplay}</li>
              <li>{site.email}</li>
              <li>{site.instagramHandle}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gold/10 pt-8 text-xs text-cream-dim/70 sm:flex-row">
          <p>© {new Date().getFullYear()} Peluquería MDP. Todos los derechos reservados.</p>
          <p>
            Proyecto demostrativo de{" "}
            <span className="text-gold">Nexora Studio</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
