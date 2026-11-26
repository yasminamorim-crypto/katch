import React, { useState } from 'react';
import KarlaMascot from './KarlaMascot';
import { X, Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const KarlaEmotionalCheckin: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [karlaReply, setKarlaReply] = useState<string | null>(null);
  const { showToast } = useApp();

  const moods = [
    { id: 'happy', emoji: '🌟', label: 'Feliz', reply: 'Que maravilha! Essa alegria contagia a casa inteira! Que tal desenhar o que te fez sorrir?' },
    { id: 'calm', emoji: '🌿', label: 'Em Paz', reply: 'Que sensação gostosa! Esse momento de calma é perfeito para regar uma plantinha ou ler uma historinha.' },
    { id: 'excited', emoji: '🚀', label: 'Animado(a)', reply: 'Uau, quanta energia boa! Um ótimo momento para brincar ao ar livre ou pular no quintal!' },
    { id: 'tired', emoji: '😴', label: 'Cansado(a)', reply: 'Tudo bem se sentir assim. Beba um copo d\'água bem fresquinho e faça uma pausa de 10 minutinhos sem telas.' },
    { id: 'curious', emoji: '🔍', label: 'Curioso(a)', reply: 'A mente de um pequeno explorador! Que tal procurar 3 tipos de folhas diferentes lá fora?' },
  ];

  const handleSelectMood = (mood: typeof moods[0]) => {
    setSelectedMood(mood.id);
    setKarlaReply(mood.reply);
    showToast(`Karla ouviu você com carinho 💛`, 'info');
  };

  const handleClose = () => {
    setIsOpen(false);
    setSelectedMood(null);
    setKarlaReply(null);
  };

  return (
    <>
      {/* Discreet floating button in bottom right, nicely positioned above bottom bar */}
      <div className="fixed bottom-20 right-4 sm:right-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2 bg-white/95 hover:bg-amber-50 text-katch-brown pl-2 pr-3.5 py-1.5 rounded-full border border-katch-sand shadow-soft-md transition-all duration-300 tap-effect hover:shadow-soft-lg hover:border-katch-gold"
          title="Fazer um check-in com a Karla"
        >
          <div className="w-9 h-9 rounded-full bg-katch-gold/30 border border-katch-gold/50 flex items-center justify-center overflow-hidden p-0.5">
            <KarlaMascot variant="support" size={30} animate={false} />
          </div>
          <span className="text-xs font-black text-katch-brown group-hover:text-katch-forest transition-colors">
            Falar com Karla
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        </button>
      </div>

      {/* Check-in Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-katch-brown/40 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-[380px] bg-white rounded-3xl p-6 shadow-2xl border border-katch-sand flex flex-col relative animate-slide-up">
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-katch-cream hover:bg-katch-sand text-katch-brown flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Karla Header */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-2xl bg-katch-gold-light border border-katch-gold flex items-center justify-center mb-2 p-1.5 shadow-xs">
                <KarlaMascot variant={selectedMood ? 'heart' : 'support'} size={70} />
              </div>
              <h3 className="text-lg font-black text-katch-brown font-display">
                Check-in com a Karla
              </h3>
              <p className="text-xs text-katch-brown-soft font-semibold mt-0.5">
                Como você está se sentindo neste momento?
              </p>
            </div>

            {/* Mood Options */}
            {!karlaReply ? (
              <div className="grid grid-cols-5 gap-2 my-6">
                {moods.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => handleSelectMood(m)}
                    className="flex flex-col items-center p-2 rounded-2xl border border-katch-sand hover:border-katch-gold hover:bg-katch-gold-light/40 transition-all tap-effect"
                  >
                    <span className="text-2xl mb-1">{m.emoji}</span>
                    <span className="text-[10px] font-bold text-katch-brown truncate w-full text-center">
                      {m.label}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="my-5 p-4 rounded-2xl bg-katch-forest-light border border-katch-forest/20 text-center animate-fade-in">
                <Heart className="w-5 h-5 text-katch-forest mx-auto mb-1.5 fill-katch-forest" />
                <p className="text-xs sm:text-sm font-bold text-katch-forest leading-relaxed">
                  {karlaReply}
                </p>
              </div>
            )}

            {/* Footer */}
            <div className="pt-2 text-center">
              {karlaReply ? (
                <button
                  onClick={handleClose}
                  className="w-full py-3 rounded-2xl bg-katch-gold hover:bg-katch-gold-hover text-katch-brown font-black text-xs uppercase tracking-wider shadow-gold tap-effect"
                >
                  Obrigado(a), Karla!
                </button>
              ) : (
                <p className="text-[11px] text-katch-brown-soft font-medium">
                  Acolher as emoções é o primeiro passo para o Bem Viver.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default KarlaEmotionalCheckin;
