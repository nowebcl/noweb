"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart3, Users, Database, CheckCircle2, MessageSquare, Send } from "lucide-react";

const chatSequence = [
  { id: 1, sender: "client", text: "Hola, quiero cotizar una web + bot IA." },
  { id: 2, sender: "bot", text: "¡Hola! Te ayudo en segundos. ¿Qué necesita tu empresa?" },
  { id: 3, sender: "client", text: "Automatizar WhatsApp y captar leads." },
  { id: 4, sender: "bot-dark", text: "¡Listo! Reunión agendada por Google Meet." },
];

const sidebarTabs = ["Panel de Leads", "Bot WhatsApp IA", "Cotizaciones PDF", "Agenda & CRM"];

const HeroDevicesMotion = () => {
  const [visibleMessages, setVisibleMessages] = useState(2);
  const [isTyping, setIsTyping] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [chartCycle, setChartCycle] = useState(0);

  // Looping live chat animation inside the smartphone
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (visibleMessages < chatSequence.length) {
      const nextMsg = chatSequence[visibleMessages];
      if (nextMsg.sender !== "client" && !isTyping) {
        timer = setTimeout(() => setIsTyping(true), 700);
      } else {
        timer = setTimeout(() => {
          setIsTyping(false);
          setVisibleMessages((prev) => prev + 1);
        }, isTyping ? 1100 : 1200);
      }
    } else {
      // Hold completed conversation, then restart smoothly
      timer = setTimeout(() => {
        setVisibleMessages(1);
        setIsTyping(false);
        setChartCycle((c) => c + 1);
      }, 3600);
    }

    return () => clearTimeout(timer);
  }, [visibleMessages, isTyping]);

  // Subtle active tab highlight cycling inside laptop sidebar
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % sidebarTabs.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-[680px] min-w-0 mx-auto md:pr-20 lg:pr-24 overflow-hidden md:overflow-visible">
      {/* LAPTOP HARDWARE */}
      <div className="relative rounded-t-2xl border-2 border-white/20 bg-[#141414] p-2 sm:p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.9)]">
        {/* Top Camera Bezel */}
        <div className="flex items-center justify-between px-2 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FF005C]" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
          </div>
          <div className="w-2 h-2 rounded-full bg-white/15" />
          <div className="text-[9px] font-mono text-white/40">noweb.cl</div>
        </div>

        {/* Laptop Screen */}
        <div className="grid grid-cols-12 rounded-lg overflow-hidden bg-[#FFFFFF] text-[#111111] min-h-[250px] sm:min-h-[320px]">
          {/* Animated Dark Sidebar */}
          <div className="hidden sm:flex sm:col-span-4 bg-[#111111] text-white p-3.5 flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#FF005C] animate-pulse" />
                <span className="font-display text-sm tracking-wide">NOWEB LABS</span>
              </div>

              <div className="space-y-1.5 relative">
                {sidebarTabs.map((tab, idx) => {
                  const isActive = activeTab === idx;
                  return (
                    <div
                      key={tab}
                      className={`relative px-2.5 py-2 rounded-md text-[11px] font-bold transition-colors ${
                        isActive ? "text-[#000000]" : "text-white/60"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="hero-sidebar-pill"
                          transition={{ type: "spring", stiffness: 320, damping: 28 }}
                          className="absolute inset-0 rounded-md bg-[#FF005C]"
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-white/60">
              <span>Bot IA</span>
              <span className="inline-flex items-center gap-1 text-[#FF005C] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF005C] animate-ping" />
                ONLINE
              </span>
            </div>
          </div>

          {/* Main Dashboard Area */}
          <div className="col-span-12 sm:col-span-8 min-w-0 p-3 sm:p-4 flex flex-col justify-between gap-3">
            {/* Animated Top KPI Cards */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Leads", value: "Activos", icon: BarChart3, width: "86%", accent: true },
                { label: "Bot IA", value: "24/7", icon: Users, width: "100%", accent: false },
                { label: "CRM", value: "Sync", icon: Database, width: "92%", accent: true },
              ].map((kpi, idx) => {
                const Icon = kpi.icon;
                return (
                  <div
                    key={kpi.label}
                    className="rounded-lg border border-[#111111]/12 p-2 sm:p-2.5 bg-[#FAFAFA]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] sm:text-[10px] font-bold text-[#444444]">
                        {kpi.label}
                      </span>
                      <Icon
                        className={`w-3.5 h-3.5 ${kpi.accent ? "text-[#FF005C]" : "text-[#111111]"}`}
                      />
                    </div>
                    <div className="mt-1 text-[11px] sm:text-xs font-extrabold text-[#111111]">
                      {kpi.value}
                    </div>
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-black/10 overflow-hidden">
                      <motion.div
                        key={`bar-${idx}-${chartCycle}`}
                        initial={{ width: "12%" }}
                        animate={{ width: kpi.width }}
                        transition={{ duration: 1.1, delay: idx * 0.15, ease: "easeOut" }}
                        className={`h-full rounded-full ${kpi.accent ? "bg-[#FF005C]" : "bg-[#111111]"}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Animated Line Chart + Animated Donut Chart */}
            <div className="grid grid-cols-12 gap-2.5">
              {/* Live Line Chart */}
              <div className="col-span-8 rounded-lg border border-[#111111]/12 p-2.5 bg-[#FFFFFF]">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] sm:text-[10px] font-extrabold uppercase text-[#111111]">
                    Conversiones
                  </span>
                  <span className="inline-flex items-center gap-1 text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-[#FF005C] text-[#000000]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#000000] animate-pulse" />
                    EN VIVO
                  </span>
                </div>

                <svg viewBox="0 0 240 75" className="w-full h-14 sm:h-16 overflow-visible">
                  <motion.path
                    key={`area-${chartCycle}`}
                    d="M0 68 L35 52 L70 56 L108 34 L145 38 L184 18 L216 22 L236 8 L236 75 L0 75 Z"
                    fill="#FF005C"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.16 }}
                    transition={{ duration: 1.2 }}
                  />
                  <motion.path
                    key={`line-${chartCycle}`}
                    d="M0 68 L35 52 L70 56 L108 34 L145 38 L184 18 L216 22 L236 8"
                    fill="none"
                    stroke="#FF005C"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                  />
                  <motion.circle
                    cx="236"
                    cy="8"
                    r="4.5"
                    fill="#FF005C"
                    animate={{ r: [4, 6.5, 4] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  />
                </svg>
              </div>

              {/* Live Donut Chart */}
              <div className="col-span-4 rounded-lg border border-[#111111]/12 p-2.5 bg-[#FFFFFF] flex flex-col items-center justify-center">
                <svg viewBox="0 0 80 80" className="w-12 h-12 sm:w-14 sm:h-14">
                  <circle cx="40" cy="40" r="27" fill="none" stroke="#E5E5E5" strokeWidth="10" />
                  <motion.circle
                    key={`donut-${chartCycle}`}
                    cx="40"
                    cy="40"
                    r="27"
                    fill="none"
                    stroke="#FF005C"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray="170"
                    initial={{ strokeDashoffset: 170 }}
                    animate={{ strokeDashoffset: 48 }}
                    transition={{ duration: 1.3, ease: "easeOut" }}
                    transform="rotate(-90 40 40)"
                  />
                </svg>
                <span className="mt-1 text-[8px] sm:text-[9px] font-extrabold text-[#444444] uppercase">
                  Automático
                </span>
              </div>
            </div>

            {/* Animated Activity Rows */}
            <div className="rounded-lg border border-[#111111]/12 divide-y divide-[#111111]/10 text-[10px] sm:text-[11px] bg-[#FAFAFA]">
              <motion.div
                animate={{ backgroundColor: activeTab % 2 === 0 ? "#FFFFFF" : "#FAFAFA" }}
                transition={{ duration: 0.4 }}
                className="px-2.5 py-2 flex items-center justify-between gap-2 min-w-0"
              >
                <span className="font-semibold text-[#111111] flex items-center gap-1.5 min-w-0 truncate">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FF005C] shrink-0" />
                  <span className="truncate">Lead calificado por Bot WhatsApp</span>
                </span>
                <span className="font-extrabold text-[#FF005C] shrink-0 text-[9px] uppercase">
                  Ahora
                </span>
              </motion.div>
              <motion.div
                animate={{ backgroundColor: activeTab % 2 === 1 ? "#FFFFFF" : "#FAFAFA" }}
                transition={{ duration: 0.4 }}
                className="px-2.5 py-2 flex items-center justify-between gap-2 min-w-0"
              >
                <span className="font-semibold text-[#111111] flex items-center gap-1.5 min-w-0 truncate">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                  <span className="truncate">Cotización y agenda confirmada</span>
                </span>
                <span className="font-bold text-[#444444] shrink-0 text-[9px] uppercase">
                  Auto
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Laptop Aluminum Base */}
      <div className="h-3 sm:h-3.5 mx-auto w-[96%] bg-[#262626] rounded-b-xl border-x border-b border-white/20 flex items-center justify-center">
        <div className="w-16 h-1 rounded-full bg-white/20" />
      </div>

      {/* SMARTPHONE HARDWARE WITH LIVE CHAT MOTION */}
      <div className="mt-5 md:mt-0 md:absolute md:right-0 md:-bottom-3 w-full max-w-[235px] mx-auto rounded-[28px] border-2 border-white/25 bg-[#121212] p-2 shadow-[0_25px_60px_rgba(0,0,0,0.95)]">
        {/* Dynamic Island / Notch */}
        <div className="w-14 h-1.5 rounded-full bg-white/20 mx-auto mb-2" />

        <div className="rounded-[20px] bg-[#FFFFFF] text-[#111111] overflow-hidden flex flex-col h-[270px]">
          {/* Phone Chat Header */}
          <div className="bg-[#111111] text-white px-3 py-2.5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#FF005C] text-[#000000] flex items-center justify-center">
                <MessageSquare className="w-3 h-3" />
              </div>
              <div>
                <div className="text-[11px] font-extrabold leading-tight">Bot WhatsApp IA</div>
                <div className="text-[9px] text-white/65">
                  {isTyping ? "Escribiendo..." : "En línea 24/7"}
                </div>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#FF005C] animate-pulse" />
          </div>

          {/* Live Animated Chat Bubbles */}
          <div className="flex-1 p-2.5 space-y-2 overflow-hidden flex flex-col justify-end bg-[#FFFFFF]">
            <AnimatePresence initial={false}>
              {chatSequence.slice(0, visibleMessages).map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className={`max-w-[88%] rounded-xl px-2.5 py-1.5 text-[10px] leading-snug ${
                    msg.sender === "client"
                      ? "bg-[#EFEFEF] text-[#111111] font-medium rounded-tl-sm"
                      : msg.sender === "bot"
                      ? "ml-auto bg-[#FF005C] text-[#000000] font-bold rounded-tr-sm"
                      : "ml-auto bg-[#111111] text-[#FFFFFF] font-semibold rounded-tr-sm"
                  }`}
                >
                  {msg.text}
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  key="typing-indicator"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="ml-auto inline-flex items-center gap-1 px-3 py-2 rounded-xl rounded-tr-sm bg-[#FF005C]/15"
                >
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      className="w-1.5 h-1.5 rounded-full bg-[#FF005C]"
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: dot * 0.15,
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Phone Input Bar */}
          <div className="px-2.5 py-2 border-t border-black/10 flex items-center justify-between text-[9px] text-[#444444] shrink-0">
            <span>Escribe un mensaje...</span>
            <div className="w-5 h-5 rounded-full bg-[#FF005C] text-[#000000] flex items-center justify-center">
              <Send className="w-2.5 h-2.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroDevicesMotion;
