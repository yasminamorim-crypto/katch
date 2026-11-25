import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import KarlaCompanion from '../components/mascot/KarlaCompanion';
import {
  Clock,
  Sparkles,
  CheckCircle2,
  CalendarPlus,
  Flame,
  Leaf,
} from 'lucide-react';

export const WellnessScreen: React.FC = () => {
  const {
    natureActivities,
    familyGarden,
    acceptNatureMission,
    completeNatureMission,
    setActiveTab,
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<'all' | 'horta' | 'parques' | 'calma'>('all');

  const categories = [
    { id: 'all', label: 'Todas as Missões' },
    { id: 'horta', label: '🌱 Horta & Plantas' },
    { id: 'parques', label: '🧺 Parques & Piquenique' },
    { id: 'calma', label: '🎨 Conexão & Calma' },
  ];

  const filteredActivities = selectedCategory === 'all'
    ? natureActivities
    : natureActivities.filter((a) => a.category === selectedCategory);

  return (
    <div className="flex flex-col min-h-screen bg-katch-cream pb-28">
      {/* Top Banner / Karla Exploradora */}
      <div className="px-5 pt-6 pb-2 space-y-4">
        <div>
          <span className="text-[11px] font-black uppercase tracking-widest text-katch-forest bg-katch-forest-light px-3 py-1 rounded-full border border-katch-forest/20">
            Filosofia do Bem Viver
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-katch-brown tracking-tight font-display mt-2">
            Natureza & Desconexão
          </h1>
          <p className="text-xs sm:text-sm text-katch-brown-soft font-semibold mt-0.5">
            Menos telas, mais chão de terra e abraços reais em família.
          </p>
        </div>

        {/* Karla Companion Banner in Explorer mode */}
        <KarlaCompanion
          variant="explorer"
          context="wellness"
          defaultMessage="Que tal guardar os celulares na bolsa e sentir o cheirinho de terra molhada? A natureza é o melhor parque de diversões!"
          actionLabel="Ver rotina de hoje"
          onActionClick={() => setActiveTab('routine')}
        />

        {/* Virtual Garden Stats Bar */}
        <div className="bg-white border border-katch-sand rounded-3xl p-5 shadow-soft">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-katch-forest-light text-katch-forest flex items-center justify-center">
                <Leaf className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-katch-brown">Jardim da Família</h3>
                <p className="text-[10px] text-katch-brown-soft">Conquistas de tempo ao ar livre</p>
              </div>
            </div>
            <span className="text-xs font-black text-katch-forest bg-katch-forest-light px-2.5 py-1 rounded-full border border-katch-forest/20 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-katch-gold" />
              Nível 2 • Florescendo
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="bg-katch-cream-dark/50 border border-katch-sand rounded-2xl p-3 flex items-center gap-3">
              <span className="text-2xl">🌻</span>
              <div>
                <span className="block text-lg font-black text-katch-brown leading-none">
                  {familyGarden.goldenSeeds}
                </span>
                <span className="text-[10px] font-bold text-katch-brown-soft mt-0.5 block">
                  Folhas Douradas
                </span>
              </div>
            </div>

            <div className="bg-katch-cream-dark/50 border border-katch-sand rounded-2xl p-3 flex items-center gap-3">
              <span className="text-2xl">🧺</span>
              <div>
                <span className="block text-lg font-black text-katch-brown leading-none">
                  {familyGarden.natureMomentsCount}
                </span>
                <span className="text-[10px] font-bold text-katch-brown-soft mt-0.5 block">
                  Momentos na Natureza
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="pt-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-extrabold transition-all duration-200 border tap-effect ${
                  selectedCategory === cat.id
                    ? 'bg-katch-forest text-white border-katch-forest shadow-xs'
                    : 'bg-white text-katch-brown-soft border-katch-sand hover:border-katch-gold hover:text-katch-brown'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Nature Missions List */}
      <div className="px-5 py-3 space-y-4">
        {filteredActivities.map((activity) => {
          const isDone = familyGarden.completedMissionIds.includes(activity.id);

          return (
            <div
              key={activity.id}
              className={`bg-white rounded-3xl p-5 border transition-all duration-200 shadow-soft space-y-3 ${
                isDone ? 'border-emerald-300 bg-emerald-50/20' : 'border-katch-sand hover:border-katch-gold/60'
              }`}
            >
              {/* Header of Mission Card */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-katch-forest-light text-2xl flex items-center justify-center shrink-0 border border-katch-forest/20">
                    {activity.icon}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-katch-brown leading-snug">
                      {activity.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-katch-forest bg-katch-forest-light px-2 py-0.5 rounded-md">
                        <Clock className="w-3 h-3" />
                        {activity.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                        <Flame className="w-3 h-3 text-amber-600" />
                        {activity.disconnectLevel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-1 bg-katch-gold-light text-katch-brown px-2 py-1 rounded-xl text-xs font-black border border-katch-gold/30">
                  <span>+{activity.seedsReward}</span>
                  <Sparkles className="w-3 h-3 text-katch-gold-hover" />
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-katch-brown-soft leading-relaxed font-medium">
                {activity.description}
              </p>

              {/* Karla Tip Box */}
              <div className="bg-katch-cream-dark/50 rounded-2xl p-3 border border-katch-sand flex items-start gap-2.5">
                <span className="text-base shrink-0 mt-0.5">🦉</span>
                <p className="text-[11px] text-katch-brown leading-snug font-semibold">
                  <span className="font-extrabold text-katch-forest">Dica da Karla:</span> {activity.karlaTip}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-1">
                {isDone ? (
                  <div className="w-full py-2.5 bg-emerald-100 text-emerald-800 font-extrabold text-xs rounded-2xl flex items-center justify-center gap-1.5 border border-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Missão Concluída no Jardim da Família!</span>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => acceptNatureMission(activity)}
                      className="flex-1 py-3 px-3 rounded-2xl bg-katch-gold hover:bg-katch-gold-hover text-katch-brown font-black text-xs uppercase tracking-wider shadow-gold flex items-center justify-center gap-1.5 transition-all tap-effect"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      <span>Agendar na Rotina</span>
                    </button>

                    <button
                      onClick={() => completeNatureMission(activity.id)}
                      className="py-3 px-3 rounded-2xl bg-katch-forest-light hover:bg-emerald-100 text-katch-forest font-extrabold text-xs border border-katch-forest/20 flex items-center justify-center gap-1 transition-all tap-effect shrink-0"
                      title="Marcar como concluída agora"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Concluir</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WellnessScreen;
