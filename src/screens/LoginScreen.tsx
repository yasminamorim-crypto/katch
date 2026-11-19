import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import KarlaMascot from '../components/mascot/KarlaMascot';
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export const LoginScreen: React.FC = () => {
  const { login, setScreen, showToast } = useApp();
  const [email, setEmail] = useState('mariana.silva@katch.app');
  const [password, setPassword] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [name, setName] = useState('Mariana Silva');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('Por favor, informe seu e-mail.', 'warning');
      return;
    }
    login(email, isRegisterMode ? name : undefined);
  };

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    showToast('Enviamos um link de recuperação para seu e-mail cadastrado.', 'info');
  };

  return (
    <div className="flex flex-col min-h-screen bg-katch-cream px-6 py-6 justify-between">
      {/* Top Banner / Motto */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setScreen('welcome')}
            className="text-xs font-bold text-katch-brown-soft hover:text-katch-brown transition-colors"
          >
            ← Voltar
          </button>
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-katch-forest bg-katch-forest-light px-3 py-1 rounded-full border border-katch-forest/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Ambiente Protegido</span>
          </div>
        </div>

        {/* Top Motto */}
        <div className="text-center">
          <p className="text-[11px] font-extrabold text-katch-brown-soft uppercase tracking-widest">
            Monitorar • Alertar • Cuidar
          </p>
          <h2 className="text-2xl font-black text-katch-brown mt-1 font-display">
            {isRegisterMode ? 'Crie sua conta Katch' : 'Bem-vindo(a) de volta!'}
          </h2>
          <p className="text-xs sm:text-sm text-katch-brown-soft font-medium mt-1">
            Entre para continuar com segurança
          </p>
        </div>

        {/* Karla illustration */}
        <div className="flex justify-center my-3">
          <KarlaMascot variant="peeking" size={110} />
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-3xl p-6 shadow-soft border border-katch-sand my-auto">
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegisterMode && (
            <div>
              <label className="block text-xs font-bold text-katch-brown uppercase tracking-wider mb-1.5">
                Nome do Responsável
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome completo"
                className="w-full bg-katch-cream border border-katch-sand rounded-2xl px-4 py-3 text-sm font-semibold text-katch-brown placeholder-katch-brown-soft/60 focus:outline-hidden focus:border-katch-gold focus:bg-white transition-all"
              />
            </div>
          )}

          {/* Email input */}
          <div>
            <label className="block text-xs font-bold text-katch-brown uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-katch-gold" />
              E-mail do Responsável
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="exemplo@familia.com"
              className="w-full bg-katch-cream border border-katch-sand rounded-2xl px-4 py-3 text-sm font-semibold text-katch-brown placeholder-katch-brown-soft/60 focus:outline-hidden focus:border-katch-gold focus:bg-white transition-all"
            />
          </div>

          {/* Password input with toggle */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-katch-brown uppercase tracking-wider flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-katch-gold" />
                Senha de Acesso
              </label>
              {!isRegisterMode && (
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-[11px] font-bold text-katch-gold-hover hover:underline"
                >
                  Esqueceu a senha?
                </button>
              )}
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Sua senha secreta"
                className="w-full bg-katch-cream border border-katch-sand rounded-2xl pl-4 pr-11 py-3 text-sm font-semibold text-katch-brown placeholder-katch-brown-soft/60 focus:outline-hidden focus:border-katch-gold focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-katch-brown-soft hover:text-katch-brown transition-colors p-1"
                aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-katch-gold hover:bg-katch-gold-hover text-katch-brown font-black text-sm uppercase tracking-wider shadow-gold transition-all duration-200 flex items-center justify-center gap-2 tap-effect mt-2"
          >
            <span>{isRegisterMode ? 'CADASTRAR E CONTINUAR' : 'ENTRAR'}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </form>

        {/* Demo Fast Access Pill */}
        <div className="mt-4 pt-4 border-t border-katch-sand/70 text-center">
          <button
            type="button"
            onClick={() => {
              setEmail('mariana.silva@katch.app');
              setPassword('123456');
              login('mariana.silva@katch.app', 'Mariana Silva');
            }}
            className="w-full text-xs font-bold text-katch-forest bg-katch-forest-light hover:bg-emerald-100 py-2.5 px-3 rounded-xl border border-katch-forest/20 flex items-center justify-center gap-1.5 transition-colors tap-effect"
          >
            <Sparkles className="w-3.5 h-3.5 text-katch-forest" />
            <span>Entrar com Conta Demonstração (1-Clique)</span>
          </button>
        </div>
      </div>

      {/* Switch between Login and Register */}
      <div className="text-center pt-4 pb-2">
        <button
          onClick={() => setIsRegisterMode(!isRegisterMode)}
          className="text-xs sm:text-sm font-bold text-katch-brown-light hover:text-katch-brown transition-colors"
        >
          {isRegisterMode ? (
            <>
              Já tem uma conta? <span className="text-katch-brown font-extrabold underline">Entrar</span>
            </>
          ) : (
            <>
              Ainda não tem conta? <span className="text-katch-brown font-extrabold underline">Cadastre-se</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default LoginScreen;
