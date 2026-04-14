import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, ArrowLeft, Check, Eye, EyeOff, Sparkles,
  CreditCard, Building2, Stethoscope, Star,
  Smile, Brain, Salad, Sun, Activity, Dumbbell,
  Scissors, Flower2, Hand, Zap, Palette, Leaf, Waves,
  Rocket, PartyPopper
} from 'lucide-react';
import { Link } from 'react-router-dom';

const TOTAL_STEPS = 6;

const inputClass = "w-full px-4 py-3 rounded-xl bg-[#111631] border border-[rgba(99,102,241,0.15)] text-white placeholder-slate-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-colors";
const labelClass = "block text-sm font-semibold text-white mb-1.5";

const specialtyOptions = {
  'SALUD': [
    { name: 'Odontología', icon: Smile },
    { name: 'Medicina General', icon: Stethoscope },
    { name: 'Nutrición', icon: Salad },
    { name: 'Psicología', icon: Brain },
    { name: 'Dermatología', icon: Sun },
    { name: 'Fisioterapia', icon: Activity },
    { name: 'Podología', icon: Dumbbell }
  ],
  'MEDICINA ESTÉTICA': [
    { name: 'Medicina Estética', icon: Sparkles },
    { name: 'Clínicas Capilares', icon: Scissors }
  ],
  'BELLEZA Y BIENESTAR': [
    { name: 'Centros de Estética', icon: Flower2 },
    { name: 'Cejas y Pestañas', icon: Sparkles },
    { name: 'Masajes', icon: Hand },
    { name: 'Depilación Láser', icon: Zap },
    { name: 'Peluquerías', icon: Scissors },
    { name: 'Medicina Alternativa', icon: Leaf },
    { name: 'Uñas', icon: Palette },
    { name: 'Spas', icon: Waves }
  ]
};

const planOptions = [
  {
    id: 'basico',
    name: 'Básico',
    price: '$499/mes',
    features: ['Agenda y citas', 'Facturación', 'Pacientes básico', 'Soporte email']
  },
  {
    id: 'profesional',
    name: 'Profesional',
    price: '$999/mes',
    popular: true,
    features: ['Todo Básico', 'Reportes avanzados', 'Expedientes clínicos', 'WhatsApp', 'Soporte prioritario']
  },
  {
    id: 'clinica',
    name: 'Clínica',
    price: '$2,499/mes',
    features: ['Todo Pro', 'Múltiples sucursales', 'API access', 'Manager de cuenta']
  }
];

