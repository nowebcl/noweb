"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Ban,
  BedDouble,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Flame,
  KeyRound,
  Lock,
  LogOut,
  MapPin,
  MessageSquare,
  PawPrint,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Trash2,
  Trees,
  Users,
  Waves,
  Wifi,
  X,
} from "lucide-react";

interface Booking {
  id: string;
  guestName: string;
  guestPhone: string;
  guests: number;
  checkInDay: number;
  checkOutDay: number;
  nights: number;
  total: number;
  paymentMethod: "Webpay Plus" | "Mercado Pago";
  status: "Confirmada" | "Cancelada";
  createdAt: string;
}

const PHOTOS = [
  { src: "/lago-natri/01-portada.jpg", caption: "Mi Refugio del Lago Natri · Chonchi, Chiloé" },
  { src: "/lago-natri/02-frente-lago.jpg", caption: "Frente de la casa, entre el bosque nativo y el lago" },
  { src: "/lago-natri/03-atardecer.jpg", caption: "Puesta de sol en el Lago Natri" },
  { src: "/lago-natri/04-kayak.jpg", caption: "Kayak de uso libre directo desde la orilla" },
  { src: "/lago-natri/05-terraza.jpg", caption: "Terraza amplia y entorno natural privado" },
  { src: "/lago-natri/06-hab1.jpg", caption: "Habitación 1 · 1 cama doble con baño en suite (1er piso)" },
  { src: "/lago-natri/07-hab2.jpg", caption: "Habitación 2 · 4 camas individuales (2do piso)" },
  { src: "/lago-natri/08-hab3.jpg", caption: "Habitación 3 · 4 camas individuales (2do piso)" },
];

const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "NAT-201",
    guestName: "Familia Morales",
    guestPhone: "+56 9 7412 8890",
    guests: 6,
    checkInDay: 3,
    checkOutDay: 6,
    nights: 3,
    total: 480000,
    paymentMethod: "Webpay Plus",
    status: "Confirmada",
    createdAt: "Hoy · 10:15",
  },
  {
    id: "NAT-202",
    guestName: "Javiera & Amigos",
    guestPhone: "+56 9 8234 5109",
    guests: 8,
    checkInDay: 14,
    checkOutDay: 18,
    nights: 4,
    total: 640000,
    paymentMethod: "Mercado Pago",
    status: "Confirmada",
    createdAt: "Ayer · 19:30",
  },
];

const DEMO_USER = "daniel@lagonatri.cl";
const DEMO_PASS = "natri2026";
const MONTH_LABEL = "Enero 2027";
const DAYS_IN_MONTH = 31;

const formatCLP = (n: number) => `$${n.toLocaleString("es-CL")}`;

/* Bespoke Minimalist Logo for Mi Refugio del Lago Natri */
const NatriLogo = ({ compact = false }: { compact?: boolean }) => (
  <div className="flex items-center gap-2.5 min-w-0">
    <div className="w-9 h-9 rounded-xl bg-[#1C382B] text-[#FFFFFF] flex items-center justify-center shrink-0">
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12L12 4l9 8" />
        <path d="M6 10.5V16h12v-5.5" />
        <path d="M3 19.5c2 0 2-1.2 4-1.2s2 1.2 4 1.2 2-1.2 4-1.2 2 1.2 4 1.2" />
      </svg>
    </div>
    <div className="min-w-0 leading-tight">
      <div className={`font-bold tracking-tight text-[#111111] truncate ${compact ? "text-xs sm:text-sm" : "text-sm"}`}>
        Mi Refugio del Lago Natri
      </div>
      <div className="text-[11px] text-[#6B7280] truncate">
        Chonchi · Isla de Chiloé
      </div>
    </div>
  </div>
);

