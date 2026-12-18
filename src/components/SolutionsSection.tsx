"use client";

import React from "react";
import { motion } from "framer-motion";
import { RevealLine } from "./RevealTitle";
import {
  FileText,
  Settings,
  Database,
  ArrowRight,
  MessageSquare,
  MapPin,
  ShoppingBag,
  Cog,
} from "lucide-react";

const WHATSAPP_BASE = "https://wa.me/56987843957?text=";

const solutions = [
  {
    id: "bot-whatsapp",
    title: "BOT WHATSAPP IA",
    variant: "dark" as const,
    icon: MessageSquare,
    benefits: [
      "Responde 24/7 en segundos",
      "Cotiza y califica clientes automáticamente",
      "Agenda reuniones o reservas sin perder ventas",
    ],
    ctaLabel: "COTIZAR BOT IA",
    whatsappMsg:
      "¡Hola Noweb Labs! Quiero cotizar un Bot WhatsApp IA para atender y calificar clientes 24/7.",
  },
  {
    id: "sistema-captacion",
    title: "SISTEMA DE CAPTACIÓN",
    variant: "light" as const,
    icon: MapPin,
    benefits: [
      "Landing page de alta velocidad",
      "Optimización de ficha Google Maps",
      "Panel de seguimiento para no perder ningún lead",
    ],
    ctaLabel: "COTIZAR CAPTACIÓN",
    whatsappMsg:
      "¡Hola Noweb Labs! Quiero cotizar un Sistema de Captación (Landing + Google Maps + panel de leads).",
  },
  {
    id: "web-b2b",
    title: "WEB B2B Y TIENDA ONLINE",
    variant: "light" as const,
    icon: ShoppingBag,
    benefits: [
      "Sitios corporativos y catálogos dinámicos autoadministrables",
      "Integración con Webpay y Mercado Pago",
      "Diseño rápido en Next.js / React",
    ],
    ctaLabel: "COTIZAR WEB / TIENDA",
    whatsappMsg:
      "¡Hola Noweb Labs! Quiero cotizar una Web B2B o Tienda Online con Next.js, Webpay y Mercado Pago.",
  },
  {
    id: "automatizacion",
    title: "AUTOMATIZACIÓN INTERNA",
    variant: "accent" as const,
    icon: Cog,
    benefits: [
      "Cotizadores y reportes PDF automáticos",
      "Alertas directas a WhatsApp o correo",
      "Integración de planillas y sistemas internos",
    ],
    ctaLabel: "COTIZAR AUTOMATIZACIÓN",
    whatsappMsg:
      "¡Hola Noweb Labs! Quiero cotizar una Automatización Interna (cotizadores PDF, alertas e integraciones).",
  },
];

