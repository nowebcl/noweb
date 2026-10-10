"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Zap,
    SlidersHorizontal,
    Building2,
    ShoppingBag,
    Code2,
    Mail,
    Users,
    Building,
    Languages,
    Calendar,
    UploadCloud,
    ShieldCheck,
    Shield,
    Check,
    ArrowLeft,
    ArrowRight,
    RotateCcw,
    Sparkles,
    Gift,
    MapPin
} from 'lucide-react';

// --- OPCIONES DIRECTAS Y SIN RELLENO DE TEXTO ---

interface ProjectOption {
    id: string;
    num: string;
    title: string;
    description: string;
    icon: React.ElementType;
    price: number;
    badge?: string;
    isCustom?: boolean;
}

const PROJECT_OPTIONS: ProjectOption[] = [
    {
        id: 'landing',
        num: '01',
        title: 'Algo simple y rápido',
        description: 'Página directa para captar clientes y derivar a tu WhatsApp.',
        icon: Zap,
        badge: 'Económica',
        price: 99980
    },
    {
        id: 'catalogo',
        num: '02',
        title: 'Mostrar mis productos o servicios',
        description: 'Catálogo con panel para actualizar fotos y precios desde tu celular.',
        icon: SlidersHorizontal,
        badge: 'Popular',
        price: 160000
    },
    {
        id: 'inmobiliaria',
        num: '03',
        title: 'Propiedades o Vehículos',
        description: 'Portal especializado con buscador, filtros y fichas técnicas.',
        icon: Building2,
        badge: 'Filtros',
        price: 210000
    },
    {
        id: 'ecommerce',
        num: '04',
        title: 'Vender online y cobrar con tarjetas',
        description: 'Tienda completa con carrito y pagos automáticos Webpay 24/7.',
        icon: ShoppingBag,
        badge: 'Webpay',
        price: 250000
    },
    {
        id: 'custom_software',
        num: '05',
        title: 'Aplicación o sistema a medida',
        description: 'Plataforma web personalizada o app para teléfonos móviles.',
        icon: Code2,
        badge: 'A medida',
        price: 0,
        isCustom: true
    }
];

interface EmailOption {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    price: number;
}

const EMAIL_OPTIONS: EmailOption[] = [
    {
        id: 'email_1',
        title: '1 correo corporativo principal',
        description: 'contacto@tuempresa.cl',
        icon: Mail,
        price: 0
    },
    {
        id: 'email_pack',
        title: 'Pack de 3 a 5 correos corporativos',
        description: 'ventas@, administracion@ y contacto@',
        icon: Users,
        price: 25000
    },
    {
        id: 'email_team',
        title: 'Equipo completo (Hasta 10 correos)',
        description: 'Para todo el personal de la empresa',
        icon: Building,
        price: 45000
    }
];

interface ToolOption {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    price: number;
}

const TOOL_OPTIONS: ToolOption[] = [
    {
        id: 'translator',
        title: 'Traductor automático (Multiidioma)',
        description: 'Permite a visitantes extranjeros leer tu web en su idioma.',
        icon: Languages,
        price: 35000
    },
    {
        id: 'booking',
        title: 'Agendamiento y reservas online',
        description: 'Calendario para que tus clientes elijan día y hora.',
        icon: Calendar,
        price: 40000
    },
    {
        id: 'catalog_upload',
        title: 'Carga inicial de productos por nosotros',
        description: 'Dejamos tus fotos y textos listos para ahorrarte tiempo.',
        icon: UploadCloud,
        price: 30000
    }
];

interface SupportOption {
    id: string;
    title: string;
    description: string;
    badge: string;
    icon: React.ElementType;
    price: number;
}

