import React from 'react';
import { useApp } from '../context/AppContext';
import KarlaMascot from '../components/mascot/KarlaMascot';
import { ShieldCheck, Star, ArrowRight, UserCheck, Sparkles, HelpCircle } from 'lucide-react';

export const ProfileSelectScreen: React.FC = () => {
  const { selectRole, setIsKarlaHelpOpen, user } = useApp();

  return (
    <div className="flex flex-col min-h-screen bg-katch-cream px-6 py-6 justify-between">
      {/* Header */}
      <div>
        <div className="text-center pt-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-katch-sand text-katch-brown text-xs font-bold mb-3 shadow-xs">
            <UserCheck className="w-3.5 h-3.5 text-katch-forest" />
            <span>Olá, {user?.name?.split(' ')[0] || 'Família'}!</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-katch-brown font-display tracking-tight">
            Quem vai usar o Katch agora?
          </h2>
          <p className="text-xs sm:text-sm text-katch-brown-soft font-semibold mt-1">
            Escolha seu perfil para continuar
          </p>
        </div>

        {/* Karla Mascot in Heart variant */}
        <div className="flex justify-center my-4">
          <KarlaMascot variant="heart" size={135} />
        </div>
      </div>

      {/* Interactive Selection Cards */}
      <div className="space-y-4 my-auto">
        {/* Card 1: Responsável */}
        <button
          onClick={() => selectRole('parent')}
          className="w-full text-left bg-white hover:bg-amber-50/50 rounded-3xl p-5 border-2 border-katch-sand hover:border-katch-forest/50 shadow-soft transition-all duration-200 group tap-effect relative overflow-hidden"
        >
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-katch-forest-light text-katch-forest flex items-center justify-center shrink-0 border border-katch-forest/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-8 h-8 stroke-[2]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-katch-brown group-hover:text-katch-forest transition-colors font-display">
                  Sou responsável
                </h3>
                <span className="w-7 h-7 rounded-full bg-katch-cream flex items-center justify-center text-katch-brown-soft group-hover:bg-katch-forest group-hover:text-white transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
              <p className="text-xs text-katch-brown-soft font-medium mt-1 leading-snug">
                Acompanhar e gerenciar as configurações, localização e rotina da família
              </p>
              <div className="inline-flex items-center gap-1 mt-2 text-[10px] font-extrabold text-katch-forest bg-katch-forest-light px-2 py-0.5 rounded-md">
                <span>Painel Completo + GPS</span>
              </div>
            </div>
          </div>
        </button>

        {/* Card 2: Filho(a) */}
        <button
          onClick={() => selectRole('child')}
          className="w-full text-left bg-white hover:bg-amber-50/50 rounded-3xl p-5 border-2 border-katch-sand hover:border-katch-gold shadow-soft transition-all duration-200 group tap-effect relative overflow-hidden"
        >
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-katch-gold-light text-katch-gold-hover flex items-center justify-center shrink-0 border border-katch-gold/30 group-hover:scale-105 transition-transform">
              <Star className="w-8 h-8 fill-katch-gold text-katch-gold-hover stroke-[1.5]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-katch-brown group-hover:text-katch-gold-hover transition-colors font-display">
                  Sou filho(a)
                </h3>
                <span className="w-7 h-7 rounded-full bg-katch-cream flex items-center justify-center text-katch-brown-soft group-hover:bg-katch-gold group-hover:text-katch-brown transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
              <p className="text-xs text-katch-brown-soft font-medium mt-1 leading-snug">
                Entrar no meu espaço com segurança, marcar minhas tarefas e ganhar estrelas
              </p>
              <div className="inline-flex items-center gap-1 mt-2 text-[10px] font-extrabold text-katch-brown bg-katch-gold-light px-2 py-0.5 rounded-md border border-katch-gold/30">
                <Sparkles className="w-3 h-3 text-katch-gold-hover" />
                <span>Modo Criança Gamificado</span>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Footer link to Karla Help */}
      <div className="pt-4 pb-2 text-center">
        <button
          onClick={() => setIsKarlaHelpOpen(true)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-katch-brown hover:text-katch-gold-hover transition-colors py-2 px-4 rounded-full bg-white/80 border border-katch-sand hover:border-katch-gold shadow-xs tap-effect"
        >
          <HelpCircle className="w-4 h-4 text-katch-gold" />
          <span>Precisa de ajuda? Fale com a Karla 💛</span>
        </button>
      </div>
    </div>
  );
};

export default ProfileSelectScreen;
