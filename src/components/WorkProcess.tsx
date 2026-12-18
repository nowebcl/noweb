"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, FileText, FolderUp, Rocket } from "lucide-react";
import { RevealLine } from "./RevealTitle";

const steps = [
  {
    num: "01",
    title: "Asesoría gratis por WhatsApp",
    desc: "Al momento de comunicarte por WhatsApp, te asesoramos GRATIS para definir la mejor solución según tu negocio.",
    icon: MessageSquare,
  },
  {
    num: "02",
    title: "Documento + formalización",
    desc: "Te entregamos un documento detallado con todo lo que incluye el servicio seleccionado. Luego de revisarlo y aceptarlo, coordinamos reunión por Google Meet o vía WhatsApp para alinear detalles.",
    icon: FileText,
  },
  {
    num: "03",
    title: "Materiales + pago inicial",
    desc: "Te enviamos un formulario para recopilar tu información y una carpeta de Drive para que subas tu material gráfico. Se solicita 50% o 30% (según el alcance) y comenzamos.",
    icon: FolderUp,
  },
  {
    num: "04",
    title: "Entrega, capacitación y garantía",
    desc: "Dependiendo del alcance, nos demoramos entre 2 días hábiles y 15 días (automatizaciones y desarrollo a medida). Para la entrega, te capacitamos y te damos la garantía correspondiente.",
    icon: Rocket,
  },
];

const WorkProcess = () => {
  return (
    <section id="proceso" className="w-full bg-[#000000] text-[#FFFFFF] py-20 sm:py-24">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-display m-0 text-[clamp(2.35rem,10.5vw,5.5rem)] leading-[0.94] uppercase">
            <RevealLine delay={0} className="text-[#FFFFFF]">
              PROCESO
            </RevealLine>
            <RevealLine delay={0.12} className="text-[#FF005C]">
              DE TRABAJO.
            </RevealLine>
          </h2>
          <p className="mt-4 mx-auto max-w-[600px] text-[#E5E5E5] text-sm sm:text-base font-normal">
            Un flujo claro y directo para empresas y negocios en Puerto Montt, Región de Los Lagos y todo Chile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-2xl border border-white/15 bg-[#0B0B0B] p-6 sm:p-7 flex flex-col justify-between gap-4 hover:border-[#FF005C] transition-colors"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-4xl sm:text-5xl text-[#FF005C] leading-none">
                    {step.num}
                  </span>
                  <div className="w-11 h-11 rounded-xl border border-white/15 bg-[#000000] flex items-center justify-center text-[#FFFFFF]">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                </div>

                <div>
                  <h3 className="m-0 text-lg sm:text-xl font-extrabold text-[#FFFFFF] tracking-tight mb-2">
                    {step.title}
                  </h3>
                  <p className="m-0 text-sm text-[#E5E5E5]/85 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
