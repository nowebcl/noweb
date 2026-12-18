import type { Metadata } from "next";
import ServiceLandingTemplate from "@/components/ServiceLandingTemplate";

export const metadata: Metadata = {
  title: "Bots de WhatsApp con IA para Empresas en Chile | Noweb Labs",
  description:
    "Implementamos bots de WhatsApp con Inteligencia Artificial en Puerto Montt y todo Chile. Responde 24/7 en segundos, cotiza, califica leads y agenda reuniones automáticamente.",
  alternates: {
    canonical: "https://www.noweb.cl/bots-whatsapp-ia",
  },
  openGraph: {
    title: "Bots de WhatsApp con IA para Empresas | Noweb Labs",
    description:
      "Atención automática 24/7 en WhatsApp: responde consultas, cotiza servicios y agenda reuniones directo en tu calendario.",
    url: "https://www.noweb.cl/bots-whatsapp-ia",
    siteName: "Noweb Labs",
    locale: "es_CL",
    type: "website",
  },
};

export default function BotsWhatsappIaPage() {
  return (
    <ServiceLandingTemplate
      slug="bots-whatsapp-ia"
      badge="Inteligencia Artificial · Atención 24/7 en Chile"
      titleLine1="BOTS DE WHATSAPP"
      titleLine2="CON IA 24/7."
      subtitle="Deja de perder ventas por demorar en responder. Implementamos asistentes de WhatsApp entrenados con los datos de tu empresa para atender, cotizar y agendar clientes en segundos."
      whatsappMessage="¡Hola Noweb Labs! Quiero cotizar un Bot de WhatsApp con IA para automatizar la atención de mi empresa."
      serviceName="Bots de WhatsApp con IA para Empresas"
      serviceDescription="Desarrollo e implementación de bots de WhatsApp con Inteligencia Artificial para atención 24/7, calificación de clientes, cotización automática y agendamiento en Chile."
      highlights={[
        {
          title: "Respuestas en segundos, 24/7",
          desc: "Atiende a cada cliente al instante incluso fuera de horario laboral, fines de semana o momentos de alta demanda.",
        },
        {
          title: "Calificación y cotización automática",
          desc: "Recopila los datos clave del cliente, filtra consultas y entrega información precisa según tus reglas de negocio.",
        },
        {
          title: "Agendamiento directo y registro en CRM",
          desc: "Conecta WhatsApp con Google Calendar, Google Sheets o tu CRM para que cada lead quede registrado sin copiar datos a mano.",
        },
        {
          title: "Derivación inteligente a tu equipo",
          desc: "Cuando un cliente está listo para cerrar o requiere atención especial, el bot notifica de inmediato a un asesor humano.",
        },
      ]}
      industries={[
        "Clínicas Dentales y Centros Médicos",
        "Inmobiliarias y Corredoras de Propiedades",
        "Automotoras y Rent a Car",
        "Empresas de Servicios B2B y Constructoras",
        "Tiendas Online y Distribuidoras",
        "Hoteles, Cabañas y Turismo en el Sur",
      ]}
      faqs={[
        {
          q: "¿El bot responde como un robot rígido o conversa natural?",
          a: "Trabajamos con Inteligencia Artificial entrenada con la información real de tu negocio, por lo que entiende preguntas abiertas, responde de forma natural y sigue tus instrucciones comerciales.",
        },
        {
          q: "¿Los bots de WhatsApp con IA tienen mensualidad?",
          a: "Sí. Los bots con IA, automatizaciones y sistemas conectados a servidores o APIs operan con un plan mensual de soporte, servidor y operación continua, además de la implementación inicial.",
        },
        {
          q: "¿Puedo intervenir en la conversación cuando quiera?",
          a: "Sí. El sistema permite derivar conversaciones a un asesor humano y pausar el bot en chats específicos cuando tu equipo necesita tomar el control.",
        },
      ]}
      relatedLinks={[
        { label: "Diseño Web en Puerto Montt", href: "/diseno-web-puerto-montt" },
        { label: "Tiendas Online con Webpay", href: "/tiendas-online-puerto-montt" },
        { label: "Automatización Interna", href: "/automatizacion-empresas" },
        { label: "Cotizador Online", href: "/cotizador" },
      ]}
    />
  );
}
