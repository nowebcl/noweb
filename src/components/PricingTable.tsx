"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  MapPin,
  ShoppingBag,
  Cog,
  Check,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Clock,
  Building2,
} from "lucide-react";
import { RevealLine } from "./RevealTitle";

type SolutionId =
  | "bot_whatsapp"
  | "sistema_captacion"
  | "web_b2b_tienda"
  | "automatizacion_medida";

interface SolutionOption {
  id: SolutionId;
  title: string;
  description: string;
  badge: string;
  icon: React.ElementType;
}

const SOLUTION_OPTIONS: SolutionOption[] = [
  {
    id: "bot_whatsapp",
    title: "Bot de WhatsApp con IA",
    description: "Atención, cotización y agenda 24/7 en segundos sin perder clientes.",
    badge: "IA 24/7",
    icon: MessageSquare,
  },
  {
    id: "sistema_captacion",
    title: "Sistema de Captación",
    description: "Landing page de alta velocidad + Google Maps + panel de leads.",
    badge: "Leads",
    icon: MapPin,
  },
  {
    id: "web_b2b_tienda",
    title: "Web Corporativa / Catálogo B2B / Tienda Online",
    description: "Sitio autoadministrable en Next.js con integración Webpay y Mercado Pago.",
    badge: "Web / E-commerce",
    icon: ShoppingBag,
  },
  {
    id: "automatizacion_medida",
    title: "Automatización Interna o Software a Medida",
    description: "Cotizadores PDF, alertas automáticas, integración de planillas y sistemas internos.",
    badge: "A medida",
    icon: Cog,
  },
];

const SCOPE_OPTIONS_BY_SOLUTION: Record<
  SolutionId,
  { id: string; title: string; description: string }[]
> = {
  bot_whatsapp: [
    {
      id: "bot_faq",
      title: "Atender consultas y responder dudas 24/7",
      description: "Respuestas inmediatas con la información real de tu empresa.",
    },
    {
      id: "bot_cotizar",
      title: "Cotizar y calificar clientes automáticamente",
      description: "Filtra interesados, recopila datos y entrega presupuestos iniciales.",
    },
    {
      id: "bot_agenda",
      title: "Agendar reuniones, citas o reservas",
      description: "Coordina horarios directo en tu calendario sin intervención manual.",
    },
    {
      id: "bot_full",
      title: "Bot completo (Atención + Cotización + Agenda)",
      description: "Flujo comercial completo de punta a punta en WhatsApp.",
    },
  ],
  sistema_captacion: [
    {
      id: "cap_local",
      title: "Captar clientes locales en Google y WhatsApp",
      description: "Posicionar tu negocio en tu ciudad y convertir visitas en mensajes.",
    },
    {
      id: "cap_ads",
      title: "Landing para campañas (Google Ads / Meta Ads)",
      description: "Página enfocada en conversión para no perder presupuesto publicitario.",
    },
    {
      id: "cap_renovar",
      title: "Renovar sitio actual para generar más leads",
      description: "Reemplazar una web lenta o antigua por un sistema rápido y medible.",
    },
    {
      id: "cap_nuevo",
      title: "Lanzar un nuevo negocio o línea de servicios",
      description: "Salir al mercado con imagen profesional y captación desde el día 1.",
    },
  ],
  web_b2b_tienda: [
    {
      id: "web_corp",
      title: "Web Corporativa B2B",
      description: "Presentación de empresa, servicios, casos y formularios de contacto.",
    },
    {
      id: "web_catalogo",
      title: "Catálogo digital autoadministrable",
      description: "Muestra productos/servicios con panel para actualizar fotos y precios.",
    },
    {
      id: "web_tienda",
      title: "Tienda Online con Webpay / Mercado Pago",
      description: "Carrito de compras y pagos automáticos 24/7 sin comisiones mensuales.",
    },
    {
      id: "web_portal",
      title: "Portal especializado (Propiedades, Vehículos o Reservas)",
      description: "Buscador avanzado, filtros dinámicos y fichas técnicas.",
    },
  ],
  automatizacion_medida: [
    {
      id: "auto_pdf",
      title: "Cotizadores y reportes PDF automáticos",
      description: "Genera cotizaciones o informes en segundos sin hacerlo a mano.",
    },
    {
      id: "auto_planillas",
      title: "Conectar WhatsApp, correo y planillas",
      description: "Elimina tareas repetitivas entre Excel, Google Sheets y tu equipo.",
    },
    {
      id: "auto_panel",
      title: "Panel interno de gestión (Clientes, Órdenes o CRM)",
      description: "Centraliza la operación diaria de tu empresa en un solo lugar.",
    },
    {
      id: "auto_custom",
      title: "Software o plataforma a medida desde cero",
      description: "Desarrollo personalizado según las reglas de tu negocio.",
    },
  ],
};

