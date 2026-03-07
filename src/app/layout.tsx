import type { Metadata } from "next";
import { bebasNeue, instrumentSerif } from "@/lib/fonts";
import "./globals.css";
import { ScrollToTop } from "@/components/layout/scroll-to-top";

export const metadata: Metadata = {
  metadataBase: new URL("https://joseboscanbarber.com"),
  title: {
    default: "José Boscán — Barbero",
    template: "%s | José Boscán",
  },
  description:
    "José Boscán, barbero especializado en cortes clásicos, fades y perfilado de barba. Agenda tu cita y revisa su trabajo.",
  keywords: ["barbero", "corte de pelo", "fade", "barba", "estilo masculino"],
  authors: [{ name: "José Boscán" }],
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "https://joseboscanbarber.com",
    siteName: "José Boscán",
    title: "José Boscán — Barbero",
    description:
      "José Boscán, barbero especializado en cortes clásicos, fades y perfilado de barba.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "José Boscán barbero",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "José Boscán — Barbero",
    description:
      "José Boscán, barbero especializado en cortes clásicos, fades y perfilado de barba.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${bebasNeue.variable} ${instrumentSerif.variable}`}
    >
      <body className="antialiased">
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
