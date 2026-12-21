"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Check,
  CheckCircle2,
  CreditCard,
  Lock,
  LogOut,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Trash2,
  User,
  Users,
  X,
  ArrowRight,
  KeyRound,
  Ban,
} from "lucide-react";

interface Cabin {
  id: string;
  name: string;
  subtitle: string;
  capacity: number;
  pricePerNight: number;
  amenities: string[];
}

interface Booking {
  id: string;
  cabinId: string;
  cabinName: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  guests: number;
  checkInDay: number;
  checkOutDay: number;
  nights: number;
  total: number;
  paymentMethod: "Webpay Plus" | "Mercado Pago";
  status: "Confirmada" | "Cancelada";
  createdAt: string;
}

const CABINS: Cabin[] = [
  {
    id: "domo-bosque",
    name: "Refugio Domo Bosque",
    subtitle: "Vista al bosque nativo · Estufa a leña",
    capacity: 2,
    pricePerNight: 85000,
    amenities: ["Tinaja privada", "Wi-Fi Starlink", "Desayuno incluido"],
  },
  {
    id: "cabana-lago",
    name: "Cabaña Vista Lago",
    subtitle: "Primera línea · Terraza panorámica",
    capacity: 4,
    pricePerNight: 125000,
    amenities: ["Cocina equipada", "Quincho privado", "Estacionamiento"],
  },
  {
    id: "refugio-cordillera",
    name: "Refugio Familiar Cordillera",
    subtitle: "Amplia y luminosa · Ideal familias",
    capacity: 6,
    pricePerNight: 165000,
    amenities: ["3 dormitorios", "Tinaja caliente", "Acceso privado"],
  },
];

const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "RES-1042",
    cabinId: "domo-bosque",
    cabinName: "Refugio Domo Bosque",
    guestName: "Camila Fernández",
    guestPhone: "+56 9 7412 8890",
    guestEmail: "camila.f@correo.cl",
    guests: 2,
    checkInDay: 5,
    checkOutDay: 7,
    nights: 2,
    total: 170000,
    paymentMethod: "Webpay Plus",
    status: "Confirmada",
    createdAt: "Hoy · 11:20",
  },
  {
    id: "RES-1043",
    cabinId: "cabana-lago",
    cabinName: "Cabaña Vista Lago",
    guestName: "Matías Riquelme",
    guestPhone: "+56 9 8234 5109",
    guestEmail: "m.riquelme@empresa.cl",
    guests: 4,
    checkInDay: 11,
    checkOutDay: 14,
    nights: 3,
    total: 375000,
    paymentMethod: "Mercado Pago",
    status: "Confirmada",
    createdAt: "Ayer · 18:45",
  },
  {
    id: "RES-1044",
    cabinId: "domo-bosque",
    cabinName: "Refugio Domo Bosque",
    guestName: "Ignacio Valdivia",
    guestPhone: "+56 9 6120 3344",
    guestEmail: "ignacio.v@gmail.com",
    guests: 2,
    checkInDay: 18,
    checkOutDay: 20,
    nights: 2,
    total: 170000,
    paymentMethod: "Webpay Plus",
    status: "Confirmada",
    createdAt: "Hace 2 días",
  },
];

const DEMO_USER = "admin@refugio.cl";
const DEMO_PASS = "demo2026";
const MONTH_LABEL = "Enero 2027";
const DAYS_IN_MONTH = 31;

const formatCLP = (n: number) => `$${n.toLocaleString("es-CL")}`;