const FEATURES_BY_SOLUTION: Record<SolutionId, { id: string; title: string; description: string }[]> =
  {
    bot_whatsapp: [
      {
        id: "bot_cal",
        title: "Integración con Google Calendar / Agenda",
        description: "Reserva y confirma horas automáticamente.",
      },
      {
        id: "bot_crm",
        title: "Registro automático en Google Sheets o CRM",
        description: "Cada lead queda guardado con nombre, teléfono y requerimiento.",
      },
      {
        id: "bot_handoff",
        title: "Derivación a asesor humano",
        description: "Notifica a tu equipo cuando un cliente está listo para cerrar.",
      },
      {
        id: "bot_catalog",
        title: "Conexión con catálogo o lista de precios",
        description: "El bot responde con stock y valores actualizados.",
      },
    ],
    sistema_captacion: [
      {
        id: "cap_maps",
        title: "Optimización de ficha Google Maps (SEO Local)",
        description: "Mejora tu visibilidad en búsquedas de tu ciudad y región.",
      },
      {
        id: "cap_panel",
        title: "Panel de seguimiento de leads",
        description: "Visualiza todas las consultas en un solo panel ordenado.",
      },
      {
        id: "cap_mail",
        title: "Correos corporativos (@tuempresa.cl)",
        description: "Configuración profesional para tu dominio.",
      },
      {
        id: "cap_wa",
        title: "Flujo directo y trazable a WhatsApp",
        description: "Mensajes prellenados según el servicio que eligió el cliente.",
      },
    ],
    web_b2b_tienda: [
      {
        id: "web_pay",
        title: "Integración Webpay Plus / Mercado Pago",
        description: "Cobro con tarjetas de débito y crédito 24/7.",
      },
      {
        id: "web_admin",
        title: "Panel autoadministrable",
        description: "Actualiza productos, textos y precios sin depender de terceros.",
      },
      {
        id: "web_mail",
        title: "Correos corporativos (@tuempresa.cl)",
        description: "Cuentas corporativas para ventas y administración.",
      },
      {
        id: "web_seo",
        title: "SEO Local y Google Maps",
        description: "Arquitectura optimizada en Next.js para posicionar en Google.",
      },
    ],
    automatizacion_medida: [
      {
        id: "auto_alerts",
        title: "Alertas automáticas a WhatsApp o correo",
        description: "Notificaciones instantáneas ante nuevos eventos o tareas.",
      },
      {
        id: "auto_docs",
        title: "Generación automática de documentos PDF",
        description: "Cotizaciones, órdenes de trabajo o reportes listos para enviar.",
      },
      {
        id: "auto_api",
        title: "Integración con APIs o sistemas actuales",
        description: "Conectamos las herramientas que ya usa tu empresa.",
      },
      {
        id: "auto_roles",
        title: "Accesos y roles para tu equipo",
        description: "Permisos por usuario (administrador, ventas, operaciones).",
      },
    ],
  };

const URGENCY_OPTIONS = [
  { id: "urgente", label: "Lo antes posible" },
  { id: "este_mes", label: "Este mes" },
  { id: "evaluando", label: "Estoy evaluando opciones" },
];

