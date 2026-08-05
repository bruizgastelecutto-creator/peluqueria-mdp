import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Oswald } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://peluqueria-mdp.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Peluquería MDP | Barbería Premium",
  description:
    "Peluquería MDP — barbería premium. Cortes que marcan tu estilo. Fades, cortes clásicos, barba y tratamientos capilares con atención personalizada. Reservá tu turno.",
  keywords: [
    "barbería",
    "peluquería",
    "corte de pelo",
    "fade",
    "barba",
    "barbería premium",
    "Peluquería MDP",
  ],
  authors: [{ name: "Peluquería MDP" }],
  openGraph: {
    title: "Peluquería MDP | Barbería Premium",
    description:
      "Cortes que marcan tu estilo. Barbería premium con atención personalizada, fades, cortes clásicos, barba y tratamientos capilares.",
    url: siteUrl,
    siteName: "Peluquería MDP",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1200&q=80&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Peluquería MDP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peluquería MDP | Barbería Premium",
    description: "Cortes que marcan tu estilo.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${inter.variable} ${oswald.variable} scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-ink text-cream antialiased selection:bg-gold selection:text-ink">
        {children}
      </body>
    </html>
  );
}