const SUPPORT_OPTIONS: SupportOption[] = [
    {
        id: 'support_3m',
        title: '3 meses de soporte y garantía',
        description: 'Garantía técnica y resolución de dudas iniciales.',
        badge: 'Incluido gratis',
        icon: ShieldCheck,
        price: 0
    },
    {
        id: 'support_12m',
        title: 'Acompañamiento anual prioritario (12 meses)',
        description: 'Mantenimiento continuo y soporte todo el año.',
        badge: '12 meses',
        icon: Shield,
        price: 60000
    }
];

const formatCLP = (amount: number): string => {
    return `$${amount.toLocaleString('es-CL')} CLP`;
};

const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.6 0-3.1-.35-4.45-.98L3 20l.98-4.05A8.5 8.5 0 1 1 21 11.5z" />
    </svg>
);

export default function PricingTable() {
    const [step, setStep] = useState<number | 'custom_software' | 'summary'>(1);
    
    const [selectedProject, setSelectedProject] = useState<string | null>(null);
    const [selectedEmails, setSelectedEmails] = useState<string | null>(null);
    const [selectedTools, setSelectedTools] = useState<string[]>([]);
    const [selectedSupport, setSelectedSupport] = useState<string | null>(null);

    const [activeFeedback, setActiveFeedback] = useState<string | null>(null);

    const handleSelectProject = (option: ProjectOption) => {
        setSelectedProject(option.id);
        // If not catalog or ecommerce, ensure catalog upload is not selected
        if (option.id !== 'catalogo' && option.id !== 'ecommerce') {
            setSelectedTools(prev => prev.filter(id => id !== 'catalog_upload'));
        }
        setActiveFeedback(option.id);

        setTimeout(() => {
            setActiveFeedback(null);
            if (option.isCustom) {
                setStep('custom_software');
            } else {
                setStep(2);
            }
        }, 220);
    };

    const handleSelectEmail = (option: EmailOption) => {
        setSelectedEmails(option.id);
        setActiveFeedback(option.id);

        setTimeout(() => {
            setActiveFeedback(null);
            setStep(3);
        }, 220);
    };

    const handleToggleTool = (toolId: string) => {
        setSelectedTools(prev =>
            prev.includes(toolId) ? prev.filter(id => id !== toolId) : [...prev, toolId]
        );
    };

    const handleSelectSupport = (option: SupportOption) => {
        setSelectedSupport(option.id);
        setActiveFeedback(option.id);

        setTimeout(() => {
            setActiveFeedback(null);
            setStep('summary');
        }, 220);
    };

    const handleBack = () => {
        if (step === 2) setStep(1);
        else if (step === 3) setStep(2);
        else if (step === 4) setStep(3);
        else if (step === 'custom_software') setStep(1);
        else if (step === 'summary') setStep(4);
    };

    const handleReset = () => {
        setSelectedProject(null);
        setSelectedEmails(null);
        setSelectedTools([]);
        setSelectedSupport(null);
        setActiveFeedback(null);
        setStep(1);
    };

    const currentProjectObj = PROJECT_OPTIONS.find(p => p.id === selectedProject);
    const currentEmailObj = EMAIL_OPTIONS.find(e => e.id === selectedEmails);
    const currentSupportObj = SUPPORT_OPTIONS.find(s => s.id === selectedSupport);

    const projectCost = currentProjectObj ? currentProjectObj.price : 0;
    const emailCost = currentEmailObj ? currentEmailObj.price : 0;
    const toolsCost = selectedTools.reduce((acc, toolId) => {
        const tool = TOOL_OPTIONS.find(t => t.id === toolId);
        return acc + (tool ? tool.price : 0);
    }, 0);
    const supportCost = currentSupportObj ? currentSupportObj.price : 0;

    const totalPrice = projectCost + emailCost + toolsCost + supportCost;

    // Filter tools conditionally: only show catalog upload for catalog or ecommerce
    const availableTools = TOOL_OPTIONS.filter(tool => {
        if (tool.id === 'catalog_upload') {
            return selectedProject === 'catalogo' || selectedProject === 'ecommerce';
        }
        return true;
    });

    const buildWhatsAppUrl = () => {
        const toolsText = selectedTools.length > 0
            ? selectedTools.map(id => TOOL_OPTIONS.find(t => t.id === id)?.title).filter(Boolean).join(", ")
            : "Ninguna adicional";

        const message = `¡Hola Noweb! 👋 Acabo de cotizar en la web:

📌 Proyecto: ${currentProjectObj?.title || 'No definido'}
✉️ Correos: ${currentEmailObj?.title || '1 correo corporativo'}
⚡ Extras: ${toolsText}
🛡️ Soporte: ${currentSupportObj?.title || '3 meses incluidos'}
🎁 Regalo Desbloqueado: Posicionamiento en Google (SEO Local - Ahorras $85.000)

💰 Inversión Total: ${formatCLP(totalPrice)} (Pago único)

Me gustaría coordinar para iniciar el proyecto.`;

        return `https://wa.me/56987843957?text=${encodeURIComponent(message)}`;
    };

    const customSoftwareWhatsAppUrl = `https://wa.me/56987843957?text=${encodeURIComponent(
        "¡Hola Noweb! 👋 Necesito cotizar una aplicación o sistema a medida. Me gustaría coordinar una reunión técnica para definir requerimientos."
    )}`;

    const getStepMeta = () => {
        if (step === 1) return { num: '1', title: '¿Qué tipo de página necesitas?', subtitle: 'Toca una opción para comenzar' };
        if (step === 2) return { num: '2', title: '¿Cuántos correos corporativos?', subtitle: 'Toca una opción para continuar (ej: contacto@tuempresa.cl)' };
        if (step === 3) return { num: '3', title: '¿Quieres sumar funciones extras?', subtitle: 'Marca las que quieras o toca "Continuar"' };
        if (step === 4) return { num: '4', title: 'Soporte y Garantía técnica', subtitle: 'Toca una opción para ver tu presupuesto final' };
        if (step === 'custom_software') return { num: '1', title: 'Proyecto a medida', subtitle: 'Reunión técnica de requerimientos y alcance' };
        return { num: '4', title: 'Tu propuesta lista', subtitle: 'Pago único • Sin mensualidades fijas' };
    };

    const meta = getStepMeta();

    return (
        <section id="planes" className="relative z-40 py-4 sm:py-16 md:py-20 bg-[#050508] text-white overflow-hidden isolate">
            {/* Noweb Corporate Pink Glow Ambient Leak */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] md:w-[900px] h-[350px] bg-[radial-gradient(ellipse_at_top,rgba(236,91,153,0.14),transparent_65%)] blur-[80px] pointer-events-none -z-10" />

            {/* Container: Compact on mobile, expansive max-w-5xl on desktop */}
            <div className="w-full max-w-xl md:max-w-5xl mx-auto px-2.5 sm:px-6">

                {/* Header with Noweb signature pink styling */}
                <div className="text-center mb-3 sm:mb-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ec5b99]/10 border border-[#ec5b99]/30 text-white text-[11px] font-semibold mb-2 shadow-[0_0_15px_rgba(236,91,153,0.2)]">
                        <span className="w-2 h-2 rounded-full bg-[#ec5b99] shadow-[0_0_8px_#ec5b99] animate-pulse" />
                        <span>Cotizador en línea • Paso {meta.num} de 4</span>
                    </div>

                    <h2 className="text-base sm:text-2xl md:text-3xl font-[950] tracking-tight text-white max-w-2xl mx-auto leading-tight">
                        {meta.title}
                    </h2>
                    <p className="text-white/60 text-xs sm:text-sm mt-0.5">
                        {meta.subtitle}
                    </p>
                </div>

                {/* Progress Line */}
                <div className="max-w-xs md:max-w-md mx-auto mb-3 md:mb-5 px-1">
                    <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                        {step !== 1 ? (
                            <button
                                onClick={handleBack}
                                className="inline-flex items-center gap-1 text-[#ec5b99] hover:text-white font-semibold cursor-pointer py-0.5 transition-colors"
                            >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                <span>Atrás</span>
                            </button>
                        ) : (
                            <span className="text-[11px] font-mono text-white/40">Paso 1 de 4</span>
                        )}

                        <span className="text-[11px] font-mono text-white/40">
                            {step === 'summary' ? '100%' : `${(Number(meta.num) / 4) * 100}%`}
                        </span>
                    </div>

                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-[#ec5b99] via-[#ff5e97] to-[#25D366] transition-all duration-300 ease-out"
                            style={{
                                width: step === 'summary'
                                    ? '100%'
                                    : `${(Number(meta.num) / 4) * 100}%`
                            }}
                        />
                    </div>
                </div>

                {/* Main Interactive Box (Mobile: compact / PC: spacious) */}
                <div className="rounded-2xl md:rounded-3xl border border-white/10 bg-[#0c0c10]/95 p-3 md:p-8 shadow-2xl backdrop-blur-md">

                    <AnimatePresence mode="wait">

                        {/* ================= PASO 1: PROYECTO ================= */}
                        {step === 1 && (
                            <motion.div
                                key="step-1"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                transition={{ duration: 0.15 }}
                                className="space-y-1.5 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-4"
                            >
                                {PROJECT_OPTIONS.map((option) => {
                                    const Icon = option.icon;
                                    const isSelected = selectedProject === option.id;
                                    const isFeedback = activeFeedback === option.id;
                                    const isLastCustom = option.isCustom;

                                    return (
                                        <div
                                            key={option.id}
                                            onClick={() => handleSelectProject(option)}
                                            className={`group p-2.5 sm:p-3 md:p-5 rounded-xl md:rounded-2xl border transition-all duration-150 cursor-pointer select-none flex md:flex-col justify-between items-center md:items-start gap-2.5 md:gap-4 md:min-h-[170px] ${
                                                isLastCustom ? 'md:col-span-2 lg:col-span-2' : ''
                                            } ${
                                                isSelected || isFeedback
                                                    ? 'border-[#ec5b99] bg-[#ec5b99]/[0.08] shadow-[0_0_20px_rgba(236,91,153,0.25)] scale-[0.995]'
                                                    : 'border-white/10 bg-white/[0.025] hover:border-[#ec5b99]/40 hover:bg-white/[0.05]'
                                            }`}
                                        >
                                            {/* Mobile layout */}
                                            <div className="flex md:hidden items-center gap-2.5 min-w-0">
                                                <div className={`p-2 rounded-lg border shrink-0 transition-all ${
                                                    isSelected || isFeedback
                                                        ? 'border-[#ec5b99]/60 bg-[#ec5b99]/20 text-[#ec5b99]'
                                                        : 'border-white/10 bg-white/5 text-[#ec5b99]/80 group-hover:text-[#ec5b99]'
                                                }`}>
                                                    <Icon className="w-4 h-4" />
                                                </div>

                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-1.5 flex-wrap">
                                                        <h3 className="text-xs sm:text-sm font-bold text-white tracking-tight truncate">
                                                            {option.title}
                                                        </h3>
                                                        {option.badge && (
                                                            <span className="text-[9px] font-mono px-1 py-0.1 rounded border border-[#ec5b99]/30 bg-[#ec5b99]/10 text-[#ffa6c9]">
                                                                {option.badge}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-[11px] text-white/55 truncate">
                                                        {option.description}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Desktop layout */}
                                            <div className="hidden md:flex flex-col w-full">
                                                <div className="flex items-center justify-between mb-3">
                                                    <div className={`p-3 rounded-xl border transition-all ${
                                                        isSelected || isFeedback
                                                            ? 'border-[#ec5b99]/60 bg-[#ec5b99]/20 text-[#ec5b99]'
                                                            : 'border-white/10 bg-white/5 text-[#ec5b99] group-hover:bg-[#ec5b99]/10'
                                                    }`}>
                                                        <Icon className="w-6 h-6" />
                                                    </div>
                                                    {option.badge && (
                                                        <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#ec5b99]/40 bg-[#ec5b99]/10 text-[#ffa6c9] font-bold">
                                                            {option.badge}
                                                        </span>
                                                    )}
                                                </div>
                                                <h3 className="text-base font-bold text-white tracking-tight mb-1">
                                                    {option.title}
                                                </h3>
                                                <p className="text-xs text-white/60 leading-relaxed">
                                                    {option.description}
                                                </p>
                                            </div>

                                            {/* Checkmark circle */}
                                            <div className="shrink-0 md:self-end">
                                                <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border flex items-center justify-center transition-all ${
                                                    isSelected || isFeedback
                                                        ? 'border-[#ec5b99] bg-[#ec5b99] text-white font-black'
                                                        : 'border-white/20 text-transparent group-hover:border-[#ec5b99]/40'
                                                }`}>
                                                    <Check className="w-2.5 h-2.5 md:w-3 md:h-3 stroke-[3]" />
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </motion.div>
                        )}

                        {/* ================= PASO 2: CORREOS ================= */}
                        {step === 2 && (
                            <motion.div
                                key="step-2"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                transition={{ duration: 0.15 }}
                                className="space-y-1.5 md:space-y-0 md:grid md:grid-cols-3 md:gap-4"
                            >
                                {EMAIL_OPTIONS.map((option) => {
                                    const Icon = option.icon;
                                    const isSelected = selectedEmails === option.id;
                                    const isFeedback = activeFeedback === option.id;

                                    return (
                                        <div
                                            key={option.id}
                                            onClick={() => handleSelectEmail(option)}
                                            className={`group p-2.5 sm:p-3 md:p-5 rounded-xl md:rounded-2xl border transition-all duration-150 cursor-pointer select-none flex md:flex-col justify-between items-center md:items-start gap-2.5 md:gap-4 md:min-h-[160px] ${
                                                isSelected || isFeedback
                                                    ? 'border-[#ec5b99] bg-[#ec5b99]/[0.08] shadow-[0_0_20px_rgba(236,91,153,0.25)] scale-[0.995]'
                                                    : 'border-white/10 bg-white/[0.025] hover:border-[#ec5b99]/40 hover:bg-white/[0.05]'
                                            }`}
                                        >
                                            <div className="flex md:flex-col items-center md:items-start gap-2.5 md:gap-3 min-w-0">
                                                <div className={`p-2 md:p-3 rounded-lg md:rounded-xl border shrink-0 transition-all ${
                                                    isSelected || isFeedback
                                                        ? 'border-[#ec5b99]/60 bg-[#ec5b99]/20 text-[#ec5b99]'
                                                        : 'border-white/10 bg-white/5 text-[#ec5b99]/80'
                                                }`}>
                                                    <Icon className="w-4 h-4 md:w-6 md:h-6" />
                                                </div>

                                                <div className="min-w-0">
                                                    <h3 className="text-xs sm:text-sm md:text-base font-bold text-white tracking-tight truncate">
                                                        {option.title}
                                                    </h3>
                                                    <p className="text-[11px] md:text-xs text-white/50 truncate md:whitespace-normal">
                                                        {option.description}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="shrink-0 md:self-end">
                                                <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border flex items-center justify-center transition-all ${
                                                    isSelected || isFeedback
                                                        ? 'border-[#ec5b99] bg-[#ec5b99] text-white font-black'
                                                        : 'border-white/20 text-transparent'
                                                }`}>
                                                    <Check className="w-2.5 h-2.5 md:w-3 md:h-3 stroke-[3]" />
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </motion.div>
                        )}

                        {/* ================= PASO 3: EXTRAS (CONDICIONALES & TEXTO CLARO) ================= */}
                        {step === 3 && (
                            <motion.div
                                key="step-3"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                transition={{ duration: 0.15 }}
                                className="space-y-2 md:space-y-4"
                            >
                                <div className={`space-y-1.5 md:space-y-0 md:grid md:gap-4 ${
                                    availableTools.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
                                }`}>
                                    {availableTools.map((tool) => {
                                        const Icon = tool.icon;
                                        const isChecked = selectedTools.includes(tool.id);

                                        return (
                                            <div
                                                key={tool.id}
                                                onClick={() => handleToggleTool(tool.id)}
                                                className={`group p-2.5 sm:p-3 md:p-5 rounded-xl md:rounded-2xl border transition-all duration-150 cursor-pointer select-none flex md:flex-col justify-between items-center md:items-start gap-2.5 md:gap-4 md:min-h-[160px] ${
                                                    isChecked
                                                        ? 'border-[#ec5b99] bg-[#ec5b99]/[0.08] shadow-[0_0_15px_rgba(236,91,153,0.2)]'
                                                        : 'border-white/10 bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.05]'
                                                }`}
                                            >
                                                <div className="flex md:flex-col items-center md:items-start gap-2.5 md:gap-3 min-w-0 pr-1">
                                                    <div className={`p-2 md:p-3 rounded-lg md:rounded-xl border shrink-0 transition-all ${
                                                        isChecked
                                                            ? 'border-[#ec5b99]/60 bg-[#ec5b99]/20 text-[#ec5b99]'
                                                            : 'border-white/10 bg-white/5 text-white/70'
                                                    }`}>
                                                        <Icon className="w-4 h-4 md:w-6 md:h-6" />
                                                    </div>

                                                    <div className="min-w-0">
                                                        <h3 className="text-xs sm:text-sm md:text-base font-bold text-white tracking-tight leading-snug">
                                                            {tool.title}
                                                        </h3>
                                                        <p className="text-[11px] md:text-xs text-white/60 leading-snug mt-0.5">
                                                            {tool.description}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="shrink-0 md:self-end">
                                                    <div className={`w-9 md:w-11 h-5 md:h-6 rounded-full p-0.5 transition-colors flex items-center ${
                                                        isChecked ? 'bg-[#ec5b99]' : 'bg-white/15'
                                                    }`}>
                                                        <div className={`w-4 md:w-5 h-4 md:h-5 rounded-full bg-white shadow transition-transform ${
                                                            isChecked ? 'translate-x-4 md:translate-x-5 bg-white' : 'translate-x-0 bg-white/60'
                                                        }`} />
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="pt-1.5 flex flex-col sm:flex-row items-center justify-center gap-2 max-w-md mx-auto">
                                    <button
                                        onClick={() => setStep(4)}
                                        className="w-full sm:flex-1 h-10 md:h-12 rounded-xl font-[950] text-xs sm:text-sm text-black bg-white hover:bg-white/90 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                                    >
                                        <span>{selectedTools.length > 0 ? 'Continuar con extras' : 'Continuar al paso final'}</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </button>

                                    {selectedTools.length > 0 && (
                                        <button
                                            onClick={() => {
                                                setSelectedTools([]);
                                                setStep(4);
                                            }}
                                            className="w-full sm:w-auto h-9 md:h-12 px-4 rounded-xl font-bold text-[11px] md:text-xs text-white/50 hover:text-white border border-white/10 cursor-pointer"
                                        >
                                            Sin extras
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        )}

                        {/* ================= PASO 4: SOPORTE ================= */}
                        {step === 4 && (
                            <motion.div
                                key="step-4"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                transition={{ duration: 0.15 }}
                                className="space-y-1.5 md:space-y-0 md:grid md:grid-cols-2 md:gap-5"
                            >
                                {SUPPORT_OPTIONS.map((option) => {
                                    const Icon = option.icon;
                                    const isSelected = selectedSupport === option.id;
                                    const isFeedback = activeFeedback === option.id;

                                    return (
                                        <div
                                            key={option.id}
                                            onClick={() => handleSelectSupport(option)}
                                            className={`group p-2.5 sm:p-3 md:p-6 rounded-xl md:rounded-2xl border transition-all duration-150 cursor-pointer select-none flex md:flex-col justify-between items-center md:items-start gap-2.5 md:gap-4 md:min-h-[160px] ${
                                                isSelected || isFeedback
                                                    ? 'border-[#ec5b99] bg-[#ec5b99]/[0.08] shadow-[0_0_20px_rgba(236,91,153,0.25)] scale-[0.995]'
                                                    : 'border-white/10 bg-white/[0.025] hover:border-[#ec5b99]/40 hover:bg-white/[0.05]'
                                            }`}
                                        >
                                            <div className="flex md:flex-col items-center md:items-start gap-2.5 md:gap-3 min-w-0">
                                                <div className={`p-2 md:p-3 rounded-lg md:rounded-xl border shrink-0 transition-all ${
                                                    isSelected || isFeedback
                                                        ? 'border-[#ec5b99]/60 bg-[#ec5b99]/20 text-[#ec5b99]'
                                                        : 'border-white/10 bg-white/5 text-[#ec5b99]/80'
                                                }`}>
                                                    <Icon className="w-4 h-4 md:w-6 md:h-6" />
                                                </div>

                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-1.5 mb-0.5">
                                                        <h3 className="text-xs sm:text-sm md:text-base font-bold text-white tracking-tight truncate">
                                                            {option.title}
                                                        </h3>
                                                        <span className="text-[9px] font-bold uppercase px-1.5 py-0.2 rounded bg-[#ec5b99]/15 text-[#ffa6c9]">
                                                            {option.badge}
                                                        </span>
                                                    </div>
                                                    <p className="text-[11px] md:text-xs text-white/50 truncate md:whitespace-normal">
                                                        {option.description}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="shrink-0 md:self-end">
                                                <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border flex items-center justify-center transition-all ${
                                                    isSelected || isFeedback
                                                        ? 'border-[#ec5b99] bg-[#ec5b99] text-white font-black'
                                                        : 'border-white/20 text-transparent'
                                                }`}>
                                                    <Check className="w-2.5 h-2.5 md:w-3 md:h-3 stroke-[3]" />
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </motion.div>
                        )}

                        {/* ================= CUSTOM SOFTWARE SPECIAL SCREEN ================= */}
                        {step === 'custom_software' && (
                            <motion.div
                                key="step-custom"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.16 }}
                                className="space-y-3 text-center max-w-xl mx-auto"
                            >
                                <div className="p-4 md:p-6 rounded-2xl border border-[#ec5b99]/30 bg-[#ec5b99]/5 text-left space-y-2">
                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ec5b99]/20 text-[#ffa6c9] text-xs font-bold">
                                        <Code2 className="w-3.5 h-3.5 text-[#ec5b99]" />
                                        <span>Levantamiento Técnico</span>
                                    </div>
                                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-white">
                                        Software a medida y Apps Móviles
                                    </h3>
                                    <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                                        Las aplicaciones móviles y sistemas complejos se cotizan analizando las funciones específicas para darte un presupuesto exacto por etapas.
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    <a
                                        href={customSoftwareWhatsAppUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full h-11 md:h-12 rounded-xl font-[950] text-xs sm:text-sm text-black bg-[#25D366] hover:bg-[#20ba59] transition-all flex items-center justify-center gap-2 shadow-lg"
                                    >
                                        <WhatsAppIcon className="w-4 h-4" />
                                        <span>Coordinar reunión por WhatsApp</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </a>

                                    <button
                                        onClick={handleReset}
                                        className="py-1 text-[11px] text-white/50 hover:text-white transition-colors"
                                    >
                                        ← Volver y elegir otro plan
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* ================= PANTALLA FINAL: TIPOGRAFÍA LIMPIA, POSICIONAMIENTO EN GOOGLE ================= */}
                        {step === 'summary' && (
                            <motion.div
                                key="step-summary"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.18 }}
                                className="space-y-2 md:space-y-0 md:grid md:grid-cols-12 md:gap-6 items-center text-center md:text-left"
                            >
                                {/* Left Column on Desktop (7 cols): Gift & Choices */}
                                <div className="md:col-span-7 space-y-2">
                                    {/* 1. EL REGALO DESBLOQUEADO (POSICIONAMIENTO EN GOOGLE DE REGALO) */}
                                    <div className="rounded-xl border border-[#ec5b99]/50 bg-gradient-to-r from-[#ec5b99]/15 via-[#25D366]/10 to-transparent p-2.5 md:p-4 text-left flex items-center justify-between gap-2.5 shadow-[0_0_20px_rgba(236,91,153,0.15)]">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-[#ec5b99]/20 text-[#ec5b99] flex items-center justify-center shrink-0 font-bold text-sm md:text-base">
                                                🎁
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-1.5 flex-wrap">
                                                    <span className="text-xs md:text-sm font-black text-white">Posicionamiento en Google de Regalo</span>
                                                    <span className="font-recto text-[9px] md:text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#25D366] text-black tracking-wide shrink-0">
                                                        Ahorras $85.000
                                                    </span>
                                                </div>
                                                <div className="text-[11px] md:text-xs text-white/70 truncate">
                                                    Tu negocio en los primeros lugares de tu ciudad
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 2. RESUMEN EN LÍNEAS */}
                                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-2 md:p-3.5 space-y-1 text-xs">
                                        <div className="flex justify-between text-white/80">
                                            <span className="text-white/40">Plan:</span>
                                            <span className="font-bold text-white truncate max-w-[220px]">{currentProjectObj?.title}</span>
                                        </div>
                                        <div className="flex justify-between text-white/80">
                                            <span className="text-white/40">Correos:</span>
                                            <span className="font-bold text-white">{currentEmailObj?.title}</span>
                                        </div>
                                        {selectedTools.length > 0 && (
                                            <div className="flex justify-between text-white/80">
                                                <span className="text-white/40">Extras:</span>
                                                <span className="font-bold text-white truncate max-w-[220px]">
                                                    {selectedTools.map(id => TOOL_OPTIONS.find(t => t.id === id)?.title).join(', ')}
                                                </span>
                                            </div>
                                        )}
                                        <div className="flex justify-between text-white/80">
                                            <span className="text-white/40">Soporte:</span>
                                            <span className="font-bold text-white">{currentSupportObj?.title}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column on Desktop (5 cols): Total Investment & WhatsApp */}
                                <div className="md:col-span-5 space-y-2 md:space-y-3 md:bg-black/60 md:p-6 md:rounded-2xl md:border md:border-white/10">
                                    <div className="py-0.5 md:py-1">
                                        <div className="text-[10px] font-mono uppercase tracking-widest text-white/40">
                                            Inversión Total • Pago Único
                                        </div>
                                        {/* Tipografía de precio recta, limpia y moderna */}
                                        <div className="font-recto text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-black text-white py-0.5 tracking-tight">
                                            {formatCLP(totalPrice)}
                                        </div>
                                        <div className="text-[11px] text-white/50">
                                            Sin mensualidades obligatorias
                                        </div>
                                    </div>

                                    {/* Action button */}
                                    <div className="pt-0.5 space-y-1.5">
                                        <a
                                            href={buildWhatsAppUrl()}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full h-11 md:h-12 rounded-xl font-[950] text-xs sm:text-sm text-black bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-[0_8px_30px_rgba(37,211,102,0.3)] cursor-pointer"
                                        >
                                            <WhatsAppIcon className="w-4 h-4" />
                                            <span>Pedir este proyecto por WhatsApp</span>
                                            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                                        </a>

                                        <button
                                            onClick={handleReset}
                                            className="w-full py-0.5 text-center text-[11px] text-white/40 hover:text-white transition-colors cursor-pointer"
                                        >
                                            Volver a cotizar / Reiniciar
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