export default function PricingTable() {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | "summary">(1);

  const [selectedSolution, setSelectedSolution] = useState<SolutionId | null>(null);
  const [selectedScope, setSelectedScope] = useState<string | null>(null);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [businessName, setBusinessName] = useState("");
  const [city, setCity] = useState("");
  const [urgency, setUrgency] = useState<string>("Lo antes posible");

  const handleSelectSolution = (id: SolutionId) => {
    setSelectedSolution(id);
    // Reset dependent steps so selections are always 100% coherent
    setSelectedScope(null);
    setSelectedFeatures([]);
    setTimeout(() => setStep(2), 160);
  };

  const handleSelectScope = (scopeId: string) => {
    setSelectedScope(scopeId);
    setTimeout(() => setStep(3), 160);
  };

  const handleToggleFeature = (featureId: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureId) ? prev.filter((id) => id !== featureId) : [...prev, featureId]
    );
  };

  const handleBack = () => {
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
    else if (step === 4) setStep(3);
    else if (step === "summary") setStep(4);
  };

  const handleReset = () => {
    setSelectedSolution(null);
    setSelectedScope(null);
    setSelectedFeatures([]);
    setBusinessName("");
    setCity("");
    setUrgency("Lo antes posible");
    setStep(1);
  };

  const currentSolution = SOLUTION_OPTIONS.find((s) => s.id === selectedSolution);
  const currentScopes = selectedSolution ? SCOPE_OPTIONS_BY_SOLUTION[selectedSolution] : [];
  const currentScopeObj = currentScopes.find((s) => s.id === selectedScope);
  const currentFeatureList = selectedSolution ? FEATURES_BY_SOLUTION[selectedSolution] : [];

  const selectedFeatureTitles = selectedFeatures
    .map((id) => currentFeatureList.find((f) => f.id === id)?.title)
    .filter(Boolean) as string[];

  const buildWhatsAppUrl = () => {
    const lines = [
      "¡Hola Noweb Labs! Completé el cotizador web con los datos de mi proyecto:",
      "",
      `• Solución: ${currentSolution?.title || "Por definir"}`,
      `• Objetivo / Alcance: ${currentScopeObj?.title || "Por definir"}`,
      `• Integraciones: ${
        selectedFeatureTitles.length > 0 ? selectedFeatureTitles.join(", ") : "A definir en reunión"
      }`,
      `• Plazo deseado: ${urgency}`,
    ];

    if (businessName.trim()) {
      lines.push(`• Empresa / Rubro: ${businessName.trim()}`);
    }
    if (city.trim()) {
      lines.push(`• Ciudad / Ubicación: ${city.trim()}`);
    }

    lines.push("", "Quedo atento para coordinar y recibir la propuesta.");

    return `https://wa.me/56987843957?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const getStepMeta = () => {
    if (step === 1)
      return {
        num: 1,
        title: "¿Qué solución necesita tu empresa?",
        subtitle: "Elige una opción para armar el detalle de tu proyecto.",
      };
    if (step === 2)
      return {
        num: 2,
        title: "¿Cuál es el objetivo principal?",
        subtitle: `Opciones pensadas para: ${currentSolution?.title}`,
      };
    if (step === 3)
      return {
        num: 3,
        title: "¿Qué te gustaría incluir o integrar?",
        subtitle: "Marca las opciones que necesites o continúa directamente.",
      };
    if (step === 4)
      return {
        num: 4,
        title: "Últimos datos para tu propuesta",
        subtitle: "Con esto llegas con toda la info lista a WhatsApp.",
      };
    return {
      num: 4,
      title: "Tu solicitud está lista",
      subtitle: "Envía este resumen por WhatsApp para recibir una propuesta exacta a tu medida.",
    };
  };

  const meta = getStepMeta();
  const progressPercent = step === "summary" ? 100 : (meta.num / 4) * 100;

  return (
    <section id="planes" className="w-full bg-[#FFFFFF] text-[#111111] py-20 sm:py-24">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#111111] bg-[#FFFFFF] text-[#111111] text-xs font-extrabold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FF005C]" />
            <span>Cotizador en línea · Paso {meta.num} de 4</span>
          </div>

          <h2 className="font-display m-0 text-[clamp(2.2rem,8vw,4.25rem)] leading-[0.96] uppercase text-[#000000]">
            <RevealLine key={String(step)} delay={0}>
              {meta.title}
            </RevealLine>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#444444] font-medium">
            {meta.subtitle}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="max-w-md mx-auto mb-6">
          <div className="flex items-center justify-between text-xs font-bold text-[#444444] mb-2">
            {step !== 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1 text-[#000000] hover:text-[#FF005C] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Atrás</span>
              </button>
            ) : (
              <span>Paso 1 de 4</span>
            )}
            <span>{progressPercent}%</span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#111111]/10 overflow-hidden">
            <div
              className="h-full bg-[#FF005C] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Interactive Container */}
        <div className="rounded-2xl border-2 border-[#111111] bg-[#000000] text-[#FFFFFF] p-4 sm:p-8">
          <AnimatePresence mode="wait">
            {/* STEP 1: SOLUTION */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {SOLUTION_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isSelected = selectedSolution === option.id;

                  return (
                    <button
                      type="button"
                      key={option.id}
                      onClick={() => handleSelectSolution(option.id)}
                      className={`text-left p-5 sm:p-6 rounded-xl border-2 transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                        isSelected
                          ? "border-[#FF005C] bg-[#FF005C]/15"
                          : "border-white/15 bg-[#0C0C0C] hover:border-[#FF005C]"
                      }`}
                    >
                      <div className="w-full">
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <div className="w-11 h-11 rounded-lg bg-[#FF005C] text-[#000000] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5 stroke-[2.3]" />
                          </div>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-white/10 text-[#FFFFFF]">
                            {option.badge}
                          </span>
                        </div>
                        <h3 className="m-0 text-base sm:text-lg font-extrabold text-[#FFFFFF] leading-snug">
                          {option.title}
                        </h3>
                        <p className="mt-1.5 mb-0 text-xs sm:text-sm text-[#E5E5E5]/75 leading-relaxed">
                          {option.description}
                        </p>
                      </div>

                      <div className="self-end">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            isSelected
                              ? "border-[#FF005C] bg-[#FF005C] text-[#000000]"
                              : "border-white/30 text-transparent"
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}

            {/* STEP 2: DYNAMIC COHERENT SCOPE */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {currentScopes.map((option) => {
                  const isSelected = selectedScope === option.id;

                  return (
                    <button
                      type="button"
                      key={option.id}
                      onClick={() => handleSelectScope(option.id)}
                      className={`text-left p-5 rounded-xl border-2 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                        isSelected
                          ? "border-[#FF005C] bg-[#FF005C]/15"
                          : "border-white/15 bg-[#0C0C0C] hover:border-[#FF005C]"
                      }`}
                    >
                      <div>
                        <h3 className="m-0 text-sm sm:text-base font-extrabold text-[#FFFFFF] leading-snug">
                          {option.title}
                        </h3>
                        <p className="mt-1.5 mb-0 text-xs sm:text-sm text-[#E5E5E5]/70 leading-relaxed">
                          {option.description}
                        </p>
                      </div>

                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? "border-[#FF005C] bg-[#FF005C] text-[#000000]"
                            : "border-white/30 text-transparent"
                        }`}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}

            {/* STEP 3: DYNAMIC COHERENT INTEGRATIONS */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentFeatureList.map((feature) => {
                    const isChecked = selectedFeatures.includes(feature.id);

                    return (
                      <button
                        type="button"
                        key={feature.id}
                        onClick={() => handleToggleFeature(feature.id)}
                        className={`text-left p-5 rounded-xl border-2 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                          isChecked
                            ? "border-[#FF005C] bg-[#FF005C]/15"
                            : "border-white/15 bg-[#0C0C0C] hover:border-white/40"
                        }`}
                      >
                        <div>
                          <h3 className="m-0 text-sm sm:text-base font-extrabold text-[#FFFFFF]">
                            {feature.title}
                          </h3>
                          <p className="mt-1 mb-0 text-xs sm:text-sm text-[#E5E5E5]/70">
                            {feature.description}
                          </p>
                        </div>

                        <div
                          className={`w-10 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                            isChecked ? "bg-[#FF005C]" : "bg-white/20"
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-full bg-white transition-transform ${
                              isChecked ? "translate-x-4" : "translate-x-0"
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-[#FF005C] hover:bg-[#e60053] text-[#000000] font-extrabold text-sm uppercase tracking-wide inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>
                      {selectedFeatures.length > 0
                        ? "Continuar con lo seleccionado"
                        : "Continuar al último paso"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: BUSINESS CONTEXT & TIMELINE */}
            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="max-w-2xl mx-auto space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cotizador-rubro"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E5E5E5]/80 mb-2"
                    >
                      <Building2 className="w-3.5 h-3.5 text-[#FF005C]" />
                      <span>Empresa o rubro (opcional)</span>
                    </label>
                    <input
                      id="cotizador-rubro"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Ej: Constructora, Clínica, Tienda..."
                      className="w-full px-4 py-3 rounded-lg bg-[#0C0C0C] border border-white/20 focus:border-[#FF005C] focus:outline-none text-sm text-white placeholder:text-white/35"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cotizador-ciudad"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E5E5E5]/80 mb-2"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#FF005C]" />
                      <span>Ciudad o región (opcional)</span>
                    </label>
                    <input
                      id="cotizador-ciudad"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Ej: Puerto Montt, Santiago..."
                      className="w-full px-4 py-3 rounded-lg bg-[#0C0C0C] border border-white/20 focus:border-[#FF005C] focus:outline-none text-sm text-white placeholder:text-white/35"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E5E5E5]/80 mb-2.5">
                    <Clock className="w-3.5 h-3.5 text-[#FF005C]" />
                    <span>¿Para cuándo lo necesitas?</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {URGENCY_OPTIONS.map((opt) => {
                      const active = urgency === opt.label;
                      return (
                        <button
                          type="button"
                          key={opt.id}
                          onClick={() => setUrgency(opt.label)}
                          className={`px-4 py-3 rounded-lg border-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                            active
                              ? "border-[#FF005C] bg-[#FF005C] text-[#000000]"
                              : "border-white/15 bg-[#0C0C0C] text-[#FFFFFF] hover:border-white/40"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setStep("summary")}
                    className="w-full sm:w-auto px-8 py-4 rounded-md bg-[#FF005C] hover:bg-[#e60053] text-[#000000] font-extrabold text-sm uppercase tracking-wide inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Ver resumen para WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* SUMMARY (NO PRICES — READY FOR WHATSAPP) */}
            {step === "summary" && (
              <motion.div
                key="step-summary"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-7 space-y-3">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#FF005C]">
                    Información lista para enviar
                  </div>
                  <div className="rounded-xl border border-white/15 bg-[#0C0C0C] divide-y divide-white/10 text-sm">
                    <div className="p-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-[#E5E5E5]/60 font-medium">Solución:</span>
                      <span className="font-bold text-[#FFFFFF] sm:text-right">
                        {currentSolution?.title}
                      </span>
                    </div>
                    <div className="p-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-[#E5E5E5]/60 font-medium">Objetivo:</span>
                      <span className="font-bold text-[#FFFFFF] sm:text-right">
                        {currentScopeObj?.title}
                      </span>
                    </div>
                    <div className="p-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-[#E5E5E5]/60 font-medium">Integraciones:</span>
                      <span className="font-bold text-[#FFFFFF] sm:text-right">
                        {selectedFeatureTitles.length > 0
                          ? selectedFeatureTitles.join(", ")
                          : "A definir en reunión"}
                      </span>
                    </div>
                    <div className="p-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-[#E5E5E5]/60 font-medium">Plazo:</span>
                      <span className="font-bold text-[#FFFFFF] sm:text-right">{urgency}</span>
                    </div>
                    {(businessName.trim() || city.trim()) && (
                      <div className="p-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <span className="text-[#E5E5E5]/60 font-medium">Empresa / Ciudad:</span>
                        <span className="font-bold text-[#FFFFFF] sm:text-right">
                          {[businessName.trim(), city.trim()].filter(Boolean).join(" · ")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-5 rounded-xl border border-white/15 bg-[#0C0C0C] p-6 flex flex-col justify-between gap-5 text-center">
                  <div>
                    <div className="font-display text-3xl text-[#FFFFFF] leading-tight">
                      TODO LISTO PARA COTIZAR
                    </div>
                    <p className="mt-2 mb-0 text-xs sm:text-sm text-[#E5E5E5]/75 leading-relaxed">
                      Al tocar el botón se abrirá WhatsApp con este resumen ya escrito para darte una propuesta exacta según tu proyecto.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-4 px-5 rounded-md bg-[#FF005C] hover:bg-[#e60053] text-[#000000] font-extrabold text-xs sm:text-sm uppercase tracking-wide inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>Enviar info por WhatsApp</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full py-2 text-xs font-semibold text-[#E5E5E5]/70 hover:text-[#FFFFFF] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Volver a empezar</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
