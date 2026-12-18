"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Building2, Briefcase, Globe, Check, X } from "lucide-react";
import { RevealLine } from "./RevealTitle";

const locations = [
  {
    city: "Puerto Montt",
    badge: "Sede Principal",
    sectors: "Valle Volcanes, Centro, Pelluco, Alerce, Mirasol, Cardonal, Pichi Pelluco, Chinquihue",
    icon: MapPin,
  },
  {
    city: "Puerto Varas & Llanquihue",
    badge: "Zona Lacustre",
    sectors: "Puerto Varas centro, Costanera, Ensenada, Nueva Braunau, Llanquihue, Frutillar",
    icon: Building2,
  },
  {
    city: "Osorno y Alrededores",
    badge: "Provincia de Osorno",
    sectors: "Osorno Centro, Rahue, Francke, Purranque, Río Negro, Puyehue",
    icon: Briefcase,
  },
  {
    city: "Chiloé y Carretera Austral",
    badge: "Archipiélago y Sur",
    sectors: "Castro, Ancud, Quellón, Chonchi, Dalcahue, Calbuco, Chamiza, Carretera Austral",
    icon: Globe,
  },
];

const comparisonData = [
  {
    feature: "Velocidad de carga en celulares",
    noweb: "Ultra rápida en Next.js / React (arquitectura moderna)",
    traditional: "Lenta por plantillas pesadas y exceso de plugins",
  },
  {
    feature: "Posicionamiento SEO y Google Maps",
    noweb: "Código limpio optimizado para Core Web Vitals y SEO local",
    traditional: "Estructura genérica que dificulta destacar en Google",
  },
  {
    feature: "Automatización e Inteligencia Artificial",
    noweb: "Integración nativa con Bots WhatsApp IA, APIs y paneles de leads",
    traditional: "Formularios estáticos sin automatización ni seguimiento",
  },
  {
    feature: "Seguridad y estabilidad",
    noweb: "Arquitectura moderna blindada sin dependencias vulnerables",
    traditional: "Fallos frecuentes por plugins desactualizados y spam",
  },
  {
    feature: "Atención y asesoría personalizada",
    noweb: "Contacto directo por WhatsApp y reuniones vía Google Meet",
    traditional: "Soporte impersonal mediante tickets o respuestas lentas",
  },
];