export default function DemoReservasApp() {
  const [viewMode, setViewMode] = useState<"public" | "admin">("public");

  // Shared live state between Public View & Admin Panel
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  // Manual blocks per cabinId: e.g. { "domo-bosque": [10, 24] }
  const [manualBlocks, setManualBlocks] = useState<Record<string, number[]>>({
    "domo-bosque": [12],
    "cabana-lago": [8],
    "refugio-cordillera": [15, 16],
  });

  // Public booking state
  const [selectedCabinId, setSelectedCabinId] = useState<string>(CABINS[0].id);
  const [checkIn, setCheckIn] = useState<number | null>(null);
  const [checkOut, setCheckOut] = useState<number | null>(null);
  const [guests, setGuests] = useState<number>(2);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"Webpay Plus" | "Mercado Pago">("Webpay Plus");
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Admin auth & UI state
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [adminTab, setAdminTab] = useState<"reservas" | "calendario">("reservas");
  const [adminCabinId, setAdminCabinId] = useState<string>(CABINS[0].id);

  const selectedCabin = CABINS.find((c) => c.id === selectedCabinId) || CABINS[0];

  // Compute occupied days for any cabin from active bookings + manual blocks
  const getUnavailableDays = (cabinId: string) => {
    const set = new Set<number>(manualBlocks[cabinId] || []);
    bookings
      .filter((b) => b.cabinId === cabinId && b.status === "Confirmada")
      .forEach((b) => {
        for (let d = b.checkInDay; d < b.checkOutDay; d++) {
          set.add(d);
        }
      });
    return set;
  };

  const unavailableForSelected = useMemo(
    () => getUnavailableDays(selectedCabinId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedCabinId, bookings, manualBlocks]
  );

  const unavailableForAdmin = useMemo(
    () => getUnavailableDays(adminCabinId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [adminCabinId, bookings, manualBlocks]
  );

  const handleSelectCabin = (cabin: Cabin) => {
    setSelectedCabinId(cabin.id);
    setCheckIn(null);
    setCheckOut(null);
    setGuests(Math.min(guests, cabin.capacity));
    setFormError(null);
    setConfirmedBooking(null);
  };

  const handleDayClick = (day: number) => {
    if (unavailableForSelected.has(day)) return;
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

    // Verify no blocked day falls in between checkIn and day
    for (let d = checkIn; d < day; d++) {
      if (unavailableForSelected.has(d)) {
        setFormError("Hay fechas ocupadas entre los días seleccionados. Elige un rango libre.");
        return;
      }
    }
    setCheckOut(day);
  };

  const nights = checkIn && checkOut ? checkOut - checkIn : 0;
  const totalAmount = nights * selectedCabin.pricePerNight;

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!checkIn || !checkOut) {
      setFormError("Selecciona fecha de entrada y salida en el calendario.");
      return;
    }
    if (!guestName.trim() || !guestPhone.trim()) {
      setFormError("Completa tu nombre y WhatsApp para emitir el comprobante.");
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const newBooking: Booking = {
        id: `RES-${Math.floor(1050 + Math.random() * 890)}`,
        cabinId: selectedCabin.id,
        cabinName: selectedCabin.name,
        guestName: guestName.trim(),
        guestPhone: guestPhone.trim(),
        guestEmail: guestEmail.trim() || "sin-correo@cliente.cl",
        guests,
        checkInDay: checkIn,
        checkOutDay: checkOut,
        nights,
        total: totalAmount,
        paymentMethod,
        status: "Confirmada",
        createdAt: "Recién ahora",
      };

      setBookings((prev) => [newBooking, ...prev]);
      setConfirmedBooking(newBooking);
      setIsProcessing(false);
      setCheckIn(null);
      setCheckOut(null);
    }, 950);
  };

  const buildBookingWhatsAppUrl = (b: Booking) => {
    const text = `¡Hola! Acabo de confirmar y pagar mi reserva directa (${b.id}):

• Alojamiento: ${b.cabinName}
• Fechas: ${b.checkInDay} al ${b.checkOutDay} de ${MONTH_LABEL} (${b.nights} noches)
• Huéspedes: ${b.guests}
• Nombre: ${b.guestName}
• Total pagado: ${formatCLP(b.total)} (${b.paymentMethod})

Quedo atento a las indicaciones de llegada.`;
    return `https://wa.me/56987843957?text=${encodeURIComponent(text)}`;
  };

  // Admin handlers
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginUser.trim().toLowerCase() === DEMO_USER && loginPass.trim() === DEMO_PASS) {
      setIsAdminLoggedIn(true);
      setLoginError(null);
    } else {
      setLoginError("Credenciales incorrectas. Usa admin@refugio.cl / demo2026.");
    }
  };

  const handleToggleManualBlock = (day: number) => {
    // Check if booked by an active reservation
    const isBooked = bookings.some(
      (b) =>
        b.cabinId === adminCabinId &&
        b.status === "Confirmada" &&
        day >= b.checkInDay &&
        day < b.checkOutDay
    );
    if (isBooked) return;

    setManualBlocks((prev) => {
      const current = prev[adminCabinId] || [];
      const exists = current.includes(day);
      return {
        ...prev,
        [adminCabinId]: exists ? current.filter((d) => d !== day) : [...current, day],
      };
    });
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "Cancelada" } : b))
    );
  };

  const activeBookings = bookings.filter((b) => b.status === "Confirmada");
  const totalRevenue = activeBookings.reduce((acc, b) => acc + b.total, 0);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] selection:bg-[#111111] selection:text-[#FFFFFF]">
      {/* Minimalist White Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur border-b border-[#E5E7EB]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#111111] text-[#FFFFFF] flex items-center justify-center font-black text-xs shrink-0">
              RB
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-tight text-[#111111] truncate">
                Refugio Bosque Sur
              </div>
              <div className="text-[11px] text-[#6B7280] flex items-center gap-1 truncate">
                <MapPin className="w-3 h-3 shrink-0" />
                <span>Puerto Varas · Demo Interactiva</span>
              </div>
            </div>
          </div>

          {/* Mode Switcher: Vista Turista vs Panel Dueño */}
          <div className="flex items-center p-1 rounded-lg bg-[#F3F4F6] border border-[#E5E7EB] shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("public")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                viewMode === "public"
                  ? "bg-[#FFFFFF] text-[#111111] shadow-sm"
                  : "text-[#6B7280] hover:text-[#111111]"
              }`}
            >
              Vista Cliente
            </button>
            <button
              type="button"
              onClick={() => setViewMode("admin")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === "admin"
                  ? "bg-[#111111] text-[#FFFFFF] shadow-sm"
                  : "text-[#6B7280] hover:text-[#111111]"
              }`}
            >
              <Lock className="w-3 h-3" />
              <span>Acceso Dueño</span>
            </button>
          </div>
        </div>
      </header>

      {/* =========================================================
          MODE 1: PUBLIC GUEST BOOKING EXPERIENCE
         ========================================================= */}
      {viewMode === "public" && (
        <main className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {/* Minimalist Intro */}
          <div className="max-w-[680px] mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3F4F6] border border-[#E5E7EB] text-[11px] font-semibold text-[#374151] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
              <span>Reserva directa · 0% comisión · Confirmación inmediata</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111111] m-0">
              Reserva tu estadía en 1 minuto
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#6B7280] leading-relaxed m-0">
              Elige tu refugio, selecciona las fechas disponibles en el calendario y paga en línea con confirmación directa a WhatsApp.
            </p>
          </div>

          {/* Confirmed Receipt Modal/Card */}
          {confirmedBooking && (
            <div className="mb-8 rounded-2xl border border-[#16A34A]/30 bg-[#F0FDF4] p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                      Reserva confirmada · {confirmedBooking.id}
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-[#111111] mt-0.5 mb-1">
                      ¡Pago aprobado y fechas bloqueadas!
                    </h2>
                    <p className="text-sm text-[#374151] m-0">
                      <strong>{confirmedBooking.cabinName}</strong> · Del {confirmedBooking.checkInDay} al{" "}
                      {confirmedBooking.checkOutDay} de {MONTH_LABEL} ({confirmedBooking.nights} noches) ·{" "}
                      <strong>{formatCLP(confirmedBooking.total)}</strong> vía {confirmedBooking.paymentMethod}.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmedBooking(null)}
                  className="text-[#6B7280] hover:text-[#111111] self-end sm:self-start cursor-pointer"
                  aria-label="Cerrar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={buildBookingWhatsAppUrl(confirmedBooking)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#111111] hover:bg-[#262626] text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                  <span>Enviar comprobante a WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setViewMode("admin")}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white border border-[#D1D5DB] hover:border-[#111111] text-xs sm:text-sm font-semibold text-[#111111] transition-colors cursor-pointer"
                >
                  <span>Ver esta reserva en el Panel Dueño</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Main 2-Column Minimalist Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left (7 cols): Cabins + Interactive Calendar */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Select Cabin */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-3">
                  1. Selecciona alojamiento
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {CABINS.map((cabin) => {
                    const active = cabin.id === selectedCabinId;
                    return (
                      <button
                        type="button"
                        key={cabin.id}
                        onClick={() => handleSelectCabin(cabin)}
                        className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                          active
                            ? "border-[#111111] bg-[#111111] text-[#FFFFFF] shadow-sm"
                            : "border-[#E5E7EB] bg-[#FFFFFF] text-[#111111] hover:border-[#9CA3AF]"
                        }`}
                      >
                        <div>
                          <div className="text-sm font-bold leading-snug">{cabin.name}</div>
                          <div
                            className={`text-xs mt-1 ${
                              active ? "text-white/70" : "text-[#6B7280]"
                            }`}
                          >
                            Hasta {cabin.capacity} personas
                          </div>
                        </div>
                        <div className="pt-2 border-t border-current/10 flex items-baseline justify-between">
                          <span className="text-sm font-extrabold">{formatCLP(cabin.pricePerNight)}</span>
                          <span className={`text-[11px] ${active ? "text-white/70" : "text-[#6B7280]"}`}>
                            / noche
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Cabin Amenities */}
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#4B5563]">
                  <span className="font-semibold text-[#111111]">{selectedCabin.subtitle} ·</span>
                  {selectedCabin.amenities.map((a) => (
                    <span
                      key={a}
                      className="px-2.5 py-0.5 rounded-full bg-[#F3F4F6] text-[#374151] font-medium"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              {/* Step 2: Interactive Live Calendar */}
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-[#6B7280] m-0">
                      2. Disponibilidad en vivo
                    </h2>
                    <div className="text-base font-bold text-[#111111] mt-0.5 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#6B7280]" />
                      <span>{MONTH_LABEL}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] font-medium text-[#6B7280]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-[#111111]" /> Seleccionado
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-[#F3F4F6] border border-[#E5E7EB]" /> Ocupado
                    </span>
                  </div>
                </div>

                {/* Weekday Headers */}
                <div className="grid grid-cols-7 gap-1.5 sm:gap-2 mb-2 text-center text-[11px] font-semibold text-[#9CA3AF]">
                  {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>

                {/* Days Grid */}
                <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                  {Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1).map((day) => {
                    const isBlocked = unavailableForSelected.has(day);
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
                        className={`h-10 sm:h-11 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center justify-center ${
                          isBlocked
                            ? "bg-[#F3F4F6] text-[#9CA3AF] line-through cursor-not-allowed"
                            : isStart || isEnd
                            ? "bg-[#111111] text-[#FFFFFF] shadow-sm cursor-pointer"
                            : isInRange
                            ? "bg-[#111111]/10 text-[#111111] cursor-pointer"
                            : "bg-[#FFFFFF] border border-[#E5E7EB] text-[#111111] hover:border-[#111111] cursor-pointer"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-4 mb-0 text-xs text-[#6B7280]">
                  Toca primero el día de <strong>Check-in</strong> y luego el día de <strong>Check-out</strong>. Los días bloqueados desde el Panel Dueño se reflejan aquí al instante.
                </p>
              </div>
            </div>

            {/* Right (5 cols): Booking Summary & Online Payment Form */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleConfirmBooking}
                className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-5 sm:p-6 space-y-5 lg:sticky lg:top-24"
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
                  <div>
                    <div className="text-sm font-bold text-[#111111]">{selectedCabin.name}</div>
                    <div className="text-xs text-[#6B7280]">
                      {checkIn && checkOut
                        ? `Del ${checkIn} al ${checkOut} de ${MONTH_LABEL}`
                        : "Selecciona fechas en el calendario"}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-extrabold text-[#111111]">
                      {formatCLP(selectedCabin.pricePerNight)}
                    </div>
                    <div className="text-[11px] text-[#6B7280]">por noche</div>
                  </div>
                </div>

                {/* Guest Fields */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Ej: Rodrigo Soto"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D1D5DB] focus:border-[#111111] focus:outline-none text-sm text-[#111111]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#374151] mb-1">
                        WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+56 9 1234 5678"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D1D5DB] focus:border-[#111111] focus:outline-none text-sm text-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#374151] mb-1">
                        Huéspedes
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D1D5DB] focus:border-[#111111] focus:outline-none text-sm text-[#111111]"
                      >
                        {Array.from({ length: selectedCabin.capacity }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "persona" : "personas"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1">
                      Correo (opcional)
                    </label>
                    <input
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="nombre@correo.cl"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#D1D5DB] focus:border-[#111111] focus:outline-none text-sm text-[#111111]"
                    />
                  </div>
                </div>

                {/* Payment Method Selector */}
                <div>
                  <div className="text-xs font-semibold text-[#374151] mb-2">
                    Medio de pago en línea
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(["Webpay Plus", "Mercado Pago"] as const).map((method) => (
                      <button
                        type="button"
                        key={method}
                        onClick={() => setPaymentMethod(method)}
                        className={`px-3 py-2.5 rounded-lg border text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          paymentMethod === method
                            ? "border-[#111111] bg-[#111111] text-[#FFFFFF]"
                            : "border-[#D1D5DB] bg-[#FFFFFF] text-[#374151] hover:border-[#111111]"
                        }`}
                      >
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>{method}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-4 space-y-2 text-xs">
                  <div className="flex justify-between text-[#4B5563]">
                    <span>
                      {nights > 0
                        ? `${formatCLP(selectedCabin.pricePerNight)} × ${nights} ${
                            nights === 1 ? "noche" : "noches"
                          }`
                        : "Selecciona fechas"}
                    </span>
                    <span className="font-semibold text-[#111111]">{formatCLP(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between text-[#15803D] font-semibold">
                    <span>Comisión de plataforma</span>
                    <span>$0 (Reserva directa)</span>
                  </div>
                  <div className="pt-2 border-t border-[#E5E7EB] flex justify-between text-sm font-extrabold text-[#111111]">
                    <span>Total a pagar</span>
                    <span>{formatCLP(totalAmount)}</span>
                  </div>
                </div>

                {formError && (
                  <div className="text-xs font-semibold text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5">
                    {formError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#111111] hover:bg-[#262626] disabled:opacity-60 text-[#FFFFFF] font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isProcessing ? (
                    <span>Procesando pago seguro...</span>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Pagar y confirmar reserva (Demo)</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </main>
      )}

      {/* =========================================================
          MODE 2: OWNER ADMIN PANEL (WITH USERNAME & PASSWORD LOGIN)
         ========================================================= */}
      {viewMode === "admin" && (
        <main className="max-w-[1120px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
          {!isAdminLoggedIn ? (
            /* Minimalist White Login Card */
            <div className="max-w-[420px] mx-auto">
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-6 sm:p-8 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-[#111111] text-[#FFFFFF] flex items-center justify-center mb-5">
                  <KeyRound className="w-5 h-5" />
                </div>

                <h1 className="text-xl font-extrabold text-[#111111] m-0">
                  Panel de Administración
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm text-[#6B7280] m-0">
                  Ingresa con usuario y contraseña para gestionar reservas y bloquear fechas.
                </p>

                {/* Visible Demo Credentials Helper */}
                <div className="mt-5 p-3.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-xs space-y-1.5">
                  <div className="font-bold text-[#111111]">Credenciales de prueba:</div>
                  <div className="text-[#4B5563] font-mono">Usuario: {DEMO_USER}</div>
                  <div className="text-[#4B5563] font-mono">Clave: {DEMO_PASS}</div>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginUser(DEMO_USER);
                      setLoginPass(DEMO_PASS);
                      setLoginError(null);
                    }}
                    className="mt-1.5 inline-flex items-center gap-1 text-[#111111] font-bold underline cursor-pointer"
                  >
                    Rellenar automáticamente →
                  </button>
                </div>

                <form onSubmit={handleAdminLogin} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1">
                      Usuario / Correo
                    </label>
                    <input
                      type="email"
                      value={loginUser}
                      onChange={(e) => setLoginUser(e.target.value)}
                      placeholder="admin@refugio.cl"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D1D5DB] focus:border-[#111111] focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1">
                      Contraseña
                    </label>
                    <input
                      type="password"
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D1D5DB] focus:border-[#111111] focus:outline-none text-sm"
                    />
                  </div>

                  {loginError && (
                    <div className="text-xs font-semibold text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                      {loginError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#111111] hover:bg-[#262626] text-[#FFFFFF] text-sm font-bold transition-colors cursor-pointer"
                  >
                    Ingresar al Panel
                  </button>
                </form>
              </div>
            </div>
          ) : (
            /* Authenticated Admin Dashboard */
            <div className="space-y-8">
              {/* Top Admin Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
                <div>
                  <div className="text-xs font-semibold text-[#6B7280] flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>Conectado como {DEMO_USER}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mt-1 m-0">
                    Panel de Control · Refugio Bosque Sur
                  </h1>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setViewMode("public")}
                    className="px-3.5 py-2 rounded-lg border border-[#D1D5DB] hover:border-[#111111] text-xs font-semibold text-[#111111] transition-colors cursor-pointer"
                  >
                    Ver vista cliente
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAdminLoggedIn(false)}
                    className="px-3.5 py-2 rounded-lg bg-[#F3F4F6] hover:bg-[#E5E7EB] text-xs font-semibold text-[#111111] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Salir</span>
                  </button>
                </div>
              </div>

              {/* Live KPI Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 sm:p-5">
                  <div className="text-xs font-semibold text-[#6B7280]">Ingresos confirmados</div>
                  <div className="text-xl sm:text-2xl font-extrabold text-[#111111] mt-1">
                    {formatCLP(totalRevenue)}
                  </div>
                  <div className="text-[11px] text-[#15803D] font-semibold mt-1">
                    100% directo a tu cuenta
                  </div>
                </div>

                <div className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 sm:p-5">
                  <div className="text-xs font-semibold text-[#6B7280]">Reservas activas</div>
                  <div className="text-xl sm:text-2xl font-extrabold text-[#111111] mt-1">
                    {activeBookings.length}
                  </div>
                  <div className="text-[11px] text-[#6B7280] mt-1">{MONTH_LABEL}</div>
                </div>

                <div className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 sm:p-5">
                  <div className="text-xs font-semibold text-[#6B7280]">Comisión pagada</div>
                  <div className="text-xl sm:text-2xl font-extrabold text-[#15803D] mt-1">$0</div>
                  <div className="text-[11px] text-[#6B7280] mt-1">Sin intermediarios OTA</div>
                </div>

                <div className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 sm:p-5">
                  <div className="text-xs font-semibold text-[#6B7280]">Alojamientos</div>
                  <div className="text-xl sm:text-2xl font-extrabold text-[#111111] mt-1">
                    {CABINS.length} activos
                  </div>
                  <div className="text-[11px] text-[#6B7280] mt-1">Sincronizados 24/7</div>
                </div>
              </div>

              {/* Admin Tabs */}
              <div className="flex items-center gap-2 border-b border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => setAdminTab("reservas")}
                  className={`px-4 py-2.5 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                    adminTab === "reservas"
                      ? "border-[#111111] text-[#111111]"
                      : "border-transparent text-[#6B7280] hover:text-[#111111]"
                  }`}
                >
                  Reservas ({bookings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setAdminTab("calendario")}
                  className={`px-4 py-2.5 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                    adminTab === "calendario"
                      ? "border-[#111111] text-[#111111]"
                      : "border-transparent text-[#6B7280] hover:text-[#111111]"
                  }`}
                >
                  Bloquear / Liberar Fechas
                </button>
              </div>

              {/* TAB 1: BOOKINGS LIST */}
              {adminTab === "reservas" && (
                <div className="space-y-3">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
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
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F3F4F6] text-[#374151]">
                            {b.paymentMethod}
                          </span>
                          <span className="text-[11px] text-[#9CA3AF]">{b.createdAt}</span>
                        </div>

                        <div className="text-sm sm:text-base font-bold text-[#111111]">
                          {b.guestName} ·{" "}
                          <span className="font-semibold text-[#4B5563]">{b.cabinName}</span>
                        </div>

                        <div className="text-xs text-[#6B7280] flex flex-wrap items-center gap-3">
                          <span>
                            Fechas: <strong className="text-[#111111]">{b.checkInDay} al {b.checkOutDay} de {MONTH_LABEL}</strong> ({b.nights} noches)
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" /> {b.guests}
                          </span>
                          <span>{b.guestPhone}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-[#F3F4F6]">
                        <div className="text-base font-extrabold text-[#111111]">
                          {formatCLP(b.total)}
                        </div>

                        <a
                          href={`https://wa.me/${b.guestPhone.replace(/\D/g, "") || "56987843957"}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-2 rounded-lg border border-[#E5E7EB] hover:border-[#111111] text-xs font-semibold text-[#111111] inline-flex items-center gap-1.5"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-[#16A34A]" />
                          <span>WhatsApp</span>
                        </a>

                        {b.status === "Confirmada" && (
                          <button
                            type="button"
                            onClick={() => handleCancelBooking(b.id)}
                            className="p-2 rounded-lg border border-[#E5E7EB] hover:border-[#DC2626] text-[#6B7280] hover:text-[#DC2626] transition-colors cursor-pointer"
                            title="Cancelar reserva y liberar fechas"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 2: MANUAL CALENDAR BLOCKING */}
              {adminTab === "calendario" && (
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold text-[#111111] m-0">
                        Control manual de fechas · {MONTH_LABEL}
                      </h2>
                      <p className="text-xs text-[#6B7280] mt-1 m-0">
                        Toca cualquier día disponible para bloquearlo o liberarlo al instante en la vista del cliente.
                      </p>
                    </div>

                    <select
                      value={adminCabinId}
                      onChange={(e) => setAdminCabinId(e.target.value)}
                      className="px-3.5 py-2 rounded-lg border border-[#D1D5DB] text-xs sm:text-sm font-semibold text-[#111111] bg-[#FFFFFF]"
                    >
                      {CABINS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-7 gap-2">
                    {Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1).map((day) => {
                      const isBooked = bookings.some(
                        (b) =>
                          b.cabinId === adminCabinId &&
                          b.status === "Confirmada" &&
                          day >= b.checkInDay &&
                          day < b.checkOutDay
                      );
                      const isManual = (manualBlocks[adminCabinId] || []).includes(day);
                      const isUnavailable = unavailableForAdmin.has(day);

                      return (
                        <button
                          type="button"
                          key={day}
                          disabled={isBooked}
                          onClick={() => handleToggleManualBlock(day)}
                          className={`h-12 rounded-xl border text-xs sm:text-sm font-bold flex flex-col items-center justify-center transition-all ${
                            isBooked
                              ? "bg-[#DCFCE7] border-[#86EFAC] text-[#166534] cursor-not-allowed"
                              : isManual
                              ? "bg-[#111111] border-[#111111] text-[#FFFFFF] cursor-pointer"
                              : isUnavailable
                              ? "bg-[#F3F4F6] border-[#E5E7EB] text-[#9CA3AF]"
                              : "bg-[#FFFFFF] border-[#E5E7EB] text-[#111111] hover:border-[#111111] cursor-pointer"
                          }`}
                        >
                          <span>{day}</span>
                          <span className="text-[9px] font-semibold">
                            {isBooked ? "Pagado" : isManual ? "Bloqueado" : "Libre"}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B7280] pt-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#16A34A]" /> Verde = Reserva pagada
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Ban className="w-3.5 h-3.5 text-[#111111]" /> Negro = Bloqueo manual (clic para liberar)
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {/* Subtle White-Label Noweb Footer */}
      <footer className="mt-16 border-t border-[#E5E7EB] bg-[#FAFAFA]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <div>
            Demo interactiva desarrollada por{" "}
            <Link href="/" className="font-bold text-[#111111] hover:text-[#FF005C] transition-colors">
              Noweb Labs
            </Link>{" "}
            · Personalizable con tu marca, dominio y pasarela de pago.
          </div>

          <a
            href="https://wa.me/56987843957?text=%C2%A1Hola%20Noweb%20Labs!%20Vi%20la%20demo%20del%20sistema%20de%20reservas%20para%20refugios%20y%20quiero%20cotizar%20uno%20para%20mi%20negocio."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#111111] hover:bg-[#FF005C] text-[#FFFFFF] font-bold transition-colors"
          >
            <span>Quiero este sistema para mi negocio</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
