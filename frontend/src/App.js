import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import { 
  Calendar, FileText, Receipt, Users, Camera, Package, 
  BarChart3, MessageCircle, Shield,  Zap, Heart,
  Stethoscope, Brain, Salad, Smile, Sparkles, Activity,
  Scissors, Flower2, Dumbbell, Sun, Palette, Leaf,
  Waves, Hand, Menu, X, Check, Star, ArrowRight,
  ChevronRight, Phone, Mail, MapPin
} from 'lucide-react';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SpecialtyPage from './pages/SpecialtyPage';
import "@/App.css";

// Color palette for specialty icons
const iconColors = {
  blue: { bg: 'bg-blue-500/15', text: 'text-blue-400' },
  purple: { bg: 'bg-purple-500/15', text: 'text-purple-400' },
  teal: { bg: 'bg-teal-500/15', text: 'text-teal-400' },
  pink: { bg: 'bg-pink-500/15', text: 'text-pink-400' },
  amber: { bg: 'bg-amber-500/15', text: 'text-amber-400' },
  green: { bg: 'bg-emerald-500/15', text: 'text-emerald-400' },
  rose: { bg: 'bg-rose-500/15', text: 'text-rose-400' },
  cyan: { bg: 'bg-cyan-500/15', text: 'text-cyan-400' },
  indigo: { bg: 'bg-indigo-500/15', text: 'text-indigo-400' },
  orange: { bg: 'bg-orange-500/15', text: 'text-orange-400' },
  lime: { bg: 'bg-lime-500/15', text: 'text-lime-400' },
  violet: { bg: 'bg-violet-500/15', text: 'text-violet-400' },
};

// Data
const stats = [
  { number: "500+", label: "clínicas activas" },
  { number: "50,000+", label: "pacientes gestionados" },
  { number: "18", label: "especialidades" }
];

const specialties = {
  salud: [
    { name: "Dental", slug: "dental", desc: "Odontograma, periodontograma y radiografías digitales.", icon: Smile, color: iconColors.blue },
    { name: "Medicina General", slug: "medicina-general", desc: "Consulta con CIE-10, vitales y prescripciones.", icon: Stethoscope, color: iconColors.teal },
    { name: "Nutrición", slug: "nutricion", desc: "Planes alimenticios, IMC y seguimiento de peso.", icon: Salad, color: iconColors.green },
    { name: "Psicología", slug: "psicologia", desc: "Notas SOAP/BIRP, escalas PHQ-9 y plan terapéutico.", icon: Brain, color: iconColors.purple },
    { name: "Dermatología", slug: "dermatologia", desc: "Registro fotográfico de lesiones y tratamientos.", icon: Sun, color: iconColors.amber },
    { name: "Fisioterapia", slug: "fisioterapia", desc: "Ejercicios personalizados, ROM y evolución.", icon: Activity, color: iconColors.lime },
    { name: "Podología", slug: "podologia", desc: "Evaluación podológica, ortesis y pie diabético.", icon: Dumbbell, color: iconColors.rose }
  ],
  estetica: [
    { name: "Medicina Estética", slug: "medicina-estetica", desc: "Botox, fillers, PRP y protocolos faciales.", icon: Sparkles, color: iconColors.pink },
    { name: "Clínicas Capilares", slug: "clinicas-capilares", desc: "Trasplante capilar, PRP y seguimiento folicular.", icon: Scissors, color: iconColors.violet }
  ],
  belleza: [
    { name: "Centros de Estética", slug: "centros-estetica", desc: "Faciales, corporales y aparatología avanzada.", icon: Flower2, color: iconColors.rose },
    { name: "Cejas y Pestañas", slug: "cejas-pestanas", desc: "Microblading, extensiones y diseño personalizado.", icon: Sparkles, color: iconColors.cyan },
    { name: "Masajes", slug: "masajes", desc: "Terapéuticos, deportivos y relajantes.", icon: Hand, color: iconColors.amber },
    { name: "Depilación Láser", slug: "depilacion-laser", desc: "Control por zona, sesiones y fototipos.", icon: Zap, color: iconColors.orange },
    { name: "Peluquerías", slug: "peluquerias", desc: "Colorimetría, fórmulas y agenda por servicio.", icon: Scissors, color: iconColors.indigo },
    { name: "Medicina Alternativa", slug: "medicina-alternativa", desc: "Acupuntura, herbolaria y terapias holísticas.", icon: Leaf, color: iconColors.green },
    { name: "Uñas", slug: "unas", desc: "Manicura, pedicura, gel, acrílico y nail art.", icon: Palette, color: iconColors.pink },
    { name: "Spas", slug: "spas", desc: "Circuitos de agua, envolturas y paquetes relax.", icon: Waves, color: iconColors.teal }
  ]
};

