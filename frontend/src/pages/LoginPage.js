import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, Building2, Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = 'https://mediflow-pi.vercel.app/dashboard';
  };

  return (
    <div className="min-h-screen flex bg-[#0B0F1E]" data-testid="login-page">
      {/* Left: Form */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 mb-12" data-testid="login-logo">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-600/20">
              <span className="text-white font-black text-lg" style={{ fontFamily: 'Outfit' }}>M</span>
            </div>
            <span className="font-bold text-xl text-violet-400" style={{ fontFamily: 'Outfit' }}>MediFlow</span>
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'Outfit' }} data-testid="login-title">
            Bienvenido de vuelta
          </h1>
          <p className="text-slate-400 mb-8">Ingresa a tu panel de control</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Correo electrónico</label>
              <input
                type="email"
                placeholder="doctor@miclinica.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-[#111631] border border-[rgba(99,102,241,0.15)] text-white placeholder-slate-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-colors"
                data-testid="login-email-input"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">Contraseña</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#111631] border border-[rgba(99,102,241,0.15)] text-white placeholder-slate-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none transition-colors pr-12"
                  data-testid="login-password-input"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  data-testid="login-toggle-password"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full btn-purple text-white py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2"
              data-testid="login-submit-button"
            >
              Iniciar sesión
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="text-center mt-6 text-slate-400 text-sm">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="text-violet-400 hover:text-violet-300 font-semibold transition-colors" data-testid="login-register-link">
              Créala gratis →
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
          data-testid="login-side-panel"
        >
          <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-8 border border-white/10">
            <Building2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit' }}>
            +2,400 clínicas confían en MediFlow
          </h2>
          <p className="text-white/70 text-lg max-w-md mx-auto">
            Gestiona todo tu consultorio desde un solo panel.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
