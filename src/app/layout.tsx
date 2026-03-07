import type { Metadata } from "next";
import { bebasNeue, instrumentSerif } from "@/lib/fonts";
import "./globals.css";
import { ScrollToTop } from "@/components/layout/scroll-to-top";

const siteUrl = "https://www.joseboscan.cl";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "José Boscán Barbería",
  title: {
    default: "Barbería en Providencia, Santiago | José Boscán Barbería",
    template: "%s | José Boscán",
  },
  description:
    "Barbería en Providencia, Santiago de Chile. José Boscán ofrece cortes clásicos, fade, degradado y perfilado de barba a pasos de Metro Los Leones.",
  keywords: [
    "barbería en santiago",
    "barbería providencia",
    "barbero en providencia",
    "barbero santiago de chile",
    "corte de pelo hombre santiago",
    "fade santiago",
    "degradado hombre providencia",
    "perfilado de barba santiago",
    "barbería metro los leones",
    "jose boscan barbería",
  ],
  authors: [{ name: "José Boscán" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: siteUrl,
    siteName: "José Boscán Barbería",
    title: "Barbería en Providencia, Santiago | José Boscán Barbería",
    description:
      "Cortes clásicos, fade y barba en Providencia, Santiago. Agenda tu cita con José Boscán en Barbería Suecia.",
    images: [
      {
        url: "/media/sucursal.jpeg",
        alt: "José Boscán Barbería en Providencia, Santiago",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Barbería en Providencia, Santiago | José Boscán",
    description:
      "Barbería en Providencia: cortes, fade y perfilado de barba a pasos de Metro Los Leones.",
    images: ["/media/sucursal.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: "José Boscán Barbería",
    image: `${siteUrl}/media/sucursal.jpeg`,
    url: siteUrl,
    telephone: "+56956161898",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nueva Providencia 2327, Local 9 y Local 15",
      addressLocality: "Providencia",
      addressRegion: "Región Metropolitana",
      addressCountry: "CL",
    },
    areaServed: ["Providencia", "Santiago", "Las Condes", "Ñuñoa"],
    sameAs: ["https://www.instagram.com/donjoseb/"],
  };

  return (
    <html
      lang="es"
      className={`${bebasNeue.variable} ${instrumentSerif.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
