"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import { RevealLine } from "./RevealTitle";

const faqs = [
  {
    q: "¿Cuánto tiempo demora crear mi página web o sistema?",
    a: "Dependiendo del alcance del proyecto, los tiempos van desde <strong>2 días hábiles</strong> en sistemas de captación y landings, hasta <strong>4 a 15 días hábiles</strong> en tiendas online, bots con IA o desarrollo a medida.",
  },
  {
    q: "¿Tengo que pagar mensualidad?",
    a: "Los sitios web y tiendas online tienen un <strong>pago único de desarrollo</strong> (dominio y hosting incluidos el primer año). Los bots con IA, automatizaciones y sistemas conectados a servidores o APIs operan con un <strong>plan mensual de soporte, servidor y operación continua</strong>.",
  },
  {
    q: "¿Incluyen hosting y dominio?",
    a: "Sí. <strong>Incluimos dominio y hosting el primer año</strong> en nuestros proyectos web.<div class='mt-3 p-3.5 rounded-xl border border-[#111111]/15 bg-[#F7F7F7] text-[#111111] text-xs sm:text-[13px] leading-relaxed'><strong>Valores referenciales desde el segundo año:</strong><br/>• Dominio .cl: <strong>$9.990 CLP / año</strong><br/>• Dominio .com: <strong>US$11 / año</strong><br/>• Hosting: <strong>$19.990 CLP / año</strong><br/><span class='text-[#444444]'>*(El primer año está cubierto en el servicio.)*</span></div>",
  },
  {
    q: "¿Puedo actualizar el contenido yo mismo?",
    a: "Sí. Entregamos tu web <strong>autoadministrable</strong> y te capacitamos para que puedas actualizar textos, imágenes y secciones sin depender de terceros.",
  },
  {
    q: "¿Mi página se verá bien en celulares?",
    a: "Sí. Todos los sitios se desarrollan <strong>100% responsive</strong> para que se vean perfectos en celular, tablet y computador.",
  },
  {
    q: "¿Qué pasa si necesito cambios después de la entrega?",
    a: "Incluimos <strong>30 días de garantía</strong> para ajustes y correcciones relacionadas al servicio entregado. Si necesitas mejoras nuevas o cambios mayores, los cotizamos según alcance.",
  },
  {
    q: "¿Trabajan con clientes fuera de Puerto Montt?",
    a: "Sí. Trabajamos con empresas y clientes en todo Chile (y fuera) de forma remota. Coordinamos reuniones por <strong>Google Meet</strong> y mantenemos comunicación constante por WhatsApp.",
  },
];

const FAQs = () => {
  return (
    <section id="faq" className="w-full bg-[#FFFFFF] text-[#111111] py-20 sm:py-24 border-t border-[#111111]/10">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-display m-0 text-[clamp(2.2rem,9vw,4.8rem)] leading-[0.95] uppercase">
            <RevealLine delay={0}>
              <span className="text-[#000000]">PREGUNTAS </span>
              <span className="text-[#FF005C]">FRECUENTES.</span>
            </RevealLine>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#444444] font-medium">
            Resolvemos tus dudas sobre desarrollo web, automatización y bots con IA.
          </p>
        </div>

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

              <div
                className="px-5 pb-5 pt-2 border-t border-[#111111]/10 text-[#444444] text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: faq.a }}
              />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQs;