const SolutionsSection = () => {
  return (
    <>
      {/* 3. Full-width Break Band in #FF005C */}
      <section className="w-full bg-[#FF005C] py-16 sm:py-20 md:py-24">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="font-display m-0 text-[clamp(2.35rem,10.5vw,5.75rem)] leading-[0.94] uppercase">
              <RevealLine delay={0} className="text-[#000000]">
                MENOS TAREAS.
              </RevealLine>
              <RevealLine delay={0.12} className="text-[#FFFFFF]">
                MÁS NEGOCIO.
              </RevealLine>
            </h2>

            <p className="mt-4 sm:mt-5 mx-auto max-w-[600px] text-[#000000] text-base sm:text-lg font-semibold leading-snug">
              Deja de perder tiempo y ventas entre planillas Excel y mensajes sin responder.
            </p>
          </motion.div>

          {/* 3 Rounded 3D White Cards Connected by Black Arrows */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-10 sm:mt-12 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center justify-items-center gap-1.5 sm:gap-5 md:gap-7 max-w-[560px] mx-auto"
          >
            {/* Card 1: Documento / Consulta */}
            <div className="flex flex-col items-center gap-2 min-w-0">
              <div className="w-16 h-16 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl sm:rounded-3xl bg-[#FFFFFF] border-2 border-[#000000]/10 shadow-[0_6px_0_rgba(0,0,0,0.18)] flex items-center justify-center text-[#000000]">
                <FileText className="w-7 h-7 sm:w-12 sm:h-12 md:w-14 md:h-14 stroke-[2]" />
              </div>
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-tight sm:tracking-wide text-[#000000]">
                Consulta
              </span>
            </div>

            <ArrowRight className="w-4 h-4 sm:w-8 sm:h-8 text-[#000000] stroke-[2.8] shrink-0 -mt-5" />

            {/* Card 2: Engranaje / Automatización */}
            <div className="flex flex-col items-center gap-2 min-w-0">
              <div className="w-16 h-16 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl sm:rounded-3xl bg-[#FFFFFF] border-2 border-[#000000]/10 shadow-[0_6px_0_rgba(0,0,0,0.18)] flex items-center justify-center text-[#000000]">
                <Settings className="w-7 h-7 sm:w-12 sm:h-12 md:w-14 md:h-14 stroke-[2]" />
              </div>
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-tight sm:tracking-wide text-[#000000]">
                Proceso IA
              </span>
            </div>

            <ArrowRight className="w-4 h-4 sm:w-8 sm:h-8 text-[#000000] stroke-[2.8] shrink-0 -mt-5" />

            {/* Card 3: Base de datos / Venta */}
            <div className="flex flex-col items-center gap-2 min-w-0">
              <div className="w-16 h-16 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl sm:rounded-3xl bg-[#FFFFFF] border-2 border-[#000000]/10 shadow-[0_6px_0_rgba(0,0,0,0.18)] flex items-center justify-center text-[#000000]">
                <Database className="w-7 h-7 sm:w-12 sm:h-12 md:w-14 md:h-14 stroke-[2]" />
              </div>
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-tight sm:tracking-wide text-[#000000]">
                Venta
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Solutions 2x2 Grid in #FFFFFF */}
      <section id="soluciones" className="w-full bg-[#FFFFFF] text-[#111111] py-20 sm:py-24">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display m-0 text-[clamp(2.35rem,10.5vw,5.5rem)] leading-[0.94] uppercase">
              <RevealLine delay={0} className="text-[#000000]">
                SOLUCIONES
              </RevealLine>
              <RevealLine delay={0.12} className="text-[#FF005C]">
                A TU MEDIDA.
              </RevealLine>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {solutions.map((item, index) => {
              const Icon = item.icon;
              const isDark = item.variant === "dark";
              const isAccent = item.variant === "accent";

              const cardClasses = isDark
                ? "bg-[#000000] text-[#FFFFFF] border-2 border-[#000000]"
                : isAccent
                ? "bg-[#FF005C] text-[#000000] border-2 border-[#FF005C]"
                : "bg-[#FFFFFF] text-[#111111] border-2 border-[#111111] border-t-[6px] border-t-[#FF005C]";

              const iconBoxClasses = isDark
                ? "bg-white/10 text-[#FF005C]"
                : isAccent
                ? "bg-[#000000]/10 text-[#000000]"
                : "bg-[#111111]/5 text-[#111111]";

              const bulletClasses = isDark
                ? "bg-[#FF005C]"
                : isAccent
                ? "bg-[#000000]"
                : "bg-[#FF005C]";

              const textClasses = isDark
                ? "text-[#E5E5E5]"
                : isAccent
                ? "text-[#000000]/90 font-semibold"
                : "text-[#444444]";

              const btnClasses = isDark
                ? "bg-[#FF005C] text-[#000000] hover:bg-[#e60053]"
                : isAccent
                ? "bg-[#000000] text-[#FFFFFF] hover:bg-[#1a1a1a]"
                : "bg-[#000000] text-[#FFFFFF] hover:bg-[#FF005C] hover:text-[#000000]";

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 ${cardClasses}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <h3 className="font-display m-0 text-2xl sm:text-4xl leading-[0.98] uppercase">
                        {item.title}
                      </h3>
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconBoxClasses}`}
                      >
                        <Icon className="w-6 h-6 stroke-[2.2]" />
                      </div>
                    </div>

                    <ul className="space-y-3 m-0 p-0 list-none">
                      {item.benefits.map((benefit, bIdx) => (
                        <li
                          key={bIdx}
                          className={`flex items-start gap-3 text-sm sm:text-[15px] leading-snug ${textClasses}`}
                        >
                          <span
                            className={`w-2.5 h-2.5 rounded-[2px] mt-1.5 shrink-0 ${bulletClasses}`}
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <a
                      href={`${WHATSAPP_BASE}${encodeURIComponent(item.whatsappMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md font-extrabold text-xs sm:text-sm tracking-wide uppercase transition-colors ${btnClasses}`}
                    >
                      <span>{item.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default SolutionsSection;
