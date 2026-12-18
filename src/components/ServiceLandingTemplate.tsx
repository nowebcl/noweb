import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, ChevronDown } from "lucide-react";
import Footer from "./Footer";

export interface ServiceLandingProps {
  slug: string;
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  whatsappMessage: string;
  serviceName: string;
  serviceDescription: string;
  highlights: { title: string; desc: string }[];
  industries: string[];
  faqs: { q: string; a: string }[];
  relatedLinks: { label: string; href: string }[];
}

export default function ServiceLandingTemplate({
  slug,
  badge,
  titleLine1,
  titleLine2,
  subtitle,
  whatsappMessage,
  serviceName,
  serviceDescription,
  highlights,
  industries,
  faqs,
  relatedLinks,
}: ServiceLandingProps) {
  const whatsappUrl = `https://wa.me/56987843957?text=${encodeURIComponent(whatsappMessage)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: "https://www.noweb.cl/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: serviceName,
            item: `https://www.noweb.cl/${slug}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: serviceName,
        description: serviceDescription,
        provider: {
          "@id": "https://www.noweb.cl/#organization",
        },
        areaServed: [
          "Puerto Montt",
          "Puerto Varas",
          "Llanquihue",
          "Frutillar",
          "Osorno",
          "Chiloé",
          "Región de Los Lagos",
          "Chile",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#000000] text-[#FFFFFF] selection:bg-[#FF005C] selection:text-[#000000]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Minimal Header: Centered Original Logo */}
      <header className="w-full bg-[#000000] pt-7 sm:pt-9 px-4 sm:px-6 flex flex-col items-center gap-3">
        <Link href="/" className="inline-flex items-center group" aria-label="Noweb Labs - Inicio">
          <Image
            src="/logo.png"
            alt="Noweb Labs"
            width={180}
            height={60}
            priority
            className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </Link>
        <nav aria-label="Breadcrumb" className="text-xs text-[#E5E5E5]/60 font-medium">
          <Link href="/" className="hover:text-[#FF005C] transition-colors">
            Inicio
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#FFFFFF]">{serviceName}</span>
        </nav>
      </header>

      <main className="w-full overflow-x-clip">
        {/* Hero Section */}
        <section className="w-full bg-[#000000] py-14 sm:py-20">
          <div className="max-w-[960px] mx-auto px-4 sm:px-6 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-[#0C0C0C] text-[#E5E5E5] text-xs font-semibold mb-5">
              <span className="w-2 h-2 rounded-full bg-[#FF005C]" />
              <span>{badge}</span>
            </div>

            <h1 className="font-display m-0 text-[clamp(2.4rem,10vw,5.6rem)] leading-[0.94] uppercase break-words">
              <span className="block text-[#FFFFFF]">{titleLine1}</span>
              <span className="block text-[#FF005C]">{titleLine2}</span>
            </h1>

            <p className="mt-5 mx-auto max-w-[680px] text-[#E5E5E5] text-base sm:text-lg leading-relaxed">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md bg-[#FF005C] hover:bg-[#e60053] text-[#000000] font-extrabold text-sm sm:text-base uppercase tracking-wide transition-colors"
              >
                <span>COTIZAR POR WHATSAPP</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <Link
                href="/cotizador"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 rounded-md border border-white/25 hover:border-[#FF005C] text-[#FFFFFF] font-bold text-sm uppercase tracking-wide transition-colors"
              >
                Armar solicitud en 1 minuto →
              </Link>
            </div>

            <div className="mt-7 inline-flex items-center gap-2 text-xs sm:text-sm text-[#E5E5E5]/80 font-medium">
              <span className="text-[#FF005C]">★★★★★</span>
              <span>99 reseñas en Google · Puerto Montt y todo Chile</span>
            </div>
          </div>
        </section>

        {/* Key Deliverables on #FFFFFF */}
        <section className="w-full bg-[#FFFFFF] text-[#111111] py-16 sm:py-24">
          <div className="max-w-[1040px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="font-display m-0 text-[clamp(2.2rem,8.5vw,4.5rem)] leading-[0.95] uppercase">
                <span className="text-[#000000]">QUÉ INCLUYE </span>
                <span className="text-[#FF005C]">ESTA SOLUCIÓN.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {highlights.map((item, idx) => (
                <article
                  key={idx}
                  className="rounded-2xl border-2 border-[#111111] border-t-[6px] border-t-[#FF005C] bg-[#FFFFFF] p-6 space-y-2"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded bg-[#FF005C] text-[#000000] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                    <div>
                      <h3 className="m-0 text-base sm:text-lg font-extrabold text-[#111111]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 mb-0 text-sm text-[#444444] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Target Industries in Los Lagos & Chile */}
            <div className="mt-14 rounded-2xl bg-[#000000] text-[#FFFFFF] p-6 sm:p-8">
              <h3 className="font-display m-0 text-2xl sm:text-3xl text-[#FFFFFF] uppercase mb-3">
                IDEAL PARA EMPRESAS DE PUERTO MONTT, LOS LAGOS Y TODO CHILE
              </h3>
              <p className="m-0 text-sm text-[#E5E5E5]/80 mb-5">
                Implementamos esta solución para rubros que necesitan resultados medibles y atención rápida:
              </p>
              <div className="flex flex-wrap gap-2.5">
                {industries.map((ind) => (
                  <span
                    key={ind}
                    className="px-3.5 py-1.5 rounded-full border border-white/20 text-xs sm:text-sm font-semibold text-[#FFFFFF]"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Service-Specific FAQs on #FFFFFF */}
        <section className="w-full bg-[#FFFFFF] text-[#111111] pb-20 border-t border-[#111111]/10 pt-16">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6">
            <h2 className="font-display m-0 text-[clamp(2.1rem,8.5vw,4rem)] leading-[0.95] uppercase text-center mb-10">
              <span className="text-[#000000]">PREGUNTAS </span>
              <span className="text-[#FF005C]">FRECUENTES.</span>
            </h2>

            <div className="space-y-3.5">
              {faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group rounded-xl border-2 border-[#111111] bg-[#FFFFFF] overflow-hidden"
                >
                  <summary className="list-none cursor-pointer p-5 flex items-center justify-between gap-4 select-none font-extrabold text-sm sm:text-base text-[#111111] hover:text-[#FF005C] transition-colors">
                    <span>{faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-[#111111] group-open:rotate-180 group-open:text-[#FF005C] transition-transform shrink-0" />
                  </summary>
                  <div className="px-5 pb-5 pt-2 border-t border-[#111111]/10 text-[#444444] text-sm leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>

            {/* Internal SEO Cross-links */}
            <div className="mt-12 pt-8 border-t border-[#111111]/10 text-center">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#444444] mb-4">
                Otras soluciones de Noweb Labs
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-2 rounded-md border border-[#111111] text-xs sm:text-sm font-bold text-[#111111] hover:bg-[#FF005C] hover:border-[#FF005C] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
