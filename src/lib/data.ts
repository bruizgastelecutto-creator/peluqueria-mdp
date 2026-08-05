export const site = {
  name: "Peluquería MDP",
  tagline: "Cortes que marcan tu estilo.",
  city: "Mar del Plata, Buenos Aires",
  address: "Av. Luro 1847, Mar del Plata, Buenos Aires",
  phoneDisplay: "+54 9 223 555-0192",
  whatsappNumber: "5492235550192",
  instagramHandle: "@peluqueria.mdp",
  instagramUrl: "https://instagram.com/peluqueria.mdp",
  email: "hola@peluqueriamdp.com",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Av.+Luro+1847,+Mar+del+Plata,+Buenos+Aires&output=embed",
  mapsLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.+Luro+1847+Mar+del+Plata",
};

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Galería", href: "#galeria" },
  { label: "Opiniones", href: "#opiniones" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Contacto", href: "#contacto" },
];

export type Service = {
  name: string;
  description: string;
  price: string;
  duration: string;
  icon: "scissors" | "fade" | "beard" | "razor" | "combo" | "sparkles";
  featured?: boolean;
};

export const services: Service[] = [
  {
    name: "Corte Clásico",
    description: "Corte tradicional a tijera y máquina, con lavado y styling final.",
    price: "$8.500",
    duration: "35 min",
    icon: "scissors",
  },
  {
    name: "Fade",
    description: "Degradé de precisión — skin, low o high fade, a tu medida.",
    price: "$9.500",
    duration: "40 min",
    icon: "fade",
    featured: true,
  },
  {
    name: "Barba",
    description: "Perfilado, afeitado a navaja caliente e hidratación.",
    price: "$6.000",
    duration: "25 min",
    icon: "beard",
  },
  {
    name: "Perfilado",
    description: "Contorno y definición de línea con navaja de precisión.",
    price: "$3.500",
    duration: "15 min",
    icon: "razor",
  },
  {
    name: "Corte + Barba",
    description: "La combinación completa. Corte, fade y barba en una sesión.",
    price: "$13.500",
    duration: "60 min",
    icon: "combo",
    featured: true,
  },
  {
    name: "Tratamientos Capilares",
    description: "Hidratación profunda, anticaída y limpieza de cuero cabelludo.",
    price: "$7.000",
    duration: "30 min",
    icon: "sparkles",
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&q=80&auto=format&fit=crop",
    alt: "Interior de la barbería, sillones y espejos",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=900&q=80&auto=format&fit=crop",
    alt: "Barbero perfilando la barba de un cliente",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=900&q=80&auto=format&fit=crop",
    alt: "Detalle de un corte en proceso",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1587909209111-5097ee578ec3?w=900&q=80&auto=format&fit=crop",
    alt: "Productos y herramientas de barbería sobre la mesada",
    className: "md:col-span-2",
  },
];

export const workImages = [
  {
    src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&q=80&auto=format&fit=crop",
    alt: "Corte fade con diseño",
    label: "Fade + Diseño",
  },
  {
    src: "https://images.unsplash.com/photo-1567894340315-735d7c361db0?w=800&q=80&auto=format&fit=crop",
    alt: "Fade en proceso con máquina",
    label: "Fade en Proceso",
  },
  {
    src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80&auto=format&fit=crop",
    alt: "Corte y barba combinados",
    label: "Corte + Barba",
  },
  {
    src: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=80&auto=format&fit=crop",
    alt: "Estilo finalizado, look prolijo",
    label: "Estilo Finalizado",
  },
  {
    src: "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=800&q=80&auto=format&fit=crop",
    alt: "Look urbano prolijo de cuerpo completo",
    label: "Look Urbano",
  },
  {
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80&auto=format&fit=crop",
    alt: "Herramientas de precisión: tijeras y máquina",
    label: "Precisión & Detalle",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

// Testimonios ficticios de ejemplo — reemplazar por opiniones reales de clientes.
export const testimonials: Testimonial[] = [
  {
    name: "Martín Sosa",
    role: "Cliente desde 2022",
    quote:
      "El mejor fade que me hicieron en Mar del Plata. Atención impecable y el lugar se siente exclusivo desde que entrás.",
    rating: 5,
  },
  {
    name: "Lucas Fernández",
    role: "Cliente frecuente",
    quote:
      "Voy cada tres semanas y siempre salgo mejor de lo que esperaba. Los detalles en el perfilado son otro nivel.",
    rating: 5,
  },
  {
    name: "Ignacio Bianchi",
    role: "Cliente desde 2023",
    quote:
      "Ambiente premium, buena música y un servicio de barba que no tiene comparación en la ciudad.",
    rating: 5,
  },
  {
    name: "Rodrigo Álvarez",
    role: "Nuevo cliente",
    quote:
      "Pedí turno por WhatsApp y me atendieron al toque. Muy prolijos, recomendable totalmente.",
    rating: 5,
  },
];

export const hours = [
  { day: "Lunes", time: "9:00 – 20:00" },
  { day: "Martes", time: "9:00 – 20:00" },
  { day: "Miércoles", time: "9:00 – 20:00" },
  { day: "Jueves", time: "9:00 – 20:00" },
  { day: "Viernes", time: "9:00 – 21:00" },
  { day: "Sábado", time: "9:00 – 18:00" },
  { day: "Domingo", time: "Cerrado" },
];