const ProgressBar = ({ step }) => (
  <div className="flex gap-1.5 mb-6" data-testid="progress-bar">
    {[...Array(TOTAL_STEPS)].map((_, i) => (
      <div
        key={i}
        className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
          i < step ? 'bg-emerald-500' : i === step ? 'bg-violet-500' : 'bg-[#1a2044]'
        }`}
        data-testid={`progress-segment-${i}`}
      />
    ))}
  </div>
);

const StepWrapper = ({ children, step }) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={step}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  </AnimatePresence>
);

// Step 1: Personal Data
const Step1 = ({ form, onChange, showPw, togglePw }) => (
  <div className="space-y-4">
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className={labelClass}>Nombre *</label>
        <input type="text" placeholder="Ana" value={form.nombre} onChange={onChange('nombre')} className={inputClass} data-testid="register-nombre-input" required />
      </div>
      <div>
        <label className={labelClass}>Apellido *</label>
        <input type="text" placeholder="García" value={form.apellido} onChange={onChange('apellido')} className={inputClass} data-testid="register-apellido-input" required />
      </div>
    </div>
    <div>
      <label className={labelClass}>Correo electrónico *</label>
      <input type="email" placeholder="ana@miclinica.com" value={form.email} onChange={onChange('email')} className={inputClass} data-testid="register-email-input" required />
    </div>
    <div>
      <label className={labelClass}>Contraseña * <span className="text-slate-500 font-normal">(mínimo 8 caracteres)</span></label>
      <div className="relative">
        <input type={showPw ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={onChange('password')} className={`${inputClass} pr-12`} data-testid="register-password-input" required minLength={8} />
        <button type="button" onClick={togglePw} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300" data-testid="register-toggle-password">
          {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>
    </div>
    <div>
      <label className={labelClass}>Confirmar contraseña *</label>
      <input type="password" placeholder="••••••••" value={form.confirmPassword} onChange={onChange('confirmPassword')} className={inputClass} data-testid="register-confirm-password-input" required minLength={8} />
    </div>
  </div>
);

// Step 2: Clinic Data
const Step2 = ({ form, onChange }) => (
  <div className="space-y-4">
    <div>
      <label className={labelClass}>Nombre de tu clínica *</label>
      <input type="text" placeholder="Clínica Dental García" value={form.clinicName} onChange={onChange('clinicName')} className={inputClass} data-testid="register-clinic-name" />
    </div>
    <div>
      <label className={labelClass}>Tu URL / subdominio *</label>
      <div className="flex">
        <input type="text" placeholder="mi-clinica" value={form.subdomain} onChange={onChange('subdomain')} className={`${inputClass} rounded-r-none border-r-0`} data-testid="register-subdomain" />
        <div className="flex items-center px-4 bg-[#0E1229] border border-[rgba(99,102,241,0.15)] border-l-0 rounded-r-xl text-slate-500 text-sm whitespace-nowrap">
          .mediflow.app
        </div>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className={labelClass}>País</label>
        <select value={form.country} onChange={onChange('country')} className={inputClass} data-testid="register-country">
          <option value="México">México</option>
          <option value="Colombia">Colombia</option>
          <option value="Argentina">Argentina</option>
          <option value="Chile">Chile</option>
          <option value="Perú">Perú</option>
          <option value="España">España</option>
          <option value="Ecuador">Ecuador</option>
          <option value="Guatemala">Guatemala</option>
          <option value="Otro">Otro</option>
        </select>
      </div>
      <div>
        <label className={labelClass}>Ciudad</label>
        <input type="text" placeholder="CDMX" value={form.city} onChange={onChange('city')} className={inputClass} data-testid="register-city" />
      </div>
    </div>
    <div>
      <label className={labelClass}>Teléfono</label>
      <input type="tel" placeholder="+52 55..." value={form.phone} onChange={onChange('phone')} className={inputClass} data-testid="register-phone" />
    </div>
  </div>
);

// Step 3: Specialty Selection
const Step3 = ({ form, setForm }) => (
  <div className="space-y-5 max-h-[420px] overflow-y-auto pr-2" data-testid="register-specialty-step">
    {Object.entries(specialtyOptions).map(([category, items]) => (
      <div key={category}>
        <p className="text-xs font-bold tracking-[0.15em] uppercase text-slate-500 mb-3">{category}</p>
        <div className="grid grid-cols-2 gap-2">
          {items.map((item) => {
            const Icon = item.icon;
            const selected = form.specialty === item.name;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setForm(prev => ({ ...prev, specialty: item.name }))}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                  selected
                    ? 'bg-violet-600/20 border-2 border-violet-500 text-white'
                    : 'bg-[#111631] border border-[rgba(99,102,241,0.1)] text-slate-400 hover:border-[rgba(99,102,241,0.3)] hover:text-white'
                }`}
                data-testid={`specialty-option-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    ))}
  </div>
);

// Step 4: Plan Selection
const Step4 = ({ form, setForm }) => (
  <div className="space-y-3" data-testid="register-plan-step">
    <p className="text-sm text-slate-400 mb-2">14 días gratis, sin tarjeta</p>
    {planOptions.map((plan) => {
      const selected = form.plan === plan.id;
      return (
        <button
          key={plan.id}
          type="button"
          onClick={() => setForm(prev => ({ ...prev, plan: plan.id }))}
          className={`w-full text-left rounded-xl p-5 transition-all ${
            selected
              ? 'bg-[#111631] border-2 border-violet-500 shadow-lg shadow-violet-500/10'
              : 'bg-[#111631] border border-[rgba(99,102,241,0.1)] hover:border-[rgba(99,102,241,0.3)]'
          }`}
          data-testid={`plan-option-${plan.id}`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected ? 'border-violet-500 bg-violet-500' : 'border-slate-600'}`}>
                {selected && <div className="w-2 h-2 rounded-full bg-white" />}
              </div>
              <span className="font-semibold text-white">{plan.name}</span>
              {plan.popular && <Star className="w-4 h-4 fill-amber-400 text-amber-400" />}
            </div>
            <span className="text-violet-400 font-bold">{plan.price}</span>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 ml-7">
            {plan.features.map((f, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span className="text-xs text-slate-400">{f}</span>
              </div>
            ))}
          </div>
        </button>
      );
    })}
  </div>
);