export default function RefugioLagoNatriDemo() {
  const [viewMode, setViewMode] = useState<"public" | "admin">("public");

  // Live synced state (Public <-> Admin)
  const [pricePerNight, setPricePerNight] = useState<number>(160000);
  const [minNights, setMinNights] = useState<number>(3);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [manualBlocks, setManualBlocks] = useState<number[]>([9, 10, 24]);

  // Gallery state
  const [photoIdx, setPhotoIdx] = useState(0);
  const [showFullDesc, setShowFullDesc] = useState(false);

  // Guest booking state
  const [checkIn, setCheckIn] = useState<number | null>(null);
  const [checkOut, setCheckOut] = useState<number | null>(null);
  const [guests, setGuests] = useState<number>(4);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"Webpay Plus" | "Mercado Pago">("Webpay Plus");
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Admin state
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [adminTab, setAdminTab] = useState<"reservas" | "calendario" | "tarifa">("reservas");

  const unavailableDays = useMemo(() => {
    const set = new Set<number>(manualBlocks);
    bookings
      .filter((b) => b.status === "Confirmada")
      .forEach((b) => {
        for (let d = b.checkInDay; d < b.checkOutDay; d++) set.add(d);
      });
    return set;
  }, [bookings, manualBlocks]);

  const handleDayClick = (day: number) => {
    if (unavailableDays.has(day)) return;
    setFormError(null);

    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(day);
      setCheckOut(null);
      return;
    }

    if (day <= checkIn) {
      setCheckIn(day);
      setCheckOut(null);
      return;
    }

    if (day - checkIn < minNights) {
      setFormError(`La estadía mínima es de ${minNights} noches.`);
      return;
    }

    for (let d = checkIn; d < day; d++) {
      if (unavailableDays.has(d)) {
        setFormError("Hay fechas ocupadas en medio. Elige un rango libre.");
        return;
      }
    }
    setCheckOut(day);
  };

  const nights = checkIn && checkOut ? checkOut - checkIn : 0;
  const totalAmount = nights * pricePerNight;

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!checkIn || !checkOut) {
      setFormError(`Selecciona entrada y salida (mínimo ${minNights} noches).`);
      return;
    }
    if (!guestName.trim() || !guestPhone.trim()) {
      setFormError("Ingresa tu nombre y WhatsApp para confirmar.");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const created: Booking = {
        id: `NAT-${Math.floor(210 + Math.random() * 780)}`,
        guestName: guestName.trim(),
        guestPhone: guestPhone.trim(),
        guests,
        checkInDay: checkIn,
        checkOutDay: checkOut,
        nights,
        total: totalAmount,
        paymentMethod,
        status: "Confirmada",
        createdAt: "Recién ahora",
      };
      setBookings((prev) => [created, ...prev]);
      setConfirmedBooking(created);
      setIsProcessing(false);
      setCheckIn(null);
      setCheckOut(null);
    }, 850);
  };

  const buildWhatsAppUrl = (b: Booking) => {
    const msg = `¡Hola Daniel! Acabo de confirmar mi reserva directa en Mi Refugio del Lago Natri (${b.id}):

• Fechas: ${b.checkInDay} al ${b.checkOutDay} de ${MONTH_LABEL} (${b.nights} noches)
• Huéspedes: ${b.guests} personas
• Nombre: ${b.guestName}
• Total pagado: ${formatCLP(b.total)} (${b.paymentMethod})

Quedo atento a las indicaciones de llegada a El Pulputo, Chonchi.`;
    return `https://wa.me/56987843957?text=${encodeURIComponent(msg)}`;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginUser.trim().toLowerCase() === DEMO_USER && loginPass.trim() === DEMO_PASS) {
      setIsAdminLoggedIn(true);
      setLoginError(null);
    } else {
      setLoginError("Datos incorrectos. Usa daniel@lagonatri.cl / natri2026.");
    }
  };

  const handleToggleManualBlock = (day: number) => {
    const isBooked = bookings.some(
      (b) => b.status === "Confirmada" && day >= b.checkInDay && day < b.checkOutDay
    );
    if (isBooked) return;
    setManualBlocks((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "Cancelada" } : b)));
  };

  const activeBookings = bookings.filter((b) => b.status === "Confirmada");
  const totalRevenue = activeBookings.reduce((sum, b) => sum + b.total, 0);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] pb-20 lg:pb-0">
      {/* Ultra-Clean Minimalist Header */}
      <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur border-b border-[#EFEFEF]">
        <div className="max-w-[1040px] mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <NatriLogo compact />

          <div className="flex items-center p-1 rounded-full bg-[#F5F5F5] border border-[#E5E7EB] shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("public")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                viewMode === "public"
                  ? "bg-[#FFFFFF] text-[#111111] shadow-sm"
                  : "text-[#6B7280]"
              }`}
            >
              Reservar
            </button>
            <button
              type="button"
              onClick={() => setViewMode("admin")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1 transition-all cursor-pointer ${
                viewMode === "admin"
                  ? "bg-[#1C382B] text-[#FFFFFF] shadow-sm"
                  : "text-[#6B7280]"
              }`}
            >
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </header>

      {/* =========================================================
          PUBLIC GUEST VIEW (ULTRA-MINIMALIST & MOBILE-FIRST)
         ========================================================= */}
      {viewMode === "public" && (
        <main className="max-w-[1040px] mx-auto px-4 pt-5 pb-12 sm:py-10">
          {/* Swipeable / Minimalist Photo Carousel */}
          <div className="relative rounded-2xl overflow-hidden bg-[#F5F5F5] aspect-[4/3] sm:aspect-[16/9]">
            <img
              src={PHOTOS[photoIdx].src}
              alt={PHOTOS[photoIdx].caption}
              className="w-full h-full object-cover"
            />

            {/* Top Left Minimal Badge */}
            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FFFFFF]/92 backdrop-blur text-[11px] font-bold text-[#111111] shadow-sm">
              Reserva directa · 0% comisión
            </div>

            {/* Photo Counter */}
            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#111111]/75 text-[#FFFFFF] text-[11px] font-semibold">
              {photoIdx + 1} / {PHOTOS.length}
            </div>

            {/* Prev / Next Buttons */}
            <button
              type="button"
              onClick={() => setPhotoIdx((i) => (i === 0 ? PHOTOS.length - 1 : i - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#111111] flex items-center justify-center shadow cursor-pointer"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setPhotoIdx((i) => (i === PHOTOS.length - 1 ? 0 : i + 1))}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#111111] flex items-center justify-center shadow cursor-pointer"
              aria-label="Siguiente foto"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption + Mini Thumbnails */}
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <p className="m-0 text-xs text-[#6B7280] truncate">{PHOTOS[photoIdx].caption}</p>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {PHOTOS.map((p, idx) => (
              <button
                type="button"
                key={p.src}
                onClick={() => setPhotoIdx(idx)}
                className={`w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                  idx === photoIdx ? "border-[#1C382B]" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img src={p.src} alt={p.caption} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main Grid: Property Details (Left) + Booking Card (Right) */}
          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Clean Property Information */}
            <div className="lg:col-span-7 space-y-7">
              {/* Title & Core Facts */}
              <div className="pb-6 border-b border-[#EFEFEF]">
                <div className="flex items-center gap-2 text-xs text-[#6B7280] font-medium mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1C382B]" />
                  <span>El Pulputo, Chonchi · Isla Grande de Chiloé</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111] m-0">
                  Mi Refugio del Lago Natri: casa frente al lago
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#4B5563]">
                  <span>10 huéspedes</span>
                  <span>·</span>
                  <span>3 habitaciones</span>
                  <span>·</span>
                  <span>9 camas</span>
                  <span>·</span>
                  <span>2 baños</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#111111]">
                    <Star className="w-3.5 h-3.5 fill-[#111111] text-[#111111]" /> 5,0
                  </span>
                </div>
              </div>

              {/* Essential Highlights (Minimal Grid) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { icon: Waves, label: "Frente al Lago Natri" },
                  { icon: Trees, label: "Kayak de uso libre" },
                  { icon: Flame, label: "Estufa + leña incluida" },
                  { icon: Wifi, label: "Wifi + escritorio" },
                  { icon: Car, label: "4 estacionamientos" },
                  { icon: PawPrint, label: "Acepta mascotas" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFAFA] border border-[#F0F0F0] text-xs font-semibold text-[#111111]"
                  >
                    <Icon className="w-4 h-4 text-[#1C382B] shrink-0" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="space-y-3 pb-6 border-b border-[#EFEFEF]">
                <h2 className="text-base font-bold text-[#111111] m-0">Acerca del refugio</h2>
                <p className="m-0 text-sm text-[#4B5563] leading-relaxed">
                  Casa familiar frente al Lago Natri, en Chonchi (Chiloé), rodeada de bosque nativo. Hasta 10 huéspedes, 3 dormitorios, 2 baños, cocina equipada, terraza con vista al lago, estufa a leña de combustión lenta con toda la leña que necesites, lavadora y secadora.
                </p>

                {showFullDesc && (
                  <div className="space-y-2.5 text-sm text-[#4B5563] leading-relaxed pt-1">
                    <p className="m-0">
                      <strong>Exteriores y familia:</strong> Kayak equipado de uso libre directo desde la orilla, jardines y bosque nativo, parque infantil con columpios, balancín, resbalín, pequeño canopy y cama elástica.
                    </p>
                    <p className="m-0">
                      <strong>Horarios y llegada:</strong> Check-in autónomo con caja de llaves entre 16:00 y 20:00 hrs · Check-out hasta las 11:00 hrs. Prohibido fumar en el interior y fiestas masivas.
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setShowFullDesc((v) => !v)}
                  className="text-xs font-bold text-[#1C382B] underline cursor-pointer"
                >
                  {showFullDesc ? "Mostrar menos" : "Leer más detalles"}
                </button>
              </div>

              {/* Sleeping Arrangement */}
              <div className="pb-6 border-b border-[#EFEFEF]">
                <h2 className="text-base font-bold text-[#111111] mb-3 m-0">¿Dónde vas a dormir?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { room: "Habitación 1", detail: "1 cama doble · Baño en suite (1er piso)" },
                    { room: "Habitación 2", detail: "4 camas individuales (2do piso)" },
                    { room: "Habitación 3", detail: "4 camas individuales (2do piso)" },
                  ].map((r) => (
                    <div key={r.room} className="p-4 rounded-xl border border-[#EFEFEF] bg-[#FFFFFF]">
                      <BedDouble className="w-5 h-5 text-[#1C382B] mb-2" />
                      <div className="text-sm font-bold text-[#111111]">{r.room}</div>
                      <div className="text-xs text-[#6B7280] mt-0.5">{r.detail}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real Host & Review */}
              <div className="rounded-2xl bg-[#FAFAFA] border border-[#EFEFEF] p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#111111]">Anfitrión: Daniel</div>
                    <div className="text-xs text-[#6B7280]">Castro, Chiloé · Responde en menos de 1 hora</div>
                  </div>
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E5E7EB] text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-[#111111]" /> 5,0
                  </div>
                </div>
                <p className="m-0 text-xs sm:text-sm text-[#374151] italic leading-relaxed">
                  &ldquo;Estupenda estadía en el chalet de Daniel. En plena naturaleza y en un entorno tranquilo. ¡Un jardín increíble para los niños! Daniel es muy atento y responde con rapidez.&rdquo;
                </p>
                <div className="text-[11px] font-semibold text-[#6B7280]">— Charlotte · Reseña verificada</div>
              </div>
            </div>

            {/* Right Column: Minimalist Booking Card */}
            <div id="reservar-ahora" className="lg:col-span-5">
              {/* Confirmed Banner */}
              {confirmedBooking && (
                <div className="mb-5 rounded-2xl border border-[#16A34A]/30 bg-[#F0FDF4] p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#15803D] font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>¡Reserva confirmada ({confirmedBooking.id})!</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setConfirmedBooking(null)}
                      className="text-[#6B7280] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="m-0 text-xs text-[#374151] leading-relaxed">
                    Del <strong>{confirmedBooking.checkInDay} al {confirmedBooking.checkOutDay} de {MONTH_LABEL}</strong> ({confirmedBooking.nights} noches) · <strong>{formatCLP(confirmedBooking.total)}</strong>. Fechas bloqueadas al instante.
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      href={buildWhatsAppUrl(confirmedBooking)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-[#1C382B] text-white text-xs font-bold inline-flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4 text-[#25D366]" />
                      <span>Enviar comprobante al WhatsApp de Daniel</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setViewMode("admin")}
                      className="w-full py-2 text-xs font-bold text-[#1C382B] underline cursor-pointer"
                    >
                      Ver esta reserva en el Panel Admin →
                    </button>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleConfirmBooking}
                className="rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_12px_40px_rgba(0,0,0,0.06)] space-y-5 lg:sticky lg:top-24"
              >
                {/* Price Header */}
                <div className="flex items-baseline justify-between pb-4 border-b border-[#EFEFEF]">
                  <div>
                    <span className="text-2xl font-extrabold text-[#111111]">
                      {formatCLP(pricePerNight)}
                    </span>
                    <span className="text-xs text-[#6B7280] ml-1">/ noche</span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#1C382B] bg-[#1C382B]/10 px-2.5 py-1 rounded-full">
                    Mín. {minNights} noches
                  </span>
                </div>

                {/* Compact Interactive Calendar */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-bold text-[#111111] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#1C382B]" />
                      {MONTH_LABEL}
                    </span>
                    <span className="text-[11px] text-[#6B7280]">
                      {checkIn && checkOut
                        ? `${checkIn} al ${checkOut} (${nights} noches)`
                        : checkIn
                        ? `Entrada día ${checkIn} · Elige salida`
                        : "Toca entrada y salida"}
                    </span>
                  </div>

                  <div className="grid grid-cols-7 gap-1 mb-1.5 text-center text-[10px] font-semibold text-[#9CA3AF]">
                    {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
                      <div key={i}>{d}</div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1).map((day) => {
                      const isBlocked = unavailableDays.has(day);
                      const isStart = checkIn === day;
                      const isEnd = checkOut === day;
                      const isInRange =
                        checkIn !== null && checkOut !== null && day > checkIn && day < checkOut;

                      return (
                        <button
                          type="button"
                          key={day}
                          disabled={isBlocked}
                          onClick={() => handleDayClick(day)}
                          className={`h-9 rounded-lg text-xs font-semibold transition-all flex items-center justify-center ${
                            isBlocked
                              ? "bg-[#F3F4F6] text-[#B0B7C3] line-through cursor-not-allowed"
                              : isStart || isEnd
                              ? "bg-[#1C382B] text-[#FFFFFF] cursor-pointer"
                              : isInRange
                              ? "bg-[#1C382B]/12 text-[#1C382B] cursor-pointer"
                              : "bg-[#FFFFFF] border border-[#EFEFEF] text-[#111111] hover:border-[#1C382B] cursor-pointer"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Simple Mobile-Friendly Inputs */}
                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Tu nombre completo"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] focus:border-[#1C382B] focus:outline-none text-sm"
                  />

                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="WhatsApp (+56 9...)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] focus:border-[#1C382B] focus:outline-none text-sm"
                    />
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#E5E7EB] focus:border-[#1C382B] focus:outline-none text-sm bg-white"
                    >
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "huésped" : "huéspedes"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="grid grid-cols-2 gap-2">
                  {(["Webpay Plus", "Mercado Pago"] as const).map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setPaymentMethod(m)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        paymentMethod === m
                          ? "border-[#1C382B] bg-[#1C382B] text-[#FFFFFF]"
                          : "border-[#E5E7EB] bg-[#FFFFFF] text-[#374151]"
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>{m}</span>
                    </button>
                  ))}
                </div>

                {/* Total Summary */}
                <div className="rounded-xl bg-[#FAFAFA] p-3.5 space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#4B5563]">
                    <span>
                      {nights > 0
                        ? `${formatCLP(pricePerNight)} × ${nights} noches`
                        : "Selecciona fechas"}
                    </span>
                    <span className="font-semibold text-[#111111]">{formatCLP(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between text-[#15803D] font-semibold">
                    <span>Comisión por servicio</span>
                    <span>$0 (Directo)</span>
                  </div>
                  <div className="pt-1.5 border-t border-[#E5E7EB] flex justify-between text-sm font-extrabold text-[#111111]">
                    <span>Total</span>
                    <span>{formatCLP(totalAmount)}</span>
                  </div>
                </div>

                {formError && (
                  <div className="text-xs font-semibold text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-3.5 py-2.5">
                    {formError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3.5 rounded-xl bg-[#1C382B] hover:bg-[#14291F] disabled:opacity-60 text-[#FFFFFF] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isProcessing ? "Confirmando pago..." : "Pagar y reservar (Demo)"}</span>
                </button>

                <div className="flex items-center justify-center gap-3 text-[11px] text-[#6B7280]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Check-in 16:00–20:00
                  </span>
                  <span>·</span>
                  <span>Check-out 11:00</span>
                </div>
              </form>
            </div>
          </div>

          {/* Mobile Sticky Bottom Quick-Book Bar */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#FFFFFF]/95 backdrop-blur border-t border-[#E5E7EB] px-4 py-3 flex items-center justify-between">
            <div>
              <div className="text-sm font-extrabold text-[#111111]">
                {nights > 0 ? formatCLP(totalAmount) : `${formatCLP(pricePerNight)} / noche`}
              </div>
              <div className="text-[11px] text-[#6B7280]">
                {nights > 0 ? `${nights} noches · 0% comisión` : `Mínimo ${minNights} noches · Directo`}
              </div>
            </div>
            <a
              href="#reservar-ahora"
              className="px-5 py-2.5 rounded-xl bg-[#1C382B] text-[#FFFFFF] text-xs font-bold"
            >
              Reservar
            </a>
          </div>
        </main>
      )}

      {/* =========================================================
          MOBILE-FIRST OWNER ADMIN PANEL (DANIEL)
         ========================================================= */}
      {viewMode === "admin" && (
        <main className="max-w-[680px] mx-auto px-4 py-8 sm:py-12">
          {!isAdminLoggedIn ? (
            <div className="max-w-[400px] mx-auto rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-6 sm:p-7 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#1C382B] text-[#FFFFFF] flex items-center justify-center mb-4">
                <KeyRound className="w-5 h-5" />
              </div>

              <h1 className="text-xl font-extrabold text-[#111111] m-0">
                Acceso Anfitrión
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-[#6B7280] m-0">
                Administra reservas, precios y fechas bloqueadas directo desde tu teléfono.
              </p>

              {/* Demo Credentials Box */}
              <div className="mt-5 p-3.5 rounded-xl bg-[#FAFAFA] border border-[#E5E7EB] text-xs space-y-1">
                <div className="font-bold text-[#111111]">Usuario y clave de demo:</div>
                <div className="font-mono text-[#4B5563]">Usuario: {DEMO_USER}</div>
                <div className="font-mono text-[#4B5563]">Clave: {DEMO_PASS}</div>
                <button
                  type="button"
                  onClick={() => {
                    setLoginUser(DEMO_USER);
                    setLoginPass(DEMO_PASS);
                    setLoginError(null);
                  }}
                  className="mt-1.5 inline-flex items-center gap-1 text-[#1C382B] font-bold underline cursor-pointer"
                >
                  Rellenar con 1 toque →
                </button>
              </div>

              <form onSubmit={handleLogin} className="mt-5 space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">Usuario</label>
                  <input
                    type="email"
                    value={loginUser}
                    onChange={(e) => setLoginUser(e.target.value)}
                    placeholder={DEMO_USER}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D1D5DB] focus:border-[#1C382B] focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">Contraseña</label>
                  <input
                    type="password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D1D5DB] focus:border-[#1C382B] focus:outline-none text-sm"
                  />
                </div>

                {loginError && (
                  <div className="text-xs font-semibold text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-3 py-2">
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#1C382B] hover:bg-[#14291F] text-[#FFFFFF] text-sm font-bold cursor-pointer"
                >
                  Entrar al Panel
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Mobile-App Style Admin Header */}
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#6B7280]">Hola, Daniel</div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-[#111111] m-0">
                    Mi Refugio del Lago Natri
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAdminLoggedIn(false)}
                  className="px-3 py-2 rounded-xl bg-[#F3F4F6] text-xs font-bold text-[#111111] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Salir</span>
                </button>
              </div>

              {/* Compact 3-Metric Strip */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] p-3.5">
                  <div className="text-[11px] font-semibold text-[#6B7280]">Ingresos</div>
                  <div className="text-base sm:text-lg font-extrabold text-[#111111] mt-0.5">
                    {formatCLP(totalRevenue)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] p-3.5">
                  <div className="text-[11px] font-semibold text-[#6B7280]">Reservas</div>
                  <div className="text-base sm:text-lg font-extrabold text-[#111111] mt-0.5">
                    {activeBookings.length} activas
                  </div>
                </div>
                <div className="rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] p-3.5">
                  <div className="text-[11px] font-semibold text-[#6B7280]">Comisión</div>
                  <div className="text-base sm:text-lg font-extrabold text-[#15803D] mt-0.5">
                    $0 (0%)
                  </div>
                </div>
              </div>

              {/* Big Thumb-Friendly Mobile Tabs */}
              <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-[#F3F4F6]">
                {[
                  { id: "reservas", label: "Reservas", icon: Users },
                  { id: "calendario", label: "Fechas", icon: Calendar },
                  { id: "tarifa", label: "Tarifa", icon: SlidersHorizontal },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    type="button"
                    key={id}
                    onClick={() => setAdminTab(id as "reservas" | "calendario" | "tarifa")}
                    className={`py-2.5 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      adminTab === id
                        ? "bg-[#FFFFFF] text-[#111111] shadow-sm"
                        : "text-[#6B7280]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              {/* TAB 1: BOOKINGS */}
              {adminTab === "reservas" && (
                <div className="space-y-3">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-[#6B7280]">{b.id}</span>
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                              b.status === "Confirmada"
                                ? "bg-[#DCFCE7] text-[#166534]"
                                : "bg-[#FEE2E2] text-[#991B1B]"
                            }`}
                          >
                            {b.status}
                          </span>
                        </div>
                        <span className="text-sm font-extrabold text-[#111111]">
                          {formatCLP(b.total)}
                        </span>
                      </div>

                      <div>
                        <div className="text-sm font-bold text-[#111111]">{b.guestName}</div>
                        <div className="text-xs text-[#6B7280] mt-0.5">
                          {b.checkInDay} al {b.checkOutDay} de {MONTH_LABEL} ({b.nights} noches) · {b.guests} huéspedes · {b.paymentMethod}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-[#F3F4F6]">
                        <a
                          href={`https://wa.me/${b.guestPhone.replace(/\D/g, "") || "56987843957"}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 px-3 rounded-xl bg-[#1C382B] text-[#FFFFFF] text-xs font-bold inline-flex items-center justify-center gap-1.5"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                          <span>WhatsApp huésped</span>
                        </a>

                        {b.status === "Confirmada" && (
                          <button
                            type="button"
                            onClick={() => handleCancelBooking(b.id)}
                            className="py-2 px-3 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#DC2626] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Liberar</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 2: 1-TAP CALENDAR BLOCKING */}
              {adminTab === "calendario" && (
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 sm:p-5 space-y-4">
                  <div>
                    <h2 className="text-sm font-bold text-[#111111] m-0">
                      Bloquear o liberar fechas · {MONTH_LABEL}
                    </h2>
                    <p className="text-xs text-[#6B7280] mt-1 m-0">
                      Toca cualquier día para bloquearlo al instante (si reservan por Airbnb o teléfono).
                    </p>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5">
                    {Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1).map((day) => {
                      const isBooked = bookings.some(
                        (b) => b.status === "Confirmada" && day >= b.checkInDay && day < b.checkOutDay
                      );
                      const isManual = manualBlocks.includes(day);

                      return (
                        <button
                          type="button"
                          key={day}
                          disabled={isBooked}
                          onClick={() => handleToggleManualBlock(day)}
                          className={`h-12 rounded-xl border text-xs font-bold flex flex-col items-center justify-center transition-all ${
                            isBooked
                              ? "bg-[#DCFCE7] border-[#86EFAC] text-[#166534] cursor-not-allowed"
                              : isManual
                              ? "bg-[#111111] border-[#111111] text-[#FFFFFF] cursor-pointer"
                              : "bg-[#FFFFFF] border-[#E5E7EB] text-[#111111] cursor-pointer"
                          }`}
                        >
                          <span>{day}</span>
                          <span className="text-[9px] font-semibold">
                            {isBooked ? "Pagado" : isManual ? "Bloq." : "Libre"}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-3 text-[11px] text-[#6B7280]">
                    <span className="inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-[#16A34A]" /> Verde = Pagado
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Ban className="w-3.5 h-3.5 text-[#111111]" /> Negro = Bloqueado manual
                    </span>
                  </div>
                </div>
              )}

              {/* TAB 3: LIVE PRICE & MIN-NIGHTS CONTROL */}
              {adminTab === "tarifa" && (
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-5 space-y-5">
                  <div>
                    <h2 className="text-sm font-bold text-[#111111] m-0">
                      Tarifa y reglas en vivo
                    </h2>
                    <p className="text-xs text-[#6B7280] mt-1 m-0">
                      Cualquier cambio aquí se refleja al instante en tu página de reservas.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#374151] mb-1.5">
                        Precio por noche (CLP)
                      </label>
                      <input
                        type="number"
                        step={5000}
                        min={50000}
                        value={pricePerNight}
                        onChange={(e) => setPricePerNight(Number(e.target.value) || 160000)}
                        className="w-full px-4 py-3 rounded-xl border border-[#D1D5DB] focus:border-[#1C382B] focus:outline-none text-base font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#374151] mb-1.5">
                        Estadía mínima (noches)
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {[1, 2, 3, 4].map((n) => (
                          <button
                            type="button"
                            key={n}
                            onClick={() => setMinNights(n)}
                            className={`py-2.5 rounded-xl border text-xs font-bold cursor-pointer ${
                              minNights === n
                                ? "bg-[#1C382B] border-[#1C382B] text-[#FFFFFF]"
                                : "bg-[#FFFFFF] border-[#E5E7EB] text-[#111111]"
                            }`}
                          >
                            {n} {n === 1 ? "noche" : "noches"}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setViewMode("public")}
                    className="w-full py-3 rounded-xl bg-[#1C382B] text-[#FFFFFF] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Ver cambios aplicados en la web</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {/* Subtle Noweb Attribution */}
      <footer className="mt-10 border-t border-[#EFEFEF] bg-[#FAFAFA]">
        <div className="max-w-[1040px] mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B7280]">
          <span>
            Demo creada para <strong>Mi Refugio del Lago Natri</strong> por{" "}
            <Link href="/" className="font-bold text-[#111111] hover:text-[#FF005C]">
              Noweb Labs
            </Link>
          </span>
          <a
            href="https://wa.me/56987843957?text=%C2%A1Hola%20Noweb%20Labs!%20Vi%20la%20demo%20de%20Mi%20Refugio%20del%20Lago%20Natri%20y%20quiero%20activar%20mi%20sistema%20de%20reservas."
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-[#111111] text-[#FFFFFF] font-bold"
          >
            Activar mi sitio propio →
          </a>
        </div>
      </footer>
    </div>
  );
}
