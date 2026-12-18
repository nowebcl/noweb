import type { Metadata } from "next";
import ServiceLandingTemplate from "@/components/ServiceLandingTemplate";

export const metadata: Metadata = {
  title: "Automatización de Procesos y Software a Medida en Chile | Noweb Labs",
  description:
    "Automatización interna para empresas en Puerto Montt y Chile: cotizadores PDF automáticos, alertas a WhatsApp y correo, integración de planillas y sistemas a medida.",
  alternates: {
    canonical: "https://www.noweb.cl/automatizacion-empresas",
  },
  openGraph: {
    title: "Automatización Interna y Software a Medida | Noweb Labs",
    description:
      "Elimina tareas manuales entre planillas Excel, correos y WhatsApp con flujos automatizados y paneles a medida.",
    url: "https://www.noweb.cl/automatizacion-empresas",
    siteName: "Noweb Labs",
    locale: "es_CL",
    type: "website",
  },
};

export default function AutomatizacionEmpresasPage() {
  return (
    <ServiceLandingTemplate
      slug="automatizacion-empresas"
      badge="Automatización & Software a Medida · Chile"
      titleLine1="AUTOMATIZACIÓN"
      titleLine2="PARA EMPRESAS."
      subtitle="Elimina horas de trabajo manual entre planillas Excel, correos y mensajes. Creamos cotizadores PDF automáticos, alertas a WhatsApp y sistemas internos a la medida de tu operación."
      whatsappMessage="¡Hola Noweb Labs! Quiero cotizar una Automatización Interna o Software a Medida para mi empresa."
      serviceName="Automatización de Procesos y Software a Medida"
      serviceDescription="Desarrollo de automatizaciones internas, cotizadores PDF automáticos, alertas a WhatsApp y correo, integración de planillas y software web a medida en Puerto Montt y Chile."
      highlights={[
        {
          title: "Cotizadores y reportes PDF automáticos",
          desc: "Genera presupuestos, órdenes de trabajo o informes listos para enviar al cliente en segundos sin errores manuales.",
        },
        {
          title: "Alertas directas a WhatsApp o correo",
          desc: "Notifica a tu equipo o a tus clientes automáticamente ante nuevos pedidos, cambios de estado o recordatorios.",
        },
        {
          title: "Integración de planillas y sistemas actuales",
          desc: "Conectamos Google Sheets, Excel, formularios, correos y APIs externas para centralizar toda la información.",
        },
        {
          title: "Paneles internos y software a medida",
          desc: "Desarrollamos plataformas web personalizadas con usuarios, roles y control en tiempo real de tu operación.",
        },
      ]}
      industries={[
        "Constructoras y Contratistas",
        "Empresas de Logística y Operaciones",
        "Servicios Técnicos y Mantenimiento",
        "Inmobiliarias y Administración",
        "Distribuidoras y Comercio B2B",
        "Empresas con Equipos Comerciales",
      ]}
      faqs={[
        {
          q: "¿Cómo se cotiza una automatización o sistema a medida?",
          a: "Revisamos tu flujo actual en una reunión breve por Google Meet o WhatsApp, definimos el alcance por etapas y te entregamos un documento formal con plazos y presupuesto exacto.",
        },
        {
          q: "¿Requiere un plan mensual después de implementarse?",
          a: "Los bots con IA, automatizaciones y sistemas conectados a servidores o APIs operan con un plan mensual de soporte, servidor y operación continua para asegurar disponibilidad y mantenimiento.",
        },
        {
          q: "¿Podemos conectar las herramientas que ya usamos?",
          a: "Sí. Integramos Google Workspace, planillas, correos, WhatsApp y sistemas que cuenten con API o webhooks para que no tengas que cambiar toda tu operación.",
        },
      ]}
      relatedLinks={[
        { label: "Bots WhatsApp IA", href: "/bots-whatsapp-ia" },
        { label: "Diseño Web en Puerto Montt", href: "/diseno-web-puerto-montt" },
        { label: "Tiendas Online con Webpay", href: "/tiendas-online-puerto-montt" },
        { label: "Cotizador Online", href: "/cotizador" },
      ]}
    />
  );
}
