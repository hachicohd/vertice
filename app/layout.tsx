import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import  "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
  // maximumScale: 1 ha sido removido por instrucciones de accesibilidad
};

export const metadata: Metadata = {
  title: "Vértice Advisory | Dirección Estratégica para Empresas B2B",
  description: "Consultoría estratégica para empresas B2B que necesitan clarificar prioridades, ordenar decisiones y construir una ruta ejecutable de crecimiento.",
  keywords: ["consultoría estratégica", "estrategia empresarial", "dirección empresarial", "consultoría B2B", "planificación estratégica", "crecimiento empresarial"],
  
  openGraph: {
    type: "website",
    locale: "es",
    url: "https://verticeadvisory.demo",
    title: "Vértice Advisory | Dirección Estratégica",
    description: "De la complejidad a la dirección. Estrategia para empresas B2B.",
    siteName: "Vértice Advisory",
    images: [
      {
        url: "/images/vertice/01-estructura-direccion.webp", 
        width: 1200,
        height: 630,
        alt: "Vértice Advisory - Estructura y Dirección",
      },
    ],
  },
  
  twitter: {
    card: "summary_large_image",
    title: "Vértice Advisory | Dirección Estratégica para Empresas B2B",
    description: "No necesitas hacer más. Necesitas saber qué mover primero.",
    images: ["/images/vertice/01-estructura-direccion.webp"], 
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-carbon text-warm-white overflow-x-hidden selection:bg-main-red/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}