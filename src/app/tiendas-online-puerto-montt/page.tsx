import type { Metadata } from "next";
import ServiceLandingTemplate from "@/components/ServiceLandingTemplate";

export const metadata: Metadata = {
  title: "Tiendas Online y E-commerce en Puerto Montt con Webpay | Noweb Labs",
  description:
    "Desarrollo de tiendas online rápidas en Next.js y catálogos B2B en Puerto Montt y Chile. Integración con Webpay Plus y Mercado Pago, autoadministrables y pago único.",
  alternates: {
    canonical: "https://www.noweb.cl/tiendas-online-puerto-montt",
  },
  openGraph: {
    title: "Tiendas Online con Webpay en Puerto Montt | Noweb Labs",
    description:
      "Vende 24/7 con una tienda online rápida, autoadministrable e integrada con Webpay y Mercado Pago.",
    url: "https://www.noweb.cl/tiendas-online-puerto-montt",
    siteName: "Noweb Labs",
    locale: "es_CL",
    type: "website",
  },
};

export default function TiendasOnlinePuertoMonttPage() {
  return (
    <ServiceLandingTemplate
      slug="tiendas-online-puerto-montt"
      badge="E-commerce & Catálogos B2B · Webpay y Mercado Pago"
      titleLine1="TIENDAS ONLINE"
      titleLine2="CON WEBPAY 24/7."
      subtitle="Desarrollamos tiendas online y catálogos B2B autoadministrables de alta velocidad en Next.js y React, integrados con Webpay Plus y Mercado Pago para que vendas todo el año."
      whatsappMessage="¡Hola Noweb Labs! Quiero cotizar una Tienda Online o Catálogo B2B con integración de pagos."
      serviceName="Tiendas Online y E-commerce en Puerto Montt"
      serviceDescription="Desarrollo de tiendas online e-commerce y catálogos B2B autoadministrables en Next.js con integración Webpay Plus y Mercado Pago en Puerto Montt y todo Chile."
      highlights={[
        {
          title: "Integración con Webpay Plus y Mercado Pago",
          desc: "Acepta tarjetas de débito, crédito y transferencias de forma automática y segura las 24 horas.",
        },
        {
          title: "Panel autoadministrable de productos y stock",
          desc: "Sube fotos, edita precios, crea categorías y gestiona pedidos desde tu computador o celular con capacitación incluida.",
        },
        {
          title: "Velocidad extrema en celulares",
          desc: "Construida con código moderno en Next.js / React para evitar carritos abandonados por cargas lentas.",
        },
        {
          title: "Pago único de desarrollo sin arriendos de plataforma",
          desc: "Tu tienda es tuya: incluye dominio y hosting el primer año, certificado SSL y garantía técnica.",
        },
      ]}
      industries={[
        "Distribuidoras y Mayoristas B2B",
        "Ferreterías y Materiales de Construcción",
        "Tiendas de Ropa, Calzado y Accesorios",
        "Productos Gourmet y Emprendimientos del Sur",
        "Repuestos, Equipamiento Técnico e Industrial",
        "Cosmética, Salud y Bienestar",
      ]}
      faqs={[
        {
          q: "¿Cobran comisión mensual por cada venta?",
          a: "No. En Noweb Labs no cobramos comisiones por venta ni arriendos mensuales por la tienda. Solo pagas las comisiones estándar de la pasarela de pago que elijas (Transbank Webpay o Mercado Pago).",
        },
        {
          q: "¿Puedo gestionar productos, fotos y precios yo mismo?",
          a: "Sí. Entregamos un panel autoadministrable intuitivo y te capacitamos al finalizar el proyecto para que gestiones tu catálogo con total autonomía.",
        },
        {
          q: "¿Puedo integrar mi tienda con WhatsApp o un bot IA?",
          a: "Sí. Podemos conectar tu catálogo con botones de consulta directa o con un Bot de WhatsApp IA para responder sobre stock y despachos automáticamente.",
        },
      ]}
      relatedLinks={[
        { label: "Diseño Web en Puerto Montt", href: "/diseno-web-puerto-montt" },
        { label: "Bots WhatsApp IA", href: "/bots-whatsapp-ia" },
        { label: "Automatización Interna", href: "/automatizacion-empresas" },
        { label: "Cotizador Online", href: "/cotizador" },
      ]}
    />
  );
}
