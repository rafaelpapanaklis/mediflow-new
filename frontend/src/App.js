import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import { 
  Calendar, FileText, Receipt, Users, Camera, Package, 
  BarChart3, MessageCircle, Clock, Shield, Zap, Heart,
  Stethoscope, Brain, Salad, Smile, Sparkles, Activity,
  Scissors, Flower2, Dumbbell, Sun, Palette, Leaf,
  Waves, Hand, Menu, X, Check, Star, ArrowRight,
  ChevronRight, Phone, Mail, MapPin, Play
} from 'lucide-react';
import "@/App.css";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

// Data
const stats = [
  { number: "500+", label: "clínicas activas" },
  { number: "50,000+", label: "pacientes gestionados" },
  { number: "18", label: "especialidades" }
];

const specialties = {
  salud: [
    { name: "Dental", desc: "Odontograma, periodontograma y radiografías digitales.", icon: Smile },
    { name: "Medicina General", desc: "Consulta con CIE-10, vitales y prescripciones.", icon: Stethoscope },
    { name: "Nutrición", desc: "Planes alimenticios, IMC y seguimiento de peso.", icon: Salad },
    { name: "Psicología", desc: "Notas SOAP/BIRP, escalas PHQ-9 y plan terapéutico.", icon: Brain },
    { name: "Dermatología", desc: "Registro fotográfico de lesiones y tratamientos.", icon: Sun },
    { name: "Fisioterapia", desc: "Ejercicios personalizados, ROM y evolución.", icon: Activity },
    { name: "Podología", desc: "Evaluación podológica, ortesis y pie diabético.", icon: Dumbbell }
  ],
  estetica: [
    { name: "Medicina Estética", desc: "Botox, fillers, PRP y protocolos faciales.", icon: Sparkles },
    { name: "Clínicas Capilares", desc: "Trasplante capilar, PRP y seguimiento folicular.", icon: Scissors }
  ],
  belleza: [
    { name: "Centros de Estética", desc: "Faciales, corporales y aparatología avanzada.", icon: Flower2 },
    { name: "Cejas y Pestañas", desc: "Microblading, extensiones y diseño personalizado.", icon: Sparkles },
    { name: "Masajes", desc: "Terapéuticos, deportivos y relajantes.", icon: Hand },
    { name: "Depilación Láser", desc: "Control por zona, sesiones y fototipos.", icon: Zap },
    { name: "Peluquerías", desc: "Colorimetría, fórmulas y agenda por servicio.", icon: Scissors },
    { name: "Medicina Alternativa", desc: "Acupuntura, herbolaria y terapias holísticas.", icon: Leaf },
    { name: "Uñas", desc: "Manicura, pedicura, gel, acrílico y nail art.", icon: Palette },
    { name: "Spas", desc: "Circuitos de agua, envolturas y paquetes relax.", icon: Waves }
  ]
};

