import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.noweb.cl"),
  title: "Sistemas Web, Automatización e IA en Puerto Montt | Noweb Labs",
  description:
    "Automatización, bots de WhatsApp con IA, desarrollo web en Next.js y tiendas online en Puerto Montt, Puerto Varas y Región de Los Lagos. Soluciones a medida para empresas en todo Chile.",
  keywords: [
    "Diseño de páginas web en Puerto Montt",
    "Páginas web Puerto Montt",
    "Diseño web Puerto Montt",
    "Desarrollo web Puerto Montt",
    "Creación de páginas web Puerto Montt",
    "Bots de WhatsApp IA Chile",
    "Automatización para empresas Puerto Montt",
    "Páginas web Puerto Varas",
    "Diseño web Puerto Varas",
    "Páginas web Frutillar",
    "Páginas web Osorno",
    "Páginas web Chiloé",
    "Región de Los Lagos",
    "Tiendas online Puerto Montt",
    "E-commerce Puerto Montt",
    "SEO Puerto Montt",
    "Posicionamiento web Puerto Montt",
    "Agencia digital Puerto Montt",
    "Noweb Labs",
  ],
  icons: {
    icon: "/icon.png?v=3",
    apple: "/apple-icon.png?v=3",
    shortcut: "/favicon.ico?v=3",
  },
  authors: [{ name: "Noweb Labs", url: "https://www.noweb.cl" }],
  creator: "Noweb Labs",
  publisher: "Noweb Labs",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "https://www.noweb.cl",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "YRSyqkg95tHwAWE3vdOjq8OJUUavzL9NgGenhUTlI8c",
  },
  openGraph: {
    title: "Sistemas Web e IA para Empresas | Noweb Labs Puerto Montt",
    description:
      "Automatización, bots de WhatsApp con IA, sitios web de alto rendimiento y tiendas online en Puerto Montt, Puerto Varas y Región de Los Lagos.",
    url: "https://www.noweb.cl",
    siteName: "Noweb Labs - Sistemas Web e IA Puerto Montt",
    locale: "es_CL",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sistemas Web e IA para Empresas en Puerto Montt - Noweb Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sistemas Web e IA para Empresas | Noweb Labs",
    description:
      "Automatización, bots de WhatsApp y desarrollo web a medida en Puerto Montt, Puerto Varas y todo Chile.",
    images: ["/og-image.jpg"],
  },
  other: {
    "geo.region": "CL-LL",
    "geo.placename": "Puerto Montt",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.noweb.cl/#website",
        "url": "https://www.noweb.cl",
        "name": "Noweb Labs | Sistemas Web, Automatización e IA en Puerto Montt",
        "description":
          "Agencia de desarrollo web en Next.js, bots de WhatsApp con IA, automatización y posicionamiento SEO en Puerto Montt, Puerto Varas y Región de Los Lagos.",
        "inLanguage": "es-CL",
        "publisher": {
          "@id": "https://www.noweb.cl/#organization",
        },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": "https://www.noweb.cl/#organization",
        "name": "Noweb Labs",
        "alternateName": ["Noweb", "Noweb Labs Puerto Montt", "Diseño Web Puerto Montt"],
        "url": "https://www.noweb.cl",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.noweb.cl/logo.png",
          "width": 220,
          "height": 70,
        },
        "image": "https://www.noweb.cl/og-image.jpg",
        "telephone": "+56987843957",
        "priceRange": "$$",
        "currenciesAccepted": "CLP",
        "paymentAccepted":
          "Transferencia bancaria, Webpay Plus, Mercado Pago, Tarjeta de Crédito, Débito",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Puerto Montt",
          "addressRegion": "Región de Los Lagos",
          "addressCountry": "CL",
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Puerto Montt",
            "sameAs": "https://www.wikidata.org/wiki/Q36214",
          },
          {
            "@type": "City",
            "name": "Puerto Varas",
            "sameAs": "https://www.wikidata.org/wiki/Q51605",
          },
          {
            "@type": "City",
            "name": "Frutillar",
            "sameAs": "https://www.wikidata.org/wiki/Q10006",
          },
          {
            "@type": "City",
            "name": "Llanquihue",
            "sameAs": "https://www.wikidata.org/wiki/Q14470",
          },
          {
            "@type": "City",
            "name": "Osorno",
            "sameAs": "https://www.wikidata.org/wiki/Q51061",
          },
          {
            "@type": "AdministrativeArea",
            "name": "Chiloé",
            "sameAs": "https://www.wikidata.org/wiki/Q192931",
          },
          {
            "@type": "AdministrativeArea",
            "name": "Región de Los Lagos",
            "sameAs": "https://www.wikidata.org/wiki/Q2179",
          },
          {
            "@type": "Country",
            "name": "Chile",
            "sameAs": "https://www.wikidata.org/wiki/Q298",
          },
        ],
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "19:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Saturday"],
            "opens": "10:00",
            "closes": "14:00",
          },
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "5.0",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "99",
          "reviewCount": "99",
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Soluciones Web, Automatización e IA en Puerto Montt",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Bot WhatsApp IA",
                "description":
                  "Asistente automatizado 24/7 en WhatsApp que responde en segundos, cotiza, califica clientes y agenda reuniones.",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Sistema de Captación",
                "description":
                  "Landing page de alta velocidad, optimización de ficha Google Maps y panel de seguimiento de leads.",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Web B2B y Tienda Online",
                "description":
                  "Sitios corporativos y catálogos dinámicos autoadministrables en Next.js y React con Webpay y Mercado Pago.",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Automatización Interna",
                "description":
                  "Cotizadores y reportes PDF automáticos, alertas directas a WhatsApp o correo e integración de sistemas internos.",
              },
            },
          ],
        },
        "sameAs": ["https://www.instagram.com/noweb.dev/"],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.noweb.cl/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "¿Cuánto tiempo demora crear mi página web o sistema?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Dependiendo del alcance, los proyectos toman entre 2 días hábiles en sistemas de captación y hasta 15 días hábiles en tiendas online, bots con IA o desarrollo a medida.",
            },
          },
          {
            "@type": "Question",
            "name": "¿Tengo que pagar mensualidad?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Los sitios web y tiendas online tienen un pago único de desarrollo (dominio y hosting incluidos el primer año). Los bots con IA, automatizaciones y sistemas conectados a servidores o APIs operan con un plan mensual de soporte, servidor y operación continua.",
            },
          },
          {
            "@type": "Question",
            "name": "¿Incluyen hosting y dominio?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Sí. Incluimos dominio (.cl o .com) y hosting por el primer año en nuestros proyectos web.",
            },
          },
          {
            "@type": "Question",
            "name": "¿Puedo actualizar el contenido yo mismo?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Sí. Entregamos sitios web autoadministrables con paneles modernos e intuitivos, y te capacitamos para que puedas cambiar textos, fotos y productos sin depender de nadie.",
            },
          },
          {
            "@type": "Question",
            "name": "¿Mi página se verá bien en celulares?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Sí. Todos los sitios se desarrollan 100% responsive para que se vean perfectos en celular, tablet y computador.",
            },
          },
          {
            "@type": "Question",
            "name": "¿Trabajan con clientes fuera de Puerto Montt?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Sí, brindamos atención y soporte personalizado por WhatsApp y reuniones virtuales vía Google Meet para clientes de Puerto Montt, Puerto Varas, Frutillar, Osorno, Chiloé y todo Chile.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://wa.me" />
        <link rel="dns-prefetch" href="https://wa.me" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body className={`${anton.variable} ${inter.variable} font-sans antialiased bg-black text-white`}>
        {children}
      </body>
    </html>
  );
}