const features = [
  { name: "Agenda inteligente", desc: "Confirmación automática por WhatsApp. Cero dobles reservaciones.", icon: Calendar, color: iconColors.blue, span: "md:col-span-6" },
  { name: "Expediente clínico", desc: "Formularios especializados por categoría con notas SOAP.", icon: FileText, color: iconColors.purple, span: "md:col-span-6" },
  { name: "Facturación CFDI 4.0", desc: "Timbrado automático, pagos a plazos y reportes fiscales.", icon: Receipt, color: iconColors.amber, span: "md:col-span-4" },
  { name: "Portal del paciente", desc: "Citas, historial y pagos — acceso seguro por link.", icon: Users, color: iconColors.teal, span: "md:col-span-4" },
  { name: "Fotos antes/después", desc: "Comparación visual por ángulo para documentar progreso.", icon: Camera, color: iconColors.pink, span: "md:col-span-4" },
  { name: "Paquetes y bonos", desc: "Sesiones prepagadas con control de redención automático.", icon: Package, color: iconColors.green, span: "md:col-span-6" },
  { name: "Inventario", desc: "Stock en tiempo real con alertas de mínimo y trazabilidad.", icon: Shield, color: iconColors.orange, span: "md:col-span-3" },
  { name: "Reportes y analytics", desc: "KPIs, revenue, churn y ocupación para decidir con datos.", icon: BarChart3, color: iconColors.indigo, span: "md:col-span-3" }
];

const pricingPlans = [
  {
    name: "Básico",
    subtitle: "Para consultorios individuales",
    price: "$499",
    period: "/mes",
    features: ["1 profesional", "200 pacientes", "Agenda completa", "Expediente clínico", "Facturación básica", "Soporte por email"],
    cta: "Empezar 14 días gratis",
    highlighted: false
  },
  {
    name: "Profesional",
    subtitle: "El más popular",
    price: "$999",
    period: "/mes",
    features: ["Hasta 5 profesionales", "Pacientes ilimitados", "Todo lo del Básico", "Fotos antes/después", "Paquetes y membresías", "WhatsApp bidireccional", "Soporte prioritario"],
    cta: "Empezar 14 días gratis",
    highlighted: true
  },
  {
    name: "Clínica",
    subtitle: "Para equipos grandes",
    price: "$2,499",
    period: "/mes",
    features: ["Profesionales ilimitados", "Todo lo del Profesional", "Múltiples sucursales", "Inventario avanzado", "Reportes y analytics", "API access", "Soporte 24/7"],
    cta: "Empezar 14 días gratis",
    highlighted: false
  }
];

