"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";
import { RevealLine } from "./RevealTitle";

const WHATSAPP_CTA_URL =
  "https://wa.me/56987843957?text=%C2%A1Hola%20Noweb%20Labs!%20Tengo%20una%20idea%20para%20mi%20empresa%20y%20quiero%20cotizarla.";

const Footer = () => {
  return (
    <footer className="w-full overflow-x-clip bg-[#000000] text-[#FFFFFF]">
      {/* 9. Big Closing CTA Block */}
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-20 sm:pt-24 pb-16 sm:pb-20 text-center">
        <h2 className="font-display m-0 text-[clamp(2.35rem,10.5vw,6.2rem)] leading-[0.94] uppercase">
          <RevealLine delay={0} className="text-[#FFFFFF]">
            CUÉNTANOS TU IDEA.
          </RevealLine>
          <RevealLine delay={0.12} className="text-[#FF005C]">
            LA HACEMOS REALIDAD.
          </RevealLine>
        </h2>

        <div className="mt-8 sm:mt-10 flex justify-center">
          <a
            href={WHATSAPP_CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto sm:min-w-[340px] inline-flex items-center justify-center px-8 py-4 rounded-md bg-[#FF005C] hover:bg-[#e60053] text-[#000000] font-extrabold text-sm sm:text-base tracking-wide uppercase transition-colors"
          >
            COTIZA POR WHATSAPP
          </a>
        </div>
      </div>

      {/* Clean Footer with Real Data & Local SEO Links */}
      <div className="border-t border-white/15">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            {/* Col 1: Brand & Contact Info */}
            <div className="space-y-3">
              <Link href="/" className="inline-block group" aria-label="Noweb Labs - Inicio">
                <Image
                  src="/logo.png"
                  alt="Noweb Labs"
                  width={160}
                  height={54}
                  className="h-11 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
                />
              </Link>
              <p className="m-0 text-xs sm:text-sm text-[#E5E5E5]/75 leading-relaxed max-w-[320px]">
                Sistemas web en Next.js, bots de WhatsApp con IA y automatización para empresas en Puerto Montt, Región de Los Lagos y todo Chile.
              </p>
              <div className="pt-2 space-y-2 text-xs text-[#E5E5E5]/85">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FF005C] shrink-0" />
                  <span>Puerto Montt, Región de Los Lagos, Chile</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#FF005C] shrink-0" />
                  <a
                    href="https://wa.me/56987843957"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF005C] transition-colors"
                  >
                    +56 9 8784 3957
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FF005C] shrink-0" />
                  <span>Lun a Vie: 09:00 - 19:00 | Sáb: 10:00 - 14:00</span>
                </div>
              </div>
            </div>

            {/* Col 2: Local SEO & Internal Routes */}
            <div className="space-y-3">
              <h3 className="m-0 text-xs font-extrabold uppercase tracking-widest text-[#FF005C]">
                Soluciones y Cobertura
              </h3>
              <ul className="m-0 p-0 list-none space-y-2 text-xs sm:text-sm text-[#E5E5E5]/80">
                <li>
                  <Link href="/diseno-web-puerto-montt" className="hover:text-[#FF005C] transition-colors">
                    Diseño de Páginas Web en Puerto Montt
                  </Link>
                </li>
                <li>
                  <Link href="/bots-whatsapp-ia" className="hover:text-[#FF005C] transition-colors">
                    Bots de WhatsApp con IA 24/7
                  </Link>
                </li>
                <li>
                  <Link href="/tiendas-online-puerto-montt" className="hover:text-[#FF005C] transition-colors">
                    Tiendas Online con Webpay y Mercado Pago
                  </Link>
                </li>
                <li>
                  <Link href="/automatizacion-empresas" className="hover:text-[#FF005C] transition-colors">
                    Automatización Interna y Software a Medida
                  </Link>
                </li>
                <li>
                  <Link href="/cotizador" className="hover:text-[#FF005C] transition-colors">
                    Cotizador Online en 4 Pasos
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Direct Channels */}
            <div className="space-y-3 md:text-right">
              <h3 className="m-0 text-xs font-extrabold uppercase tracking-widest text-[#FF005C]">
                Canales Oficiales
              </h3>
              <div className="flex flex-col md:items-end gap-2.5 text-sm">
                <a
                  href="https://www.instagram.com/noweb.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#FFFFFF] hover:text-[#FF005C] font-semibold transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#FF005C]" />
                  <span>@noweb.dev</span>
                </a>
                <a
                  href="https://www.noweb.cl"
                  className="text-[#E5E5E5]/80 hover:text-[#FF005C] font-medium transition-colors"
                >
                  noweb.cl
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E5E5E5]/60 font-medium">
            <p className="m-0">© 2026 Noweb Labs · Puerto Montt, Región de Los Lagos, Chile.</p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/noweb.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF] transition-colors"
              >
                @noweb.dev
              </a>
              <span>·</span>
              <a href="https://www.noweb.cl" className="hover:text-[#FFFFFF] transition-colors">
                noweb.cl
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
