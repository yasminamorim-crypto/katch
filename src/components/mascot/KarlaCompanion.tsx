import React, { useState } from 'react';
import KarlaMascot from './KarlaMascot';
import type { KarlaVariant } from './KarlaMascot';
import { Sparkles, Heart, Sun, ArrowRight, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

interface KarlaCompanionProps {
  variant?: KarlaVariant;
  defaultMessage?: string;
  context?: 'home' | 'routine' | 'wellness' | 'settings';
  onActionClick?: () => void;
  actionLabel?: string;
  className?: string;
}

const KARLA_TIPS = [
  '💛 Dica da Karla: 20 minutos de sol e grama recarregam a energia de qualquer pequeno!',
  '🌿 Que tal uma pausa nas telas agora? Respire fundo e olhe pela janela por 1 minutinho!',
  '✨ Pequenas rotinas criam crianças confiantes e tranquilas para a vida toda!',
  '🍎 Comer uma fruta gostosa no lanche faz bem para a mente e para o corpo.',
  '🦉 Karla está de olho com carinho em tudo para a família ficar em paz!',
];

export const KarlaCompanion: React.FC<KarlaCompanionProps> = ({
  variant,
  defaultMessage,
  context = 'home',
  onActionClick,
  actionLabel,
  className = '',
}) => {
  const [clickCount, setClickCount] = useState(0);
  const [activeReaction, setActiveReaction] = useState<string | null>(null);
  const [isWiggling, setIsWiggling] = useState(false);

  // Auto-select variant if not explicitly provided
  const activeVariant: KarlaVariant =
    variant ||
    (context === 'wellness'
      ? 'explorer'
      : context === 'routine'
      ? 'heart'
      : context === 'settings'
      ? 'shield'
      : 'welcome');

  // Context-aware dynamic default messages
  const getContextMessage = () => {
    if (defaultMessage) return defaultMessage;

    const hour = new Date().getHours();
    const isMorning = hour >= 6 && hour < 12;
    const isAfternoon = hour >= 12 && hour < 18;

    if (context === 'home') {
      if (isMorning) {
        return 'Bom dia, família! Tudo seguro e calmo por aqui. Que tal planejar um momento ao ar livre hoje?';
      } else if (isAfternoon) {
        return 'Boa tarde! As crianças estão com a rotina em dia. A tarde pede um momento sem telas!';
      } else {
        return 'Boa noite! Hora de desacelerar as telas para um soninho reparador e tranquilo.';
      }
    }

    if (context === 'routine') {
      return 'Estou orgulhosa do ritmo de hoje! Cada tarefa concluída é um passo de autonomia.';
    }

    if (context === 'wellness') {
      return 'Desconectar das telas é um presente para a infância! Escolha uma missão para hoje!';
    }

    if (context === 'settings') {
      return 'Sua família está protegida com criptografia e zonas seguras ativas.';
    }

    return 'Karla observa, cuida e avisa com todo o carinho!';
  };

  const handleKarlaTap = () => {
    setIsWiggling(true);
    setTimeout(() => setIsWiggling(false), 600);

    // Rotate through sweet tips
    const nextTip = KARLA_TIPS[clickCount % KARLA_TIPS.length];
    setActiveReaction(nextTip);
    setClickCount((prev) => prev + 1);

    // Gentle mini-confetti burst on every 3rd click
    if ((clickCount + 1) % 3 === 0) {
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.3 },
        colors: ['#F5B82E', '#1B5E3A', '#FEF4D6'],
      });
    }
  };

  return (
    <div
      className={`relative bg-white border border-katch-sand rounded-3xl p-4 sm:p-5 shadow-soft transition-all duration-300 hover:border-katch-gold/60 ${className}`}
    >
      <div className="flex items-center gap-3.5 sm:gap-4">
        {/* Clickable Karla with gentle aura */}
        <div className="relative shrink-0">
          <div
            onClick={handleKarlaTap}
            title="Clique na Karla para uma dica carinhosa!"
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-b from-katch-gold-light/60 to-amber-50 border border-katch-gold/40 flex items-center justify-center p-1 cursor-pointer tap-effect ${
              isWiggling ? 'animate-wiggle scale-110' : 'hover:scale-105'
            }`}
          >
            <KarlaMascot variant={activeVariant} size="100%" animate={false} />
          </div>

          {/* Interactive touch badge */}
          <span className="absolute -bottom-1 -right-1 bg-katch-gold text-katch-brown text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-xs flex items-center gap-0.5 pointer-events-none">
            <Sparkles className="w-2.5 h-2.5" />
            Toque!
          </span>
        </div>

        {/* Dynamic Speech Balloon */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-[11px] font-extrabold text-katch-forest uppercase tracking-wider flex items-center gap-1">
              {context === 'wellness' ? (
                <>
                  <Sun className="w-3 h-3 text-katch-gold-hover" />
                  Karla Exploradora
                </>
              ) : context === 'routine' ? (
                <>
                  <Heart className="w-3 h-3 text-katch-gold-hover" />
                  Karla Motivadora
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3 text-katch-gold-hover" />
                  Karla Guia
                </>
              )}
            </span>
          </div>

          {/* Speech Text */}
          <p className="text-xs sm:text-sm font-bold text-katch-brown leading-snug">
            {activeReaction || getContextMessage()}
          </p>

          {/* Action button if provided */}
          {onActionClick && actionLabel && (
            <button
              onClick={onActionClick}
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold text-katch-forest hover:text-katch-forest-hover bg-katch-forest-light px-2.5 py-1 rounded-xl transition-all tap-effect"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}

          {activeReaction && (
            <button
              onClick={() => setActiveReaction(null)}
              className="mt-1.5 text-[10px] font-bold text-katch-brown-soft hover:text-katch-brown flex items-center gap-1 transition-colors"
            >
              <RefreshCw className="w-2.5 h-2.5" />
              <span>Voltar à mensagem do dia</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default KarlaCompanion;