const testimonials = [
  {
    quote: "Los expedientes digitales para odontología me ahorraron horas cada semana. Mis pacientes adoran el portal de citas.",
    name: "Dra. María García",
    role: "Directora · Clínica Dental Sonrisa · CDMX",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face"
  },
  {
    quote: "Los paquetes y fotos antes/después son increíbles. La agenda con WhatsApp eliminó las inasistencias casi por completo.",
    name: "Lic. Andrea Torres",
    role: "Fundadora · Centro de Estética Bella · Monterrey",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop&crop=face"
  },
  {
    quote: "Los ejercicios personalizados y el seguimiento ROM me permiten dar un servicio de primer nivel.",
    name: "Dr. Carlos Mendoza",
    role: "Fisioterapeuta · Fisioterapia Integral · Guadalajara",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop&crop=face"
  }
];

const steps = [
  { number: "1", title: "Crea tu cuenta", desc: "Elige tu especialidad, nombra tu clínica y registra tu primer profesional." },
  { number: "2", title: "Configura tu agenda", desc: "Define horarios, servicios y conecta WhatsApp para recordatorios automáticos." },
  { number: "3", title: "Recibe pacientes", desc: "Agenda citas, crea expedientes y factura — todo desde un solo panel." }
];

// Components
const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  
  return (
    <header className="backdrop-blur-xl bg-[#0B0F1E]/80 border-b border-[rgba(99,102,241,0.1)] z-50 sticky top-0" data-testid="header">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          <a href="/" className="flex items-center gap-2.5" data-testid="logo">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-600/20">
              <span className="text-white font-black text-lg" style={{ fontFamily: 'Outfit' }}>M</span>
            </div>
            <span className="font-bold text-xl text-white" style={{ fontFamily: 'Outfit' }}>MediFlow</span>
          </a>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#especialidades" className="text-slate-400 hover:text-white transition-colors font-medium" data-testid="nav-especialidades">Especialidades</a>
            <a href="#funciones" className="text-slate-400 hover:text-white transition-colors font-medium" data-testid="nav-funciones">Funciones</a>
            <a href="#precios" className="text-slate-400 hover:text-white transition-colors font-medium" data-testid="nav-precios">Precios</a>
            <a href="#testimonios" className="text-slate-400 hover:text-white transition-colors font-medium" data-testid="nav-testimonios">Contacto</a>
          </nav>
          
          <div className="hidden md:flex items-center gap-4">
            <Link to="/login" className="text-slate-400 hover:text-white transition-colors font-medium" data-testid="login-link">Iniciar sesión</Link>
            <Link 
              to="/register" 
              className="btn-purple text-white px-6 py-3 rounded-full font-semibold"
              data-testid="cta-header"
            >
              Comenzar gratis
            </Link>
          </div>
          
          <button 
            className="md:hidden p-2 text-slate-400" 
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="mobile-menu-toggle"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0E1229] border-t border-[rgba(99,102,241,0.1)]"
            data-testid="mobile-menu"
          >
            <nav className="flex flex-col p-6 gap-4">
              <a href="#especialidades" className="text-slate-400 hover:text-white font-medium py-2" onClick={() => setMobileOpen(false)}>Especialidades</a>
              <a href="#funciones" className="text-slate-400 hover:text-white font-medium py-2" onClick={() => setMobileOpen(false)}>Funciones</a>
              <a href="#precios" className="text-slate-400 hover:text-white font-medium py-2" onClick={() => setMobileOpen(false)}>Precios</a>
              <a href="#testimonios" className="text-slate-400 hover:text-white font-medium py-2" onClick={() => setMobileOpen(false)}>Contacto</a>
              <hr className="border-[rgba(99,102,241,0.1)]" />
              <a href="/login" className="text-slate-400 font-medium py-2">Iniciar sesión</a>
              <Link to="/register" className="btn-purple text-white px-6 py-3 rounded-full font-semibold text-center">Comenzar gratis</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => (
  <section className="relative overflow-hidden hero-mesh py-20 md:py-32" data-testid="hero-section">
    {/* Decorative orbs */}
    <div className="orb orb-purple w-96 h-96 -top-48 -right-48" />
    <div className="orb orb-teal w-72 h-72 bottom-0 left-0" />
    
    <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-[#111631] border border-[rgba(99,102,241,0.2)] rounded-full px-4 py-2 mb-6"
          >
            <div className="flex -space-x-1.5">
              <div className="w-5 h-5 rounded-full bg-indigo-500" />
              <div className="w-5 h-5 rounded-full bg-violet-500" />
              <div className="w-5 h-5 rounded-full bg-purple-500" />
            </div>
            <span className="text-sm text-slate-300">Usado por <span className="text-violet-400 font-semibold">500+</span> clínicas en México</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95] text-white mb-6" style={{ fontFamily: 'Outfit' }} data-testid="hero-title">
            El software que tu{' '}
            <span className="gradient-text-purple">clínica</span>{' '}
            necesita
          </h1>
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-8 max-w-lg" data-testid="hero-description">
            Gestión integral para clínicas de salud, medicina estética y belleza. 
            Agenda, expedientes, facturación y WhatsApp — todo en un solo lugar.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a 
              href="/register" 
              className="btn-purple inline-flex items-center justify-center gap-2 text-white px-8 py-4 rounded-full font-semibold text-lg"
              data-testid="hero-cta-primary"
            >
              Comenzar gratis
              <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="#especialidades" 
              className="btn-outline-dark inline-flex items-center justify-center gap-2 text-slate-300 px-8 py-4 rounded-full font-semibold text-lg"
              data-testid="hero-cta-secondary"
            >
              Ver especialidades
            </a>
          </div>
          
          <div className="flex flex-wrap gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                data-testid={`hero-stat-${i}`}
              >
                <div className="text-3xl md:text-4xl font-black text-white" style={{ fontFamily: 'Outfit' }}>{stat.number}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-violet-500/10 border border-[rgba(99,102,241,0.15)]">
            <img 
              src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop"
              alt="Doctora usando MediFlow"
              className="w-full h-auto"
              data-testid="hero-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1E]/60 to-transparent" />
          </div>
          
          {/* Floating stats card */}
          <motion.div 
            className="absolute -bottom-6 -left-6 glass-dark rounded-2xl p-4 shadow-xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            data-testid="floating-card-1"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-500/15 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <div className="text-xs text-slate-500">Citas hoy</div>
                <div className="text-lg font-bold text-white">24 confirmadas</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="absolute -top-4 -right-4 glass-dark rounded-2xl p-3 shadow-xl"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
            data-testid="floating-card-2"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-emerald-500/15 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <div className="text-xs text-slate-500">WhatsApp</div>
                <div className="text-sm font-semibold text-emerald-400">Confirmado</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

const LogosCarousel = () => (
  <section className="py-10 border-y border-[rgba(99,102,241,0.08)] bg-[#0B0F1E]" data-testid="logos-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12 mb-6">
      <p className="text-center text-sm text-slate-600 font-medium">
        Utilizado por clínicas líderes en México
      </p>
    </div>
    <Marquee gradient gradientColor="#0B0F1E" gradientWidth={100} speed={35}>
      {['Dental Sonrisa', 'Clínica Vital', 'EstétiCare', 'NutriSalud', 'Centro Bella', 'FisioPlus', 'DermaClin', 'PsicoWell'].map((name, i) => (
        <div key={i} className="mx-10 logo-item flex items-center justify-center h-10">
          <div className="flex items-center gap-2 text-slate-500">
            <Heart className="w-5 h-5" />
            <span className="font-semibold text-base whitespace-nowrap">{name}</span>
          </div>
        </div>
      ))}
    </Marquee>
  </section>
);

const Specialties = () => {
  const [activeTab, setActiveTab] = useState('salud');
  
  const tabs = [
    { id: 'salud', label: 'Salud', icon: Stethoscope },
    { id: 'estetica', label: 'Medicina Estética', icon: Sparkles },
    { id: 'belleza', label: 'Belleza y Bienestar', icon: Flower2 }
  ];
  
  return (
    <section id="especialidades" className="py-24 md:py-32 section-alt relative" data-testid="specialties-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-violet-400 mb-4 block">
            18 especialidades
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4" style={{ fontFamily: 'Outfit' }} data-testid="specialties-title">
            Diseñado para tu especialidad
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Cada categoría tiene formularios clínicos, herramientas y flujos únicos.
          </p>
        </motion.div>
        
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`spec-tab flex items-center gap-2 px-6 py-3 rounded-full font-semibold ${
                activeTab === tab.id 
                  ? 'active text-white' 
                  : 'bg-[#111631] border border-[rgba(99,102,241,0.1)] text-slate-400 hover:text-white hover:border-[rgba(99,102,241,0.25)]'
              }`}
              data-testid={`tab-${tab.id}`}
            >
              <tab.icon className="w-5 h-5 relative z-10" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
        
        {/* Specialty cards */}
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          data-testid="specialties-grid"
        >
          {specialties[activeTab].map((spec, i) => (
            <motion.div
              key={spec.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              data-testid={`specialty-card-${i}`}
            >
              <Link to={`/${spec.slug}`} className="card-dark p-6 group cursor-pointer block h-full">
                <div className={`w-12 h-12 ${spec.color.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <spec.icon className={`w-6 h-6 ${spec.color.text}`} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2" style={{ fontFamily: 'Outfit' }}>{spec.name}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{spec.desc}</p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => (
  <section id="funciones" className="py-24 md:py-32 bg-[#0B0F1E] relative" data-testid="features-section">
    <div className="orb orb-indigo w-80 h-80 top-20 right-0" />
    
    <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-violet-400 mb-4 block">
          Todo incluido
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4" style={{ fontFamily: 'Outfit' }} data-testid="features-title">
          Todo lo que necesitas en un solo lugar
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Herramientas potentes que reemplazan hojas de cálculo, cuadernos y apps separadas.
        </p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {features.map((feature, i) => (
          <motion.div
            key={feature.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className={`bento-dark p-8 ${feature.span}`}
            data-testid={`feature-card-${i}`}
          >
            <div className={`w-14 h-14 ${feature.color.bg} rounded-2xl flex items-center justify-center mb-6`}>
              <feature.icon className={`w-7 h-7 ${feature.color.text}`} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2" style={{ fontFamily: 'Outfit' }}>{feature.name}</h3>
            <p className="text-slate-400">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const WhatsAppSection = () => (
  <section className="py-24 md:py-32 section-alt" data-testid="whatsapp-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-400 mb-4 block">
            WhatsApp bidireccional incluido
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6" style={{ fontFamily: 'Outfit' }} data-testid="whatsapp-title">
            Tus pacientes confirman respondiendo{' '}
            <span className="gradient-text-teal">"sí" o "no"</span>
          </h2>
          <p className="text-lg text-slate-400 mb-8">
            Sin apps extra, sin complicaciones. Recordatorios automáticos y confirmación instantánea directamente en WhatsApp.
          </p>
          <a 
            href="/register" 
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-lg hover:shadow-emerald-500/25"
            data-testid="whatsapp-cta"
          >
            <MessageCircle className="w-5 h-5" />
            Probarlo gratis
          </a>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Phone mockup */}
          <div className="bg-[#0a0e1a] rounded-[3rem] p-4 max-w-sm mx-auto border border-[rgba(99,102,241,0.1)] shadow-2xl shadow-black/30">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-500 rounded-t-[2.5rem] px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold">MediFlow</div>
                  <div className="text-emerald-100 text-xs">En línea</div>
                </div>
              </div>
            </div>
            <div className="bg-[#080b16] rounded-b-[2.5rem] p-4 space-y-3">
              <div className="bg-emerald-900/40 rounded-2xl rounded-tl-none p-3 max-w-[80%] border border-emerald-800/30">
                <p className="text-sm text-slate-200">Hola María! Te recordamos tu cita mañana a las 10:00 AM con el Dr. García.</p>
                <p className="text-xs text-emerald-400 mt-2">Responde "sí" para confirmar o "no" para cancelar.</p>
              </div>
              <div className="bg-indigo-900/30 rounded-2xl rounded-tr-none p-3 max-w-[40%] ml-auto border border-indigo-800/30">
                <p className="text-sm text-white font-medium">sí</p>
              </div>
              <div className="bg-emerald-900/40 rounded-2xl rounded-tl-none p-3 max-w-[70%] border border-emerald-800/30">
                <p className="text-sm text-slate-200">Tu cita está confirmada. Te esperamos!</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Steps = () => (
  <section className="py-24 md:py-32 bg-[#0B0F1E] relative" data-testid="steps-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-violet-400 mb-4 block">
          Fácil configuración
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4" style={{ fontFamily: 'Outfit' }} data-testid="steps-title">
          Empieza en 3 pasos
        </h2>
        <p className="text-lg text-slate-400">
          Configura tu clínica en menos de 5 minutos.
        </p>
      </motion.div>
      
      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative"
            data-testid={`step-${i}`}
          >
            <div className="card-dark p-8 h-full">
              <div className="step-number w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-2xl font-black text-white" style={{ fontFamily: 'Outfit' }}>{step.number}</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-3" style={{ fontFamily: 'Outfit' }}>{step.title}</h3>
              <p className="text-slate-400">{step.desc}</p>
            </div>
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                <ChevronRight className="w-6 h-6 text-violet-500/50" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section id="precios" className="py-24 md:py-32 section-alt relative" data-testid="pricing-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="inline-flex items-center gap-1.5 bg-violet-500/15 border border-violet-500/20 text-violet-400 text-xs font-bold tracking-wider uppercase px-4 py-1.5 rounded-full mb-6">
          14 días gratis
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4" style={{ fontFamily: 'Outfit' }} data-testid="pricing-title">
          Precios simples y transparentes
        </h2>
        <p className="text-lg text-slate-400">
          Sin tarjeta de crédito. Cancela cuando quieras.
        </p>
      </motion.div>
      
      <div className="grid md:grid-cols-3 gap-6 items-start">
        {pricingPlans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-[1.3rem] p-8 h-full ${
              plan.highlighted 
                ? 'pricing-glow bg-[#111631] text-white md:scale-105 z-10' 
                : 'card-dark'
            }`}
            data-testid={`pricing-card-${i}`}
          >
            {plan.highlighted && (
              <span className="inline-block bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4">
                Más popular
              </span>
            )}
            <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Outfit' }}>
              {plan.name}
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              {plan.subtitle}
            </p>
            <div className="mb-6">
              <span className="text-5xl font-black text-white" style={{ fontFamily: 'Outfit' }}>
                {plan.price}
              </span>
              <span className="text-slate-500">{plan.period}</span>
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-0.5 text-emerald-400 flex-shrink-0" />
                  <span className="text-slate-300">{feature}</span>
                </li>
              ))}
            </ul>
            <a 
              href={`/register?plan=${plan.name.toLowerCase()}`}
              className={`block text-center py-4 rounded-full font-semibold transition-all ${
                plan.highlighted 
                  ? 'btn-purple text-white' 
                  : 'bg-[#1a2044] hover:bg-[#222a55] text-white border border-[rgba(99,102,241,0.15)]'
              }`}
              data-testid={`pricing-cta-${i}`}
            >
              {plan.cta}
            </a>
          </motion.div>
        ))}
      </div>
      
      <p className="text-center text-sm text-slate-600 mt-8">
        Precios en MXN. Aceptamos tarjeta de crédito/débito y transferencia SPEI.
      </p>
    </div>
  </section>
);