// Step 5: Payment Method
const Step5 = ({ form, setForm }) => (
  <div className="space-y-3" data-testid="register-payment-step">
    {/* Credit/Debit Card option */}
    <button
      type="button"
      onClick={() => setForm(prev => ({ ...prev, paymentMethod: 'card' }))}
      className={`w-full text-left rounded-xl p-5 transition-all ${
        form.paymentMethod === 'card'
          ? 'bg-[#111631] border-2 border-violet-500'
          : 'bg-[#111631] border border-[rgba(99,102,241,0.1)] hover:border-[rgba(99,102,241,0.3)]'
      }`}
      data-testid="payment-card-option"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${form.paymentMethod === 'card' ? 'border-violet-500 bg-violet-500' : 'border-slate-600'}`}>
            {form.paymentMethod === 'card' && <div className="w-2 h-2 rounded-full bg-white" />}
          </div>
          <CreditCard className="w-5 h-5 text-slate-400" />
          <div>
            <span className="font-semibold text-white">Tarjeta de crédito / débito</span>
            <p className="text-xs text-slate-500">Visa, Mastercard, AMEX · Procesado por Stripe</p>
          </div>
        </div>
        <span className="text-xs bg-emerald-500/15 text-emerald-400 px-3 py-1 rounded-full font-medium">Activación inmediata</span>
      </div>
    </button>

    {/* SPEI option */}
    <button
      type="button"
      onClick={() => setForm(prev => ({ ...prev, paymentMethod: 'spei' }))}
      className={`w-full text-left rounded-xl p-5 transition-all ${
        form.paymentMethod === 'spei'
          ? 'bg-[#111631] border-2 border-violet-500'
          : 'bg-[#111631] border border-[rgba(99,102,241,0.1)] hover:border-[rgba(99,102,241,0.3)]'
      }`}
      data-testid="payment-spei-option"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${form.paymentMethod === 'spei' ? 'border-violet-500 bg-violet-500' : 'border-slate-600'}`}>
            {form.paymentMethod === 'spei' && <div className="w-2 h-2 rounded-full bg-white" />}
          </div>
          <Building2 className="w-5 h-5 text-slate-400" />
          <div>
            <span className="font-semibold text-white">Transferencia SPEI / CLABE</span>
            <p className="text-xs text-slate-500">Transferencia bancaria a cuenta BBVA</p>
          </div>
        </div>
        <span className="text-xs bg-amber-500/15 text-amber-400 px-3 py-1 rounded-full font-medium">Activación en 24h</span>
      </div>
      {form.paymentMethod === 'spei' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="ml-8 mt-2 bg-[#0a0e1a] rounded-lg p-4 text-sm space-y-1"
        >
          <div className="flex justify-between"><span className="text-slate-500">Nombre</span><span className="text-white font-medium">MediFlow Technologies</span></div>
          <div className="flex justify-between"><span className="text-slate-500">CLABE</span><span className="text-violet-400 font-mono">012910015008025244</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Banco</span><span className="text-white font-medium">BBVA</span></div>
        </motion.div>
      )}
    </button>
  </div>
);

// Step 6: Confirmation
const Step6 = ({ form }) => {
  const selectedPlan = planOptions.find(p => p.id === form.plan);
  return (
    <div className="space-y-6 text-center" data-testid="register-confirmation-step">
      <div className="w-20 h-20 bg-emerald-500/15 rounded-2xl flex items-center justify-center mx-auto">
        <PartyPopper className="w-10 h-10 text-emerald-400" />
      </div>
      <div>
        <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Outfit' }}>¡Todo listo!</h2>
        <p className="text-slate-400">Revisa tu información y crea tu cuenta.</p>
      </div>
      <div className="bg-[#111631] border border-[rgba(99,102,241,0.1)] rounded-xl p-5 text-left space-y-3">
        <div className="flex justify-between">
          <span className="text-slate-500 text-sm">Nombre</span>
          <span className="text-white text-sm font-medium">{form.nombre} {form.apellido}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500 text-sm">Email</span>
          <span className="text-white text-sm font-medium">{form.email}</span>
        </div>
        <div className="h-px bg-[rgba(99,102,241,0.1)]" />
        <div className="flex justify-between">
          <span className="text-slate-500 text-sm">Clínica</span>
          <span className="text-white text-sm font-medium">{form.clinicName || '—'}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500 text-sm">URL</span>
          <span className="text-violet-400 text-sm font-medium">{form.subdomain || '—'}.mediflow.app</span>
        </div>
        <div className="h-px bg-[rgba(99,102,241,0.1)]" />
        <div className="flex justify-between">
          <span className="text-slate-500 text-sm">Especialidad</span>
          <span className="text-white text-sm font-medium">{form.specialty || '—'}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500 text-sm">Plan</span>
          <span className="text-violet-400 text-sm font-bold">{selectedPlan?.name} {selectedPlan?.price}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500 text-sm">Pago</span>
          <span className="text-white text-sm font-medium">{form.paymentMethod === 'card' ? 'Tarjeta de crédito' : 'SPEI / CLABE'}</span>
        </div>
      </div>
      <p className="text-xs text-slate-500">14 días de prueba gratis. Puedes cancelar en cualquier momento.</p>
    </div>
  );
};

