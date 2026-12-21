import type { Metadata } from "next";
import RefugioLagoNatriDemo from "@/components/RefugioLagoNatriDemo";

export const metadata: Metadata = {
  title: "Mi Refugio del Lago Natri · Reserva Directa en Chonchi, Chiloé",
  description:
    "Casa familiar frente al Lago Natri en Chonchi, Chiloé. Hasta 10 huéspedes, 3 habitaciones, kayak de uso libre, juegos para niños y reserva directa online sin comisiones.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RefugioLagoNatriPage() {
  return <RefugioLagoNatriDemo />;
}
