import type { Metadata } from "next";
import { bebasNeue, instrumentSerif } from "@/lib/fonts";
import "./globals.css";
import { ScrollToTop } from "@/components/layout/scroll-to-top";

const siteUrl = "https://www.joseboscan.cl";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "José Boscán Barbería",
  title: {
    default: "Barbero Profesional - José Boscán | Santiago",
    template: "%s | José Boscán",
  },
  description:
    "Barbero en Providencia, Santiago de Chile. José Boscán ofrece cortes clásicos, fade, degradado y perfilado de barba a pasos de Metro Los Leones.",
  keywords: [
    "barbería en santiago",
    "barbería providencia",
    "barbero en providencia",
    "barbero santiago de chile",
    "corte de pelo hombre santiago",
    "fade santiago",
    "degradado hombre providencia",
    "perfilado de barba santiago",
    "barbería profesional",
    "jose boscan barbero",
  ],
  authors: [{ name: "José Boscán" }],
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: siteUrl,
    siteName: "José Boscán Barbero Profesional",
    title: "Barbero Profesional - José Boscán | Santiago",
    description:
      "Cortes clásicos, fade y barba en Providencia, Santiago. Agenda tu cita con José Boscán en Barbería Suecia.",
    images: [
      {
        url: "/media/sucursal.jpeg",
        alt: "José Boscán Barbero Profesional en Providencia, Santiago",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Barbero Profesional - José Boscán | Santiago",
    description: "Barbería en Providencia: cortes, fade y perfilado de barba.",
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
    "@type": "Barbero",
    name: "José Boscán Barbero Profesional",
    image: `${siteUrl}/media/sucursal.jpeg`,
    url: siteUrl,
    telephone: "+56963120246",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Avenida Los Leones 2592",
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
