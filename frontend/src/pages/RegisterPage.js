import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Eye, EyeOff, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const RegisterPage = () => {
  const [form, setForm] = useState({
    nombre: '', apellido: '', email: '', password: '', confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = 'https://mediflow-pi.vercel.app/dashboard';
  };

  const benefits = [
    'Setup en 5 minutos',
    'Datos cifrados y seguros',
    'Soporte en español'
  ];

  return (
    <div className="min-h-screen flex bg-[#0B0F1E]" data-testid="register-page">
      {/* Left: Form */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 mb-8" data-testid="register-logo">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-600/20">
              <span className="text-white font-black text-lg" style={{ fontFamily: 'Outfit' }}>M</span>
            </div>
            <span className="font-bold text-xl text-violet-400" style={{ fontFamily: 'Outfit' }}>MediFlow</span>
          </Link>

          {/* Progress bar */}
          <div className="flex gap-1.5 mb-6">
            <div className="h-1 flex-1 rounded-full bg-violet-500" />
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-1 flex-1 rounded-full bg-[#1a2044]" />
            ))}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-1" style={{ fontFamily: 'Outfit' }} data-testid="register-title">
            Crea tu cuenta
          </h1>
          <p className="text-slate-400 mb-6 text-sm">Paso 1 de 6</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-white mb-1.5">Nombre *</label>
                <input
                  type="text"
                  placeholder="Ana"
                  value={form.nombre}
                  onChange={handleChange('nombre')}
                  className="w-full px-4 py-3 rounded-xl bg-[#111631] border border-[rgba(99,102,241,0.15)] text-white placeholder-slate-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-colors"
                  data-testid="register-nombre-input"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-white mb-1.5">Apellido *</label>
                <input
                  type="text"
                  placeholder="García"
                  value={form.apellido}
                  onChange={handleChange('apellido')}
                  className="w-full px-4 py-3 rounded-xl bg-[#111631] border border-[rgba(99,102,241,0.15)] text-white placeholder-slate-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-colors"
                  data-testid="register-apellido-input"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-1.5">Correo electrónico *</label>
              <input
                type="email"
                placeholder="ana@miclinica.com"
                value={form.email}
                onChange={handleChange('email')}
                className="w-full px-4 py-3 rounded-xl bg-[#111631] border border-[rgba(99,102,241,0.15)] text-white placeholder-slate-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-colors"
                data-testid="register-email-input"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-1.5">Contraseña * <span className="text-slate-500 font-normal">(mínimo 8 caracteres)</span></label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange('password')}
                  className="w-full px-4 py-3 rounded-xl bg-[#111631] border border-[rgba(99,102,241,0.15)] text-white placeholder-slate-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-colors pr-12"
                  data-testid="register-password-input"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  data-testid="register-toggle-password"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-1.5">Confirmar contraseña *</label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.confirmPassword}
                onChange={handleChange('confirmPassword')}
                className="w-full px-4 py-3 rounded-xl bg-[#111631] border border-[rgba(99,102,241,0.15)] text-white placeholder-slate-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-colors"
                data-testid="register-confirm-password-input"
                required
                minLength={8}
              />
            </div>

            <button
              type="submit"
              className="w-full btn-purple text-white py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 mt-2"
              data-testid="register-submit-button"
            >
              Continuar
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="text-center mt-5 text-slate-400 text-sm">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-violet-400 hover:text-violet-300 font-semibold transition-colors" data-testid="register-login-link">
              Inicia sesión
            </Link>
          </p>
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
          <h2 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: 'Outfit' }}>
            Empieza gratis hoy
          </h2>
          <p className="text-white/70 text-lg mb-8">
            14 días de prueba sin tarjeta de crédito.
          </p>
          <div className="space-y-3 max-w-xs mx-auto">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/10"
              >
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
