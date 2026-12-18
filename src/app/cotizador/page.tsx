import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PricingTable from "@/components/PricingTable";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Cotizador en Línea | Noweb Labs - Sistemas Web, Automatización e IA",
  description:
    "Cotiza tu Bot de WhatsApp con IA, Sistema de Captación, Web B2B, Tienda Online o Automatización Interna en Puerto Montt y todo Chile en 4 simples pasos.",
  alternates: {
    canonical: "https://www.noweb.cl/cotizador",
  },
  openGraph: {
    title: "Cotizador Online | Noweb Labs",
    description:
      "Configura tu proyecto web, tienda online o automatización con IA en 4 pasos y recibe tu propuesta directa por WhatsApp.",
    url: "https://www.noweb.cl/cotizador",
    siteName: "Noweb Labs",
    locale: "es_CL",
    type: "website",
  },
};

export default function CotizadorPage() {
  return (
    <div className="relative min-h-screen bg-[#000000] text-[#FFFFFF] flex flex-col justify-between selection:bg-[#FF005C] selection:text-[#000000]">
      {/* Minimal Header: Original Logo + Back Link (No Menu) */}
      <header className="w-full bg-[#000000] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center group" aria-label="Noweb Labs - Inicio">
            <Image
              src="/logo.png"
              alt="Noweb Labs"
              width={160}
              height={54}
              priority
              className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-white/20 hover:border-[#FF005C] text-xs sm:text-sm font-bold text-[#FFFFFF] transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>Volver al sitio</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 bg-[#FFFFFF]">
        <PricingTable />
      </main>

      <Footer />
    </div>
  );
}
