import React from 'react';
import { useApp } from '../context/AppContext';
import KarlaMascot from '../components/mascot/KarlaMascot';
import { Eye, Bell, Heart, ArrowRight, Sparkles } from 'lucide-react';

export const WelcomeScreen: React.FC = () => {
  const { setScreen } = useApp();

  return (
    <div className="flex flex-col min-h-screen bg-katch-cream px-6 py-8 justify-between">
      {/* Top Brand Pill */}
      <div className="flex flex-col items-center text-center pt-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-katch-gold-light border border-katch-gold/50 text-katch-brown text-xs font-bold mb-4 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-katch-gold-hover" />
          <span>Segurança Infantil & Rotina Familiar</span>
        </div>

        {/* Logo */}
        <h1 className="text-4xl sm:text-5xl font-black text-katch-brown tracking-tight font-display">
          Katch
        </h1>
        <p className="text-base sm:text-lg font-bold text-katch-forest mt-1 tracking-tight">
          Karla observa, cuida e avisa!
        </p>
      </div>

      {/* Hero Karla Illustration */}
      <div className="my-auto py-6 flex flex-col items-center text-center">
        <div className="relative">
          {/* Decorative aura */}
          <div className="absolute -inset-4 bg-katch-gold/25 rounded-full blur-xl animate-pulse" />
          <KarlaMascot variant="welcome" size={175} />
        </div>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-katch-brown-soft font-semibold max-w-[300px] mt-4 leading-relaxed">
          Mais segurança e tranquilidade para crianças e famílias
        </p>

        {/* Value props badges matching official design pillars */}
        <div className="grid grid-cols-3 gap-2 mt-6 w-full max-w-[340px]">
          <div className="bg-white/90 border border-katch-sand rounded-2xl p-2.5 flex flex-col items-center text-center shadow-xs">
            <Eye className="w-4 h-4 text-katch-forest mb-1" />
            <span className="text-[11px] font-bold text-katch-brown leading-tight">Monitora com cuidado</span>
          </div>
          <div className="bg-white/90 border border-katch-sand rounded-2xl p-2.5 flex flex-col items-center text-center shadow-xs">
            <Bell className="w-4 h-4 text-katch-gold-hover mb-1" />
            <span className="text-[11px] font-bold text-katch-brown leading-tight">Alerta quando precisa</span>
          </div>
          <div className="bg-white/90 border border-katch-sand rounded-2xl p-2.5 flex flex-col items-center text-center shadow-xs">
            <Heart className="w-4 h-4 text-rose-500 mb-1" />
            <span className="text-[11px] font-bold text-katch-brown leading-tight">Cuida de quem você ama</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full flex flex-col items-center gap-3 pb-4">
        <button
          onClick={() => setScreen('login')}
          className="w-full py-4 px-6 rounded-2xl bg-katch-gold hover:bg-katch-gold-hover text-katch-brown font-black text-base tracking-wide shadow-gold transition-all duration-200 flex items-center justify-center gap-2 tap-effect"
        >
          <span>COMEÇAR</span>
          <ArrowRight className="w-5 h-5 stroke-[2.5]" />
        </button>

        <button
          onClick={() => setScreen('login')}
          className="text-xs sm:text-sm font-bold text-katch-brown-light hover:text-katch-brown underline underline-offset-4 transition-colors py-1"
        >
          Já tem uma conta? <span className="text-katch-brown font-extrabold">Entrar</span>
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