const LocalCoverageSection = () => {
  return (
    <section id="cobertura-local" className="w-full bg-[#000000] text-[#FFFFFF] py-20 sm:py-24 border-t border-white/10">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-[820px] mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 text-[#E5E5E5] text-xs font-bold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FF005C]" />
            <span>Cobertura Regional · Región de Los Lagos</span>
          </div>

          <h2 className="font-display m-0 text-[clamp(2.1rem,8.5vw,4.8rem)] leading-[0.95] uppercase break-words">
            <RevealLine delay={0} className="text-[#FFFFFF]">
              DESARROLLO WEB, AUTOMATIZACIÓN E IA EN
            </RevealLine>
            <RevealLine delay={0.12} className="text-[#FF005C]">
              PUERTO MONTT Y LOS LAGOS.
            </RevealLine>
          </h2>

          <p className="mt-4 text-[#E5E5E5] text-sm sm:text-base leading-relaxed">
            Ayudamos a empresas, pymes y profesionales de Puerto Montt, Puerto Varas, Llanquihue, Frutillar, Osorno, Chiloé y Carretera Austral a captar clientes en Google y automatizar sus ventas con tecnología moderna.
          </p>
        </div>

        {/* Regional Coverage Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {locations.map((loc, idx) => {
            const Icon = loc.icon;
            return (
              <motion.article
                key={loc.city}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="p-6 rounded-2xl border border-white/15 bg-[#0B0B0B] flex flex-col justify-between gap-4 hover:border-[#FF005C] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#FF005C] text-[#000000] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FFFFFF] bg-white/10 px-2.5 py-1 rounded">
                      {loc.badge}
                    </span>
                  </div>
                  <h3 className="m-0 text-lg font-extrabold text-[#FFFFFF] mb-2">
                    {loc.city}
                  </h3>
                  <p className="m-0 text-xs text-[#E5E5E5]/75 leading-relaxed">
                    <strong className="text-[#FFFFFF]">Sectores:</strong> {loc.sectors}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-bold text-[#FF005C]">
                  <span>Web, IA y SEO local</span>
                  <span aria-hidden="true">→</span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Updated Tech Comparison Table */}
        <div className="mb-14 rounded-2xl border border-white/15 bg-[#0B0B0B] p-5 sm:p-8 md:p-10">
          <div className="text-center max-w-[740px] mx-auto mb-8">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF005C] block mb-2">
              Diferencia Tecnológica Real
            </span>
            <h3 className="font-display m-0 text-3xl sm:text-4xl md:text-5xl leading-[0.98] text-[#FFFFFF] uppercase">
              <RevealLine delay={0}>
                INGENIERÍA MODERNA VS. PLANTILLAS BÁSICAS
              </RevealLine>
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-[#E5E5E5]/75">
              Desarrollamos sistemas web con código limpio en <strong>Next.js y React</strong>, integrados con automatización e inteligencia artificial.
            </p>
          </div>

          {/* Mobile Cards Comparison (zero horizontal overflow) */}
          <div className="md:hidden space-y-3">
            {comparisonData.map((row, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/15 bg-[#000000] p-4 space-y-2.5"
              >
                <div className="text-xs font-extrabold uppercase tracking-wide text-[#FF005C]">
                  {row.feature}
                </div>
                <div className="flex items-start gap-2 text-xs text-[#FFFFFF] font-semibold">
                  <Check className="w-4 h-4 text-[#FF005C] shrink-0 mt-0.5 stroke-[2.8]" />
                  <span>
                    <strong className="text-[#FF005C]">Noweb Labs:</strong> {row.noweb}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-xs text-[#E5E5E5]/60">
                  <X className="w-4 h-4 text-white/35 shrink-0 mt-0.5" />
                  <span>
                    <strong>Tradicional:</strong> {row.traditional}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table Comparison */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/15 text-xs uppercase tracking-wider">
                  <th className="py-4 px-4 font-extrabold text-[#E5E5E5]/60">Factor</th>
                  <th className="py-4 px-4 font-extrabold text-[#000000] bg-[#FF005C] rounded-t-lg">
                    Noweb Labs (Sistemas Web, Next.js e IA)
                  </th>
                  <th className="py-4 px-4 font-extrabold text-[#E5E5E5]/70">
                    Sitios tradicionales y plantillas básicas
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                {comparisonData.map((row, index) => (
                  <tr key={index}>
                    <td className="py-4 px-4 text-[#FFFFFF] font-bold">{row.feature}</td>
                    <td className="py-4 px-4 text-[#FFFFFF] font-semibold bg-white/[0.04]">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#FF005C] shrink-0 mt-0.5 stroke-[2.8]" />
                        <span>{row.noweb}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-[#E5E5E5]/60">
                      <div className="flex items-start gap-2">
                        <X className="w-4 h-4 text-white/30 shrink-0 mt-0.5" />
                        <span>{row.traditional}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Local Advisory CTA Card */}
        <div className="rounded-2xl border border-white/15 bg-[#0B0B0B] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[650px]">
            <h4 className="m-0 text-lg sm:text-xl font-extrabold text-[#FFFFFF]">
              Asesoría Digital y Atención Personalizada
            </h4>
            <p className="mt-2 mb-0 text-xs sm:text-sm text-[#E5E5E5]/80 leading-relaxed">
              Te atendemos de forma directa por <strong>WhatsApp</strong> o videollamada por <strong>Google Meet</strong> para revisar los requerimientos de tu proyecto en Puerto Montt, Puerto Varas y todo Chile.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 w-full md:w-auto shrink-0">
            <a
              href="https://wa.me/56987843957?text=%C2%A1Hola%20Noweb%20Labs!%20Quiero%20asesor%C3%ADa%20para%20mi%20proyecto%20web%20o%20automatizaci%C3%B3n%20en%20Los%20Lagos."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-md bg-[#FF005C] hover:bg-[#e60053] text-[#000000] font-extrabold text-xs sm:text-sm uppercase tracking-wide transition-colors flex-1 md:flex-initial text-center"
            >
              Solicitar Asesoría
            </a>

            <a
              href="/cotizador"
              className="px-5 py-3.5 rounded-md border border-white/25 hover:border-[#FF005C] text-[#FFFFFF] font-bold text-xs sm:text-sm uppercase tracking-wide transition-colors flex-1 md:flex-initial text-center"
            >
              Ir al Cotizador →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocalCoverageSection;
