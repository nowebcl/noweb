"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { RevealLine } from "./RevealTitle";
import HeroDevicesMotion from "./HeroDevicesMotion";

const WHATSAPP_HERO_URL =
  "https://wa.me/56987843957?text=%C2%A1Hola%20Noweb%20Labs!%20Quiero%20cotizar%20un%20sistema%20web%20o%20bot%20con%20IA%20para%20mi%20empresa.";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#000000] text-white flex flex-col justify-between overflow-hidden">
      {/* Top Bar: Original Logo Centered Only (No Menu, No Top Button) */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 pt-7 sm:pt-9 flex items-center justify-center"
      >
        <Link
          href="/"
          className="inline-flex items-center group"
          aria-label="Noweb Labs - Inicio"
        >
          <Image
            src="/logo.png"
            alt="Noweb Labs"
            width={200}
            height={66}
            priority
            className="h-14 sm:h-16 lg:h-18 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
      </motion.div>

      {/* Main Split Above-the-Fold Hero */}
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-10 lg:py-6 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column: Animated Display Headline & CTAs */}
          <div className="lg:col-span-6 min-w-0 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-[#0C0C0C] text-[#E5E5E5] text-xs font-semibold mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-[#FF005C]" />
              <span>Puerto Montt · Región de Los Lagos · Chile</span>
            </motion.div>

            <h1 className="font-display m-0 text-[clamp(2.35rem,11vw,5.9rem)] leading-[0.94] tracking-[-0.01em] uppercase break-words">
              <RevealLine immediate delay={0.08} className="text-[#FFFFFF]">
                SISTEMAS WEB E IA
              </RevealLine>
              <RevealLine immediate delay={0.18} className="text-[#FF005C]">
                PARA EMPRESAS.
              </RevealLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 mx-auto lg:mx-0 max-w-[520px] text-[#E5E5E5] text-base sm:text-lg leading-relaxed font-normal"
            >
              Automatización, bots de WhatsApp y desarrollo a medida en Puerto Montt y todo Chile.
            </motion.p>

            {/* Primary + Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center lg:items-center justify-center lg:justify-start gap-4"
            >
              <a
                href={WHATSAPP_HERO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-md bg-[#FF005C] hover:bg-[#e60053] text-[#000000] font-extrabold text-sm sm:text-base tracking-wide uppercase transition-colors"
              >
                COTIZA POR WHATSAPP
              </a>

              <a
                href="#soluciones"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#E5E5E5] hover:text-[#FF005C] transition-colors"
              >
                <span>Ver soluciones</span>
                <span aria-hidden="true">→</span>
              </a>
            </motion.div>

            {/* Trust Micro-bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-7 pt-5 border-t border-white/10 inline-flex items-center gap-2.5 text-xs sm:text-sm text-[#E5E5E5]/80 font-medium"
            >
              <span className="text-[#FF005C] tracking-tight" aria-hidden="true">
                ★★★★★
              </span>
              <span>99 reseñas en Google · Excelente</span>
            </motion.div>
          </div>

          {/* Right Column: Live Animated Devices with Internal UI Motion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 min-w-0 w-full flex items-center justify-center"
          >
            <HeroDevicesMotion />
          </motion.div>
        </div>
      </div>

      {/* Bottom Spacer */}
      <div className="h-4 sm:h-6" />
    </section>
  );
};

export default Hero;
