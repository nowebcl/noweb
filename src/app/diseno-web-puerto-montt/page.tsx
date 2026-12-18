import type { Metadata } from "next";
import ServiceLandingTemplate from "@/components/ServiceLandingTemplate";

export const metadata: Metadata = {
  title: "Diseño de Páginas Web en Puerto Montt para Empresas | Noweb Labs",
  description:
    "Desarrollo de páginas web de alto rendimiento en Next.js y React en Puerto Montt, Puerto Varas y Región de Los Lagos. SEO local, Google Maps y captación de clientes.",
  alternates: {
    canonical: "https://www.noweb.cl/diseno-web-puerto-montt",
  },
  openGraph: {
    title: "Diseño de Páginas Web en Puerto Montt | Noweb Labs",
    description:
      "Sitios corporativos y sistemas de captación en Next.js con SEO local en Puerto Montt, Puerto Varas y Osorno.",
    url: "https://www.noweb.cl/diseno-web-puerto-montt",
    siteName: "Noweb Labs",
    locale: "es_CL",
    type: "website",
  },
};

export default function DisenoWebPuertoMonttPage() {
  return (
    <ServiceLandingTemplate
      slug="diseno-web-puerto-montt"
      badge="Desarrollo Web · Puerto Montt y Región de Los Lagos"
      titleLine1="DISEÑO DE PÁGINAS WEB"
      titleLine2="EN PUERTO MONTT."
      subtitle="Creamos sitios corporativos y sistemas de captación ultra rápidos en Next.js y React, diseñados para posicionar tu empresa en Google y convertir visitas en clientes reales."
      whatsappMessage="¡Hola Noweb Labs! Quiero cotizar el diseño de una página web para mi empresa en Puerto Montt."
      serviceName="Diseño de Páginas Web en Puerto Montt"
      serviceDescription="Desarrollo de sitios web corporativos y sistemas de captación en Next.js y React con SEO local en Puerto Montt, Puerto Varas y la Región de Los Lagos."
      highlights={[
        {
          title: "Arquitectura moderna en Next.js y React",
          desc: "Sin plantillas pesadas ni plugins lentos. Tu web carga al instante en celulares y cumple con los estándares de Google Core Web Vitals.",
        },
        {
          title: "SEO Local y optimización de Google Maps",
          desc: "Estructura semántica, datos estructurados JSON-LD y enfoque geográfico para destacar en Puerto Montt, Puerto Varas, Frutillar, Osorno y Chiloé.",
        },
        {
          title: "Flujo orientado a captación de leads",
          desc: "Formularios inteligentes, integración directa con WhatsApp y panel de seguimiento para que no se pierda ninguna cotización.",
        },
        {
          title: "Autoadministrable + dominio y hosting año 1",
          desc: "Pago único de desarrollo con dominio (.cl o .com), hosting, certificado SSL, capacitación y 30 días de garantía.",
        },
      ]}
      industries={[
        "Constructoras e Inmobiliarias",
        "Servicios Industriales y Acuicultura",
        "Clínicas y Centros Médicos",
        "Empresas de Logística y Transporte",
        "Turismo y Hotelería en Los Lagos",
        "Servicios Profesionales y Estudios Jurídicos",
      ]}
      faqs={[
        {
          q: "¿Cuánto demora el desarrollo de una página web en Puerto Montt?",
          a: "Dependiendo del alcance, desde 2 días hábiles en sistemas de captación y landings, hasta 4 a 15 días hábiles en sitios corporativos, catálogos dinámicos o desarrollo a medida.",
        },
        {
          q: "¿Tengo que pagar mensualidad por mi sitio web?",
          a: "Los sitios web y tiendas online tienen un pago único de desarrollo (dominio y hosting incluidos el primer año). Solo si sumas bots con IA, automatizaciones o servidores dedicados opera un plan mensual de soporte y operación.",
        },
        {
          q: "¿Atienden empresas en Puerto Varas, Osorno y otras regiones?",
          a: "Sí. Tenemos sede en Puerto Montt y trabajamos con empresas en Puerto Varas, Llanquihue, Frutillar, Osorno, Chiloé y todo Chile mediante reuniones por Google Meet y seguimiento directo por WhatsApp.",
        },
      ]}
      relatedLinks={[
        { label: "Bots WhatsApp IA", href: "/bots-whatsapp-ia" },
        { label: "Tiendas Online con Webpay", href: "/tiendas-online-puerto-montt" },
        { label: "Automatización Interna", href: "/automatizacion-empresas" },
        { label: "Cotizador Online", href: "/cotizador" },
      ]}
    />
  );
}
