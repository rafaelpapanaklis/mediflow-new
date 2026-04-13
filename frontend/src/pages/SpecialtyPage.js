import React from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Check, Heart, ChevronLeft } from 'lucide-react';
import specialtiesData from '../data/specialties';

const pricingPlans = [
  {
    name: "Básico", subtitle: "Para consultorios individuales", price: "$499", period: "/mes",
    features: ["1 profesional", "200 pacientes", "Agenda completa", "Expediente clínico", "Facturación básica", "Soporte por email"],
    highlighted: false
  },
  {
    name: "Profesional", subtitle: "El más popular", price: "$999", period: "/mes",
    features: ["Hasta 5 profesionales", "Pacientes ilimitados", "Todo lo del Básico", "Fotos antes/después", "Paquetes y membresías", "WhatsApp bidireccional", "Soporte prioritario"],
    highlighted: true
  },
  {
    name: "Clínica", subtitle: "Para equipos grandes", price: "$2,499", period: "/mes",
    features: ["Profesionales ilimitados", "Todo lo del Profesional", "Múltiples sucursales", "Inventario avanzado", "Reportes y analytics", "API access", "Soporte 24/7"],
    highlighted: false
  }
];

const SpecialtyPage = () => {
  const { slug } = useParams();
  const specialty = specialtiesData[slug];

  if (!specialty) {
    return (
      <div className="min-h-screen bg-[#0B0F1E] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit' }}>Especialidad no encontrada</h1>
          <Link to="/" className="text-violet-400 hover:text-violet-300">Volver al inicio</Link>
        </div>
      </div>
    );
  }

  const Icon = specialty.icon;

  return (
    <div className="min-h-screen bg-[#0B0F1E]" data-testid="specialty-page">
      {/* Header */}
      <header className="backdrop-blur-xl bg-[#0B0F1E]/80 border-b border-[rgba(99,102,241,0.1)] z-50 sticky top-0" data-testid="specialty-header">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-2.5" data-testid="specialty-logo">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-lg" style={{ fontFamily: 'Outfit' }}>M</span>
              </div>
              <span className="font-bold text-xl text-white" style={{ fontFamily: 'Outfit' }}>MediFlow</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/#especialidades" className="text-slate-400 hover:text-white transition-colors font-medium">Especialidades</Link>
              <Link to="/#funciones" className="text-slate-400 hover:text-white transition-colors font-medium">Funciones</Link>
              <Link to="/#precios" className="text-slate-400 hover:text-white transition-colors font-medium">Precios</Link>
              <Link to="/#testimonios" className="text-slate-400 hover:text-white transition-colors font-medium">Contacto</Link>
            </nav>
            <div className="hidden md:flex items-center gap-4">
              <Link to="/login" className="text-slate-400 hover:text-white transition-colors font-medium">Iniciar sesión</Link>
              <Link to="/register" className="btn-purple text-white px-6 py-3 rounded-full font-semibold">Comenzar gratis</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28" data-testid="specialty-hero">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-600/5 via-indigo-600/5 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/10 rounded-full blur-[120px]" />
        
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8" data-testid="specialty-back-link">
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Todas las especialidades</span>
            </Link>
            
            <div className={`w-20 h-20 ${specialty.color.bg} rounded-2xl flex items-center justify-center mx-auto mb-8`}>
              <Icon className={`w-10 h-10 ${specialty.color.text}`} />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-6" style={{ fontFamily: 'Outfit' }} data-testid="specialty-title">
              {specialty.heroTitle}{' '}
              <span className="gradient-text-purple">{specialty.heroHighlight}</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed" data-testid="specialty-description">
              {specialty.heroDescription}
            </p>
            
            <Link
              to="/register"
              className="btn-purple inline-flex items-center gap-2 text-white px-8 py-4 rounded-full font-semibold text-lg"
              data-testid="specialty-hero-cta"
            >
              Comenzar gratis
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Tools */}
      <section className="py-20 md:py-28 bg-[#0E1229]" data-testid="specialty-tools-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit' }} data-testid="specialty-tools-title">
              Herramientas especializadas para {specialty.heroHighlight}
            </h2>
            <p className="text-slate-400 text-lg">
              Funcionalidades diseñadas para optimizar tu consulta diaria.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialty.tools.map((tool, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="card-dark p-7"
                data-testid={`specialty-tool-${i}`}
              >
                <div className={`w-12 h-12 ${specialty.color.bg} rounded-xl flex items-center justify-center mb-5`}>
                  <Icon className={`w-6 h-6 ${specialty.color.text}`} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2" style={{ fontFamily: 'Outfit' }}>{tool.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{tool.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 md:py-28 bg-[#0B0F1E]" data-testid="specialty-pricing-section">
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit' }}>
              Precios simples y transparentes
            </h2>
            <p className="text-slate-400 text-lg">Sin tarjeta de crédito. Cancela cuando quieras.</p>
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
                  plan.highlighted ? 'pricing-glow bg-[#111631] md:scale-105 z-10' : 'card-dark'
                }`}
                data-testid={`specialty-pricing-card-${i}`}
              >
                {plan.highlighted && (
                  <span className="inline-block bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4">
                    Más popular
                  </span>
                )}
                <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Outfit' }}>{plan.name}</h3>
                <p className="text-sm text-slate-500 mb-6">{plan.subtitle}</p>
                <div className="mb-6">
                  <span className="text-5xl font-black text-white" style={{ fontFamily: 'Outfit' }}>{plan.price}</span>
                  <span className="text-slate-500">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 text-emerald-400 flex-shrink-0" />
                      <span className="text-slate-300">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/register?plan=${plan.name.toLowerCase()}`}
                  className={`block text-center py-4 rounded-full font-semibold transition-all ${
                    plan.highlighted ? 'btn-purple text-white' : 'bg-[#1a2044] hover:bg-[#222a55] text-white border border-[rgba(99,102,241,0.15)]'
                  }`}
                  data-testid={`specialty-pricing-cta-${i}`}
                >
                  Empezar 14 días gratis
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-28 cta-gradient relative overflow-hidden" data-testid="specialty-final-cta">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Outfit' }}>
            Empieza hoy — 14 días gratis
          </h2>
          <p className="text-xl text-white/70 mb-8">
            Sin tarjeta de crédito. Configura tu clínica en 5 minutos.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0B0F1E] px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg"
            data-testid="specialty-cta-button"
          >
            Crear cuenta gratis
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#080b16] text-white py-12 border-t border-[rgba(99,102,241,0.08)]" data-testid="specialty-footer">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black" style={{ fontFamily: 'Outfit' }}>M</span>
              </div>
              <span className="font-bold text-lg text-white" style={{ fontFamily: 'Outfit' }}>MediFlow</span>
            </Link>
            <p className="text-slate-600 text-sm">© 2026 MediFlow. Todos los derechos reservados.</p>
            <div className="flex gap-6 text-slate-600 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacidad</a>
              <a href="#" className="hover:text-white transition-colors">Términos</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SpecialtyPage;