const stepTitles = [
  { title: 'Crea tu cuenta', subtitle: 'Paso 1 de 6' },
  { title: 'Tu clínica', subtitle: 'Paso 2 de 6' },
  { title: 'Tu especialidad', subtitle: 'Paso 3 de 6' },
  { title: 'Elige tu plan', subtitle: 'Paso 4 de 6 · 14 días gratis, sin tarjeta' },
  { title: 'Método de pago', subtitle: 'Paso 5 de 6' },
  { title: 'Confirmación', subtitle: 'Paso 6 de 6' }
];

const benefits = ['Setup en 5 minutos', 'Datos cifrados y seguros', 'Soporte en español'];

const RegisterPage = () => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    nombre: '', apellido: '', email: '', password: '', confirmPassword: '',
    clinicName: '', subdomain: '', country: 'México', city: '', phone: '',
    specialty: 'Odontología',
    plan: 'profesional',
    paymentMethod: 'spei'
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleNext = (e) => {
    e.preventDefault();
    if (step < TOTAL_STEPS - 1) {
      setStep(step + 1);
    } else {
      window.location.href = 'https://mediflow-pi.vercel.app/dashboard';
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const renderStep = () => {
    switch (step) {
      case 0: return <Step1 form={form} onChange={handleChange} showPw={showPassword} togglePw={() => setShowPassword(!showPassword)} />;
      case 1: return <Step2 form={form} onChange={handleChange} />;
      case 2: return <Step3 form={form} setForm={setForm} />;
      case 3: return <Step4 form={form} setForm={setForm} />;
      case 4: return <Step5 form={form} setForm={setForm} />;
      case 5: return <Step6 form={form} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0B0F1E]" data-testid="register-page">
      {/* Left: Form */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 max-w-2xl overflow-y-auto py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 mb-8" data-testid="register-logo">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-600/20">
              <span className="text-white font-black text-lg" style={{ fontFamily: 'Outfit' }}>M</span>
            </div>
            <span className="font-bold text-xl text-violet-400" style={{ fontFamily: 'Outfit' }}>MediFlow</span>
          </Link>

          <ProgressBar step={step} />

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-1" style={{ fontFamily: 'Outfit' }} data-testid="register-title">
            {stepTitles[step].title}
          </h1>
          <p className="text-slate-400 mb-6 text-sm">{stepTitles[step].subtitle}</p>

          <form onSubmit={handleNext}>
            <StepWrapper step={step}>
              {renderStep()}
            </StepWrapper>

            <div className="flex gap-3 mt-6">
              {step > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-[#111631] border border-[rgba(99,102,241,0.15)] hover:bg-[#1a2044] transition-colors"
                  data-testid="register-back-button"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Atrás
                </button>
              )}
              <button
                type="submit"
                className="flex-1 btn-purple text-white py-3.5 rounded-xl font-semibold text-lg flex items-center justify-center gap-2"
                data-testid="register-submit-button"
              >
                {step === TOTAL_STEPS - 1 ? (
                  <>
                    Crear cuenta
                    <Rocket className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    Continuar
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {step === 0 && (
            <p className="text-center mt-5 text-slate-400 text-sm">
              ¿Ya tienes cuenta?{' '}
              <Link to="/login" className="text-violet-400 hover:text-violet-300 font-semibold transition-colors" data-testid="register-login-link">
                Inicia sesión
              </Link>
            </p>
          )}
        </motion.div>
      </div>

      {/* Right: Decorative panel */}
      <div className="hidden lg:flex flex-1 items-center justify-center bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M0%200h40v40H0z%22%2F%3E%3Cpath%20d%3D%22M20%2020.5v-1h1v1h-1zm0-4v-1h1v1h-1zm4%204v-1h1v1h-1z%22%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-40" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center relative z-10 px-12"
          data-testid="register-side-panel"
        >
          <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-8 border border-white/10">
            <Sparkles className="w-10 h-10 text-amber-300" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: 'Outfit' }}>Empieza gratis hoy</h2>
          <p className="text-white/70 text-lg mb-8">14 días de prueba sin tarjeta de crédito.</p>
          <div className="space-y-3 max-w-xs mx-auto">
            {benefits.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/10">
                <Check className="w-5 h-5 text-emerald-300 flex-shrink-0" />
                <span className="text-white font-medium">{b}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
