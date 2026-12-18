"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const reviews = [
  { name: "Fous Valer", time: "hace 1 mes", stars: 5, text: "Todo bien: responsable y a punto. Buen servicio y confiable." },
  { name: "Nicolás García", time: "hace 1 mes", stars: 5, text: "Totalmente recomendado. Contraté mi web en Puerto Montt y la experiencia fue excelente. Rápidos y muy claros." },
  { name: "Mediaciones Familiares", time: "hace 1 mes", stars: 5, text: "Recomendado para pymes y negocios que recién comienzan. Muy buena comunicación y apoyo en todo el proceso." },
  { name: "Camila Ríos", time: "hace 2 meses", stars: 5, text: "Me entregaron una landing que realmente convierte. Quedó hermosa y rápida. Me guiaron con el contenido." },
  { name: "Ferretería Los Lagos", time: "hace 2 meses", stars: 5, text: "Excelente atención y cumplimiento. Integraron WhatsApp y redes y ahora llegan más consultas." },
  { name: "Patricia Soto", time: "hace 3 meses", stars: 5, text: "Muy profesionales. Explican todo y responden rápido. La web quedó tal como la pedí." },
  { name: "Centro Kinésico Sur", time: "hace 3 meses", stars: 5, text: "Trabajó impecable, buen diseño y velocidad. Además dejaron todo editable con Elementor." },
  { name: "Gonzalo M.", time: "hace 4 meses", stars: 5, text: "Buenísima experiencia. Me ayudaron con el dominio, correos y el SEO base. Recomendados." },
  { name: "Panadería La Estación", time: "hace 4 meses", stars: 5, text: "Muy buena relación precio/calidad. Cumplieron plazos y quedó todo funcionando perfecto." },
  { name: "Valentina P.", time: "hace 5 meses", stars: 5, text: "Servicio rápido y ordenado. Se nota la experiencia. El soporte posterior también fue excelente." },
];

const StarIcon = () => (
  <svg className="w-4 h-4 text-[#FF005C] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 17.3l-6.18 3.7L7.5 14.3 2 9.8l7.2-.6L12 2.5l2.8 6.7 7.2.6-5.5 4.5 1.68 6.7z" />
  </svg>
);

const ReviewsScroll = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section id="resenas" className="w-full bg-[#FFFFFF] text-[#111111] py-20 sm:py-24 overflow-hidden border-t border-[#111111]/10">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 text-center mb-10 sm:mb-12">
        {/* Exact Google Badge from Reference */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-5 py-2.5 rounded-full border-2 border-[#111111] bg-[#FFFFFF]">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[#111111]">
            99 RESEÑAS EN GOOGLE · EXCELENTE
          </span>
          <div className="flex items-center gap-0.5" aria-label="5 de 5 estrellas">
            <StarIcon />
            <StarIcon />
            <StarIcon />
            <StarIcon />
            <StarIcon />
          </div>
        </div>
      </div>

      {/* Smooth Minimalist Marquee of All Real Reviews */}
      <div
        className="relative overflow-hidden py-2"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          animate={isPaused ? {} : { x: ["0%", "-50%"] }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="flex gap-5 w-max px-4"
        >
          {[...reviews, ...reviews].map((review, idx) => (
            <article
              key={idx}
              className="w-[310px] sm:w-[360px] shrink-0 rounded-2xl border border-[#111111] bg-[#FFFFFF] p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#111111] text-[#FFFFFF] flex items-center justify-center font-extrabold text-sm shrink-0">
                      {review.name[0]}
                    </div>
                    <div className="min-w-0">
                      <div className="font-extrabold text-sm text-[#111111] truncate">
                        {review.name}
                      </div>
                      <div className="text-xs text-[#444444] font-medium">
                        {review.time}
                      </div>
                    </div>
                  </div>

                  {/* Black Quote Mark */}
                  <span
                    className="font-display text-4xl leading-none text-[#111111] select-none shrink-0"
                    aria-hidden="true"
                  >
                    &rdquo;
                  </span>
                </div>

                <div className="flex items-center gap-0.5 mb-3">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </div>

                <p className="m-0 text-sm text-[#111111]/90 leading-relaxed font-normal">
                  {review.text}
                </p>
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      {/* Subtle Regional Footer Line as in Reference */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 mt-10 text-center">
        <p className="m-0 text-xs sm:text-sm font-semibold tracking-wide text-[#444444]">
          Puerto Montt · Puerto Varas · Osorno · Chile
        </p>
      </div>
    </section>
  );
};

export default ReviewsScroll;
