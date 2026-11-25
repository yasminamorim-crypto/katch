import React from 'react';
import { useApp } from '../context/AppContext';
import KarlaCompanion from '../components/mascot/KarlaCompanion';
import {
  ShieldCheck,
  ArrowRight,
  BatteryCharging,
  Sparkles,
  Clock,
  Compass,
  Leaf,
  Users,
} from 'lucide-react';

export const ParentDashboardScreen: React.FC = () => {
  const {
    childrenProfiles,
    activeChild,
    nextTask,
    progressPercentage,
    natureActivities,
    acceptNatureMission,
    setActiveTab,
    toggleTask,
    setIsMapModalOpen,
  } = useApp();

  // Highlighted Bem Viver activity of the day
  const dailyNatureMission = natureActivities[0];

  return (
    <div className="flex flex-col min-h-screen bg-katch-cream pb-28">
      {/* Header with Greeting & Quick Status */}
      <div className="px-5 pt-6 pb-2 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-katch-forest-light border border-katch-forest/20 text-katch-forest text-[11px] font-bold mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              <span>Zonas Seguras Ativas</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-katch-brown tracking-tight font-display">
              Olá, família! 👋
            </h1>
          </div>

          <button
            onClick={() => setIsMapModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-amber-50 text-katch-brown rounded-2xl border border-katch-sand shadow-soft text-xs font-bold transition-all tap-effect"
            title="Abrir mapa em tempo real"
          >
            <Compass className="w-4 h-4 text-katch-forest" />
            <span>Ver GPS</span>
          </button>
        </div>

        {/* Karla Interactive Companion Banner */}
        <KarlaCompanion
          variant="welcome"
          context="home"
          defaultMessage="Oi! Tudo calmo e seguro por aqui. Que tal planejar um passeio gostoso no parque mais tarde?"
          actionLabel="Explorar Missões da Natureza"
          onActionClick={() => setActiveTab('wellness')}
        />
      </div>

      <div className="px-5 py-3 space-y-5">
        {/* 2-Column Clean Grid Summary */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* Card 1: Crianças Acompanhadas */}
          <div
            onClick={() => setIsMapModalOpen(true)}
            className="bg-white rounded-3xl p-4 sm:p-5 border border-katch-sand shadow-soft flex flex-col justify-between hover:border-katch-forest/50 transition-all cursor-pointer tap-effect"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="w-9 h-9 rounded-xl bg-katch-forest-light text-katch-forest flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-black text-katch-forest bg-katch-forest-light px-2 py-0.5 rounded-full">
                  {childrenProfiles.length} ativas
                </span>
              </div>
              <h3 className="font-extrabold text-sm text-katch-brown leading-tight">
                Crianças
              </h3>
              <p className="text-[11px] text-katch-brown-soft mt-0.5 font-medium truncate">
                {activeChild?.locationName.split('(')[0] || 'Em local seguro'}
              </p>
            </div>

            <div className="flex items-center gap-1.5 pt-3 border-t border-katch-sand/60 mt-3">
              <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-xs font-black text-katch-brown">{activeChild?.battery}% bateria</span>
            </div>
          </div>

          {/* Card 2: Próxima Atividade */}
          <div
            onClick={() => setActiveTab('routine')}
            className="bg-white rounded-3xl p-4 sm:p-5 border border-katch-sand shadow-soft flex flex-col justify-between hover:border-katch-gold/60 transition-all cursor-pointer tap-effect"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="w-9 h-9 rounded-xl bg-katch-gold-light text-katch-brown flex items-center justify-center font-black text-xs">
                  ★
                </div>
                <span className="text-[10px] font-black text-katch-brown bg-katch-gold px-2 py-0.5 rounded-full">
                  {progressPercentage}% feito
                </span>
              </div>
              <h3 className="font-extrabold text-sm text-katch-brown leading-tight">
                Próxima Ação
              </h3>
              <p className="text-[11px] text-katch-brown-soft mt-0.5 font-medium truncate">
                {nextTask ? nextTask.title : 'Todas concluídas!'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-katch-sand/60 mt-3">
              <span className="text-xs font-black text-katch-brown flex items-center gap-1 font-mono">
                <Clock className="w-3 h-3 text-katch-gold-hover" />
                {nextTask ? nextTask.time : 'Livre'}
              </span>
              {nextTask && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleTask(nextTask.id);
                  }}
                  className="text-[10px] font-extrabold text-katch-forest hover:underline"
                >
                  Concluir ✓
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Destaque Bem Viver: Convite da Karla */}
        <div className="bg-gradient-to-br from-white to-emerald-50/40 rounded-3xl p-5 border border-katch-sand shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-katch-forest text-white flex items-center justify-center">
                <Leaf className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-black text-katch-forest uppercase tracking-wider block">
                  Missão da Natureza de Hoje
                </span>
                <h3 className="font-extrabold text-sm text-katch-brown">
                  {dailyNatureMission.title}
                </h3>
              </div>
            </div>
            <span className="text-[11px] font-extrabold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
              100% Sem Telas
            </span>
          </div>

          <p className="text-xs text-katch-brown-soft leading-relaxed font-medium">
            {dailyNatureMission.description}
          </p>

          <div className="pt-1 flex items-center justify-between gap-3">
            <button
              onClick={() => acceptNatureMission(dailyNatureMission)}
              className="flex-1 py-3 px-4 rounded-2xl bg-katch-forest hover:bg-katch-forest-hover text-white font-extrabold text-xs uppercase tracking-wider shadow-forest flex items-center justify-center gap-2 transition-all tap-effect"
            >
              <Sparkles className="w-4 h-4 text-katch-gold" />
              <span>Aceitar Missão em Família</span>
            </button>

            <button
              onClick={() => setActiveTab('wellness')}
              className="py-3 px-3 rounded-2xl bg-white hover:bg-amber-50 text-katch-brown border border-katch-sand font-bold text-xs flex items-center gap-1 transition-all tap-effect"
            >
              <span>Ver mais</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Secondary Action: Clean Map & Safe Zones preview */}
        <div className="bg-white rounded-3xl p-5 border border-katch-sand shadow-soft flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center border border-emerald-200">
              <ShieldCheck className="w-6 h-6 text-katch-forest" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-katch-brown">
                Localização & Zonas Seguras
              </h4>
              <p className="text-xs text-katch-brown-soft">
                Escola Aquarela &bull; Residência Família
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsMapModalOpen(true)}
            className="py-2.5 px-4 rounded-2xl bg-katch-cream hover:bg-katch-sand text-katch-brown font-extrabold text-xs transition-all tap-effect flex items-center gap-1.5"
          >
            <span>Abrir Mapa</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboardScreen;