const Testimonials = () => (
  <section id="testimonios" className="py-24 md:py-32 bg-[#0B0F1E]" data-testid="testimonials-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-violet-400 mb-4 block">
          Testimonios
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4" style={{ fontFamily: 'Outfit' }} data-testid="testimonials-title">
          Lo que dicen nuestros clientes
        </h2>
        <p className="text-lg text-slate-400">
          Profesionales reales que transformaron su práctica.
        </p>
      </motion.div>
      
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="testimonial-dark p-8"
            data-testid={`testimonial-${i}`}
          >
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">"{testimonial.quote}"</p>
            <div className="flex items-center gap-3">
              <img 
                src={testimonial.image} 
                alt={testimonial.name}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-violet-500/20"
              />
              <div>
                <div className="font-semibold text-white text-sm">{testimonial.name}</div>
                <div className="text-xs text-slate-500">{testimonial.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="py-24 md:py-32 cta-gradient relative overflow-hidden" data-testid="final-cta-section">
    <div className="orb orb-purple w-96 h-96 -top-48 right-0 opacity-30" />
    <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6" style={{ fontFamily: 'Outfit' }} data-testid="final-cta-title">
          Empieza hoy — 14 días gratis
        </h2>
        <p className="text-xl text-white/70 mb-8">
          Sin tarjeta de crédito. Configura tu clínica en 5 minutos.
        </p>
        <a 
          href="/register" 
          className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0B0F1E] px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg shadow-black/20"
          data-testid="final-cta-button"
        >
          Crear cuenta gratis
          <ArrowRight className="w-5 h-5" />
        </a>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#080b16] text-white pt-16 pb-8 border-t border-[rgba(99,102,241,0.08)]" data-testid="footer">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid md:grid-cols-5 gap-10 mb-12">
        <div className="md:col-span-2">
          <a href="/" className="flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-black text-lg" style={{ fontFamily: 'Outfit' }}>M</span>
            </div>
            <span className="font-bold text-xl" style={{ fontFamily: 'Outfit' }}>MediFlow</span>
          </a>
          <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
            Software de gestión para clínicas de salud, estética y belleza en México.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4 text-sm text-slate-300" style={{ fontFamily: 'Outfit' }}>Especialidades</h4>
          <ul className="space-y-2 text-slate-500 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Dental</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Medicina General</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Nutrición</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Psicología</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Medicina Estética</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Fisioterapia</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4 text-sm text-slate-300" style={{ fontFamily: 'Outfit' }}>Producto</h4>
          <ul className="space-y-2 text-slate-500 text-sm">
            <li><a href="#funciones" className="hover:text-white transition-colors">Funciones</a></li>
            <li><a href="#precios" className="hover:text-white transition-colors">Precios</a></li>
            <li><a href="#especialidades" className="hover:text-white transition-colors">Especialidades</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Directorio</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4 text-sm text-slate-300" style={{ fontFamily: 'Outfit' }}>Contacto</h4>
          <ul className="space-y-3 text-slate-500 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-slate-600" />
              <a href="mailto:hola@mediflow.app" className="hover:text-white transition-colors">hola@mediflow.app</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-slate-600" />
              <a href="tel:+525512345678" className="hover:text-white transition-colors">+52 55 1234 5678</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-slate-600" />
              <span>Ciudad de México</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="divider-glow mb-6" />
      
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-600 text-sm">
          © 2026 MediFlow. Todos los derechos reservados.
        </p>
        <div className="flex gap-6 text-slate-600 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacidad</a>
          <a href="#" className="hover:text-white transition-colors">Términos</a>
        </div>
      </div>
    </div>
  </footer>
);

const HomePage = () => (
  <div className="App min-h-screen bg-[#0B0F1E]">
    <Header />
    <main>
      <Hero />
      <LogosCarousel />
      <Specialties />
      <Features />
      <WhatsAppSection />
      <Steps />
      <Pricing />
      <Testimonials />
      <FinalCTA />
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/:slug" element={<SpecialtyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
