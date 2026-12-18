"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/56987843957?text=%C2%A1Hola%20Noweb%20Labs!%20Quiero%20cotizar%20un%20sistema%20web%20o%20automatizaci%C3%B3n%20para%20mi%20empresa.";

const navLinks = [
  { name: "Soluciones", href: "/#soluciones" },
  { name: "Proceso", href: "/#proceso" },
  { name: "Reseñas", href: "/#resenas" },
  { name: "Preguntas", href: "/#faq" },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#000000] border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Wordmark */}
        <Link
          href="/"
          className="font-display text-2xl sm:text-[26px] tracking-wide text-white hover:text-[#FF005C] transition-colors shrink-0"
          aria-label="Noweb Labs - Inicio"
        >
          NOWEB LABS
        </Link>

        {/* Center: Clean Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#E5E5E5] hover:text-[#FF005C] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right: Primary Fuchsia CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 rounded-md bg-[#FF005C] hover:bg-[#e60053] text-[#000000] font-extrabold text-xs tracking-wide uppercase transition-colors"
          >
            COTIZAR POR WHATSAPP
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-md border border-white/20 text-white hover:border-[#FF005C] transition-colors"
            aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#000000] border-t border-white/10 px-4 py-5 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2 text-base font-semibold text-[#E5E5E5] hover:text-[#FF005C] border-b border-white/10 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-2 w-full inline-flex items-center justify-center px-5 py-3 rounded-md bg-[#FF005C] hover:bg-[#e60053] text-[#000000] font-extrabold text-xs tracking-wide uppercase transition-colors"
          >
            COTIZAR POR WHATSAPP
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
