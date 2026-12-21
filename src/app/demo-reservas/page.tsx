import type { Metadata } from "next";
import DemoReservasApp from "@/components/DemoReservasApp";

export const metadata: Metadata = {
  title: "Demo Sistema de Reservas para Refugios y Cabañas | Noweb Labs",
  description:
    "Prueba en vivo nuestro sistema minimalista de reservas directas con pago online (Webpay / Mercado Pago), confirmación a WhatsApp y panel de administración con usuario y contraseña.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DemoReservasPage() {
  return <DemoReservasApp />;
}