const features = [
  { name: "Agenda inteligente", desc: "Confirmación automática por WhatsApp. Cero dobles reservaciones.", icon: Calendar, span: "md:col-span-6" },
  { name: "Expediente clínico", desc: "Formularios especializados por categoría con notas SOAP.", icon: FileText, span: "md:col-span-6" },
  { name: "Facturación CFDI 4.0", desc: "Timbrado automático, pagos a plazos y reportes fiscales.", icon: Receipt, span: "md:col-span-4" },
  { name: "Portal del paciente", desc: "Citas, historial y pagos — acceso seguro por link.", icon: Users, span: "md:col-span-4" },
  { name: "Fotos antes/después", desc: "Comparación visual por ángulo para documentar progreso.", icon: Camera, span: "md:col-span-4" },
  { name: "Paquetes y bonos", desc: "Sesiones prepagadas con control de redención automático.", icon: Package, span: "md:col-span-6" },
  { name: "Inventario", desc: "Stock en tiempo real con alertas de mínimo y trazabilidad.", icon: Shield, span: "md:col-span-3" },
  { name: "Reportes y analytics", desc: "KPIs, revenue, churn y ocupación para decidir con datos.", icon: BarChart3, span: "md:col-span-3" }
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
    <header className="backdrop-blur-xl bg-white/80 border-b border-slate-200 z-50 sticky top-0" data-testid="header">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          <a href="/" className="flex items-center gap-2" data-testid="logo">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900" style={{ fontFamily: 'Outfit' }}>MediFlow</span>
          </a>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#especialidades" className="text-slate-600 hover:text-emerald-600 transition-colors font-medium" data-testid="nav-especialidades">Especialidades</a>
            <a href="#funciones" className="text-slate-600 hover:text-emerald-600 transition-colors font-medium" data-testid="nav-funciones">Funciones</a>
            <a href="#precios" className="text-slate-600 hover:text-emerald-600 transition-colors font-medium" data-testid="nav-precios">Precios</a>
            <a href="#testimonios" className="text-slate-600 hover:text-emerald-600 transition-colors font-medium" data-testid="nav-testimonios">Testimonios</a>
          </nav>
          
          <div className="hidden md:flex items-center gap-4">
            <a href="/login" className="text-slate-600 hover:text-emerald-600 transition-colors font-medium" data-testid="login-link">Iniciar sesión</a>
            <a 
              href="/register" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-emerald-500/25"
              data-testid="cta-header"
            >
              Comenzar gratis
            </a>
          </div>
          
          <button 
            className="md:hidden p-2" 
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
            className="md:hidden bg-white border-t border-slate-200"
            data-testid="mobile-menu"
          >
            <nav className="flex flex-col p-6 gap-4">
              <a href="#especialidades" className="text-slate-600 hover:text-emerald-600 font-medium py-2">Especialidades</a>
              <a href="#funciones" className="text-slate-600 hover:text-emerald-600 font-medium py-2">Funciones</a>
              <a href="#precios" className="text-slate-600 hover:text-emerald-600 font-medium py-2">Precios</a>
              <a href="#testimonios" className="text-slate-600 hover:text-emerald-600 font-medium py-2">Testimonios</a>
              <hr className="border-slate-200" />
              <a href="/login" className="text-slate-600 font-medium py-2">Iniciar sesión</a>
              <a href="/register" className="bg-emerald-600 text-white px-6 py-3 rounded-full font-semibold text-center">Comenzar gratis</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/50 to-white py-20 md:py-32" data-testid="hero-section">
    <div className="hero-glow top-0 right-0" />
    <div className="hero-glow bottom-0 left-0" />
    
    <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-600 mb-4 block" data-testid="hero-overline">
            Usado por 500+ clínicas en México
          </span>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-none text-slate-900 mb-6" style={{ fontFamily: 'Outfit' }} data-testid="hero-title">
            El software que tu{' '}
            <span className="gradient-text">clínica</span>{' '}
            necesita
          </h1>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8" data-testid="hero-description">
            Gestión integral para clínicas de salud, medicina estética y belleza. 
            Agenda, expedientes, facturación y WhatsApp — todo en un solo lugar.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a 
              href="/register" 
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:shadow-emerald-500/25"
              data-testid="hero-cta-primary"
            >
              Comenzar gratis
              <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="#especialidades" 
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 px-8 py-4 rounded-full font-semibold text-lg border border-slate-200 transition-all"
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
                className="stat-item"
                data-testid={`hero-stat-${i}`}
              >
                <div className="text-3xl md:text-4xl font-black text-slate-900" style={{ fontFamily: 'Outfit' }}>{stat.number}</div>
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
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-emerald-500/10">
            <img 
              src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop"
              alt="Doctora usando MediFlow"
              className="w-full h-auto"
              data-testid="hero-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
          </div>
          
          {/* Floating stats card */}
          <motion.div 
            className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            data-testid="floating-card-1"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <div className="text-sm text-slate-500">Citas hoy</div>
                <div className="text-xl font-bold text-slate-900">24 confirmadas</div>
              </div>
            </div>
          </motion.div>
          
          {/* Another floating card */}
          <motion.div 
            className="absolute -top-4 -right-4 glass rounded-2xl p-4 shadow-xl"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
            data-testid="floating-card-2"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-cyan-600" />
              </div>
              <div>
                <div className="text-xs text-slate-500">WhatsApp</div>
                <div className="text-sm font-semibold text-emerald-600">✓ Confirmado</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

const LogosCarousel = () => (
  <section className="py-12 border-y border-slate-100 bg-white" data-testid="logos-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8">
      <p className="text-center text-sm text-slate-500 font-medium">
        Utilizado por clínicas líderes en México
      </p>
    </div>
    <Marquee gradient gradientColor="#ffffff" gradientWidth={100} speed={40}>
      {[...Array(8)].map((_, i) => (
        <div key={i} className="mx-12 flex items-center justify-center h-12 opacity-40 hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-2 text-slate-400">
            <Heart className="w-6 h-6" />
            <span className="font-semibold text-lg">Clínica {i + 1}</span>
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
    <section id="especialidades" className="py-24 md:py-32 bg-white" data-testid="specialties-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-600 mb-4 block">
            18 especialidades
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4" style={{ fontFamily: 'Outfit' }} data-testid="specialties-title">
            Diseñado para tu especialidad
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Cada categoría tiene formularios clínicos, herramientas y flujos únicos.
          </p>
        </motion.div>
        
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`specialty-tab flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                activeTab === tab.id 
                  ? 'active' 
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              data-testid={`tab-${tab.id}`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>
        
        {/* Specialty cards */}
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          data-testid="specialties-grid"
        >
          {specialties[activeTab].map((spec, i) => (
            <motion.div
              key={spec.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white border border-slate-200 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-300 hover:shadow-lg hover:shadow-emerald-500/5 group"
              data-testid={`specialty-card-${i}`}
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                <spec.icon className="w-6 h-6 text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Outfit' }}>{spec.name}</h3>
              <p className="text-sm text-slate-500">{spec.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => (
  <section id="funciones" className="py-24 md:py-32 bg-slate-50" data-testid="features-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-600 mb-4 block">
          Todo incluido
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4" style={{ fontFamily: 'Outfit' }} data-testid="features-title">
          Todo lo que necesitas en un solo lugar
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Herramientas potentes que reemplazan hojas de cálculo, cuadernos y apps separadas.
        </p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {features.map((feature, i) => (
          <motion.div
            key={feature.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className={`bento-item bg-white border border-slate-200 rounded-3xl p-8 ${feature.span}`}
            data-testid={`feature-card-${i}`}
          >
            <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
              <feature.icon className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Outfit' }}>{feature.name}</h3>
            <p className="text-slate-500">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const WhatsAppSection = () => (
  <section className="py-24 md:py-32 bg-slate-900 whatsapp-pattern relative overflow-hidden" data-testid="whatsapp-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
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
            Tus pacientes confirman respondiendo "sí" o "no"
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            Sin apps extra, sin complicaciones. Recordatorios automáticos y confirmación instantánea directamente en WhatsApp.
          </p>
          <a 
            href="/register" 
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all"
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
          {/* Phone mockup with chat */}
          <div className="bg-slate-800 rounded-[3rem] p-4 max-w-sm mx-auto shadow-2xl">
            <div className="bg-emerald-700 rounded-t-[2.5rem] px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <div className="text-white font-semibold">MediFlow</div>
                  <div className="text-emerald-200 text-xs">En línea</div>
                </div>
              </div>
            </div>
            <div className="bg-[#0a1014] rounded-b-[2.5rem] p-4 space-y-3">
              <div className="bg-emerald-800/50 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
                <p className="text-sm text-white">Hola María! 👋 Te recordamos tu cita mañana a las 10:00 AM con el Dr. García.</p>
                <p className="text-xs text-emerald-300 mt-2">Responde "sí" para confirmar o "no" para cancelar.</p>
              </div>
              <div className="bg-slate-700 rounded-2xl rounded-tr-none p-3 max-w-[60%] ml-auto">
                <p className="text-sm text-white">sí ✓</p>
              </div>
              <div className="bg-emerald-800/50 rounded-2xl rounded-tl-none p-3 max-w-[70%]">
                <p className="text-sm text-white">¡Perfecto! Tu cita está confirmada. ✅ Te esperamos!</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Steps = () => (
  <section className="py-24 md:py-32 bg-white" data-testid="steps-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-600 mb-4 block">
          Fácil configuración
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4" style={{ fontFamily: 'Outfit' }} data-testid="steps-title">
          Empieza en 3 pasos
        </h2>
        <p className="text-lg text-slate-600">
          Configura tu clínica en menos de 5 minutos.
        </p>
      </motion.div>
      
      <div className="grid md:grid-cols-3 gap-8">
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
            <div className="bg-slate-50 rounded-3xl p-8 h-full">
              <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl font-black text-white" style={{ fontFamily: 'Outfit' }}>{step.number}</span>
              </div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-3" style={{ fontFamily: 'Outfit' }}>{step.title}</h3>
              <p className="text-slate-500">{step.desc}</p>
            </div>
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                <ChevronRight className="w-8 h-8 text-emerald-300" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section id="precios" className="py-24 md:py-32 bg-slate-50" data-testid="pricing-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-600 mb-4 block">
          14 días gratis
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4" style={{ fontFamily: 'Outfit' }} data-testid="pricing-title">
          Precios simples y transparentes
        </h2>
        <p className="text-lg text-slate-600">
          Sin tarjeta de crédito. Cancela cuando quieras.
        </p>
      </motion.div>
      
      <div className="grid md:grid-cols-3 gap-8 items-start">
        {pricingPlans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-3xl p-8 h-full ${
              plan.highlighted 
                ? 'pricing-highlight text-white' 
                : 'bg-white border border-slate-200'
            }`}
            data-testid={`pricing-card-${i}`}
          >
            {plan.highlighted && (
              <span className="inline-block bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                Más popular
              </span>
            )}
            <h3 className={`text-2xl font-bold mb-1 ${plan.highlighted ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'Outfit' }}>
              {plan.name}
            </h3>
            <p className={`text-sm mb-6 ${plan.highlighted ? 'text-slate-300' : 'text-slate-500'}`}>
              {plan.subtitle}
            </p>
            <div className="mb-6">
              <span className={`text-5xl font-black ${plan.highlighted ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'Outfit' }}>
                {plan.price}
              </span>
              <span className={plan.highlighted ? 'text-slate-300' : 'text-slate-500'}>{plan.period}</span>
            </div>
            <ul className="space-y-4 mb-8">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-start gap-3">
                  <Check className={`w-5 h-5 mt-0.5 ${plan.highlighted ? 'text-emerald-400' : 'text-emerald-600'}`} />
                  <span className={plan.highlighted ? 'text-slate-200' : 'text-slate-600'}>{feature}</span>
                </li>
              ))}
            </ul>
            <a 
              href={`/register?plan=${plan.name.toLowerCase()}`}
              className={`block text-center py-4 rounded-full font-semibold transition-all ${
                plan.highlighted 
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-white' 
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
              data-testid={`pricing-cta-${i}`}
            >
              {plan.cta}
            </a>
          </motion.div>
        ))}
      </div>
      
      <p className="text-center text-sm text-slate-500 mt-8">
        Precios en MXN. Aceptamos tarjeta de crédito/débito y transferencia SPEI.
      </p>
    </div>
  </section>
);

const Testimonials = () => (
  <section id="testimonios" className="py-24 md:py-32 bg-white" data-testid="testimonials-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-600 mb-4 block">
          Testimonios
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4" style={{ fontFamily: 'Outfit' }} data-testid="testimonials-title">
          Lo que dicen nuestros clientes
        </h2>
        <p className="text-lg text-slate-600">
          Profesionales reales que transformaron su práctica.
        </p>
      </motion.div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="testimonial-card bg-slate-50 rounded-3xl p-8"
            data-testid={`testimonial-${i}`}
          >
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-slate-700 mb-6 leading-relaxed">"{testimonial.quote}"</p>
            <div className="flex items-center gap-4">
              <img 
                src={testimonial.image} 
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <div className="font-semibold text-slate-900">{testimonial.name}</div>
                <div className="text-sm text-slate-500">{testimonial.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="py-24 md:py-32 bg-emerald-600" data-testid="final-cta-section">
    <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6" style={{ fontFamily: 'Outfit' }} data-testid="final-cta-title">
          Empieza hoy — 14 días gratis
        </h2>
        <p className="text-xl text-emerald-100 mb-8">
          Sin tarjeta de crédito. Configura tu clínica en 5 minutos.
        </p>
        <a 
          href="/register" 
          className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-emerald-700 px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg"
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
  <footer className="bg-slate-900 text-white py-16" data-testid="footer">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div>
          <a href="/" className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl" style={{ fontFamily: 'Outfit' }}>MediFlow</span>
          </a>
          <p className="text-slate-400 text-sm">
            Software médico para clínicas en México. Gestiona citas, pacientes, expedientes y facturación en un solo lugar.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4" style={{ fontFamily: 'Outfit' }}>Producto</h4>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><a href="#especialidades" className="hover:text-white transition-colors">Especialidades</a></li>
            <li><a href="#funciones" className="hover:text-white transition-colors">Funciones</a></li>
            <li><a href="#precios" className="hover:text-white transition-colors">Precios</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Integraciones</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4" style={{ fontFamily: 'Outfit' }}>Recursos</h4>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Guías</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Soporte</a></li>
            <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4" style={{ fontFamily: 'Outfit' }}>Contacto</h4>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a href="mailto:hola@mediflow.mx" className="hover:text-white transition-colors">hola@mediflow.mx</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <a href="tel:+525512345678" className="hover:text-white transition-colors">+52 55 1234 5678</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Ciudad de México, México</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-400 text-sm">
          © 2025 MediFlow. Todos los derechos reservados.
        </p>
        <div className="flex gap-6 text-slate-400 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacidad</a>
          <a href="#" className="hover:text-white transition-colors">Términos</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="App">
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
}

export default App;
