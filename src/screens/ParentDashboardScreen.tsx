import React from 'react';
import { useApp } from '../context/AppContext';
import KarlaMascot from '../components/mascot/KarlaMascot';
import {
  ShieldCheck,
  MapPin,
  CalendarCheck,
  Bell,
  ArrowRight,
  BatteryCharging,
  Sparkles,
  CheckCircle2,
  Clock,
  ExternalLink,
} from 'lucide-react';

export const ParentDashboardScreen: React.FC = () => {
  const {
    childrenProfiles,
    activeChild,
    activeChildId,
    setActiveChildId,
    nextTask,
    totalTasksCount,
    completedTasksCount,
    progressPercentage,
    alerts,
    setActiveTab,
    toggleTask,
    simulateQuickAlert,
  } = useApp();

  return (
    <div className="flex flex-col min-h-screen bg-katch-cream pb-24">
      {/* Header Banner */}
      <div className="bg-white border-b border-katch-sand px-5 pt-5 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-black text-katch-brown tracking-tight font-display">
              Olá, família! 👋
            </h1>
            <p className="text-xs text-katch-brown-soft font-medium mt-0.5">
              Veja como está o dia das crianças
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-katch-gold/30 border border-katch-gold flex items-center justify-center shrink-0">
            <KarlaMascot variant="shield" size={44} animate={false} />
          </div>
        </div>

        {/* Green Status Indicator */}
        <div className="mt-3.5 bg-katch-forest-light border border-katch-forest/25 rounded-2xl p-3 flex items-center gap-3 shadow-xs">
          <div className="w-8 h-8 rounded-xl bg-katch-forest text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block animate-ping" />
              <p className="text-xs font-black text-katch-forest leading-tight">
                Tudo tranquilo por aqui!
              </p>
            </div>
            <p className="text-[11px] text-katch-forest-medium mt-0.5">
              (Última atualização: agora)
            </p>
          </div>
        </div>
      </div>

      <div className="px-5 py-5 space-y-4">
        {/* Main CTA: VER MAPA E ATIVIDADES */}
        <button
          onClick={() => setActiveTab('map')}
          className="w-full py-4 px-5 rounded-2xl bg-katch-forest hover:bg-katch-forest-hover text-white font-extrabold text-sm uppercase tracking-wider shadow-forest transition-all duration-200 flex items-center justify-between tap-effect group"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-katch-gold" />
            </div>
            <div className="text-left">
              <span className="block leading-none">VER MAPA E ATIVIDADES</span>
              <span className="text-[10px] font-normal opacity-90 capitalize tracking-normal">
                Localização segura em tempo real
              </span>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Card 1: Crianças Acompanhadas */}
        <div className="bg-white rounded-3xl p-4 shadow-soft border border-katch-sand">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-katch-brown-soft">
                Crianças Acompanhadas
              </span>
            </div>
            <span className="text-xs font-black text-katch-forest bg-katch-forest-light px-2.5 py-0.5 rounded-full border border-katch-forest/20">
              {childrenProfiles.length} perfis conectados
            </span>
          </div>

          {/* Children List */}
          <div className="grid grid-cols-1 gap-2.5">
            {childrenProfiles.map((child) => {
              const isSelected = child.id === activeChildId;
              return (
                <div
                  key={child.id}
                  onClick={() => setActiveChildId(child.id)}
                  className={`cursor-pointer rounded-2xl p-3 border transition-all flex items-center justify-between tap-effect ${
                    isSelected
                      ? 'bg-katch-cream-dark/40 border-katch-gold shadow-xs'
                      : 'bg-katch-cream/40 border-katch-sand hover:border-katch-gold/50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative shrink-0">
                      <img
                        src={child.avatar}
                        alt={child.name}
                        className="w-11 h-11 rounded-2xl object-cover border-2 border-white shadow-xs"
                      />
                      <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-katch-brown truncate">
                          {child.name}
                        </h4>
                        <span className="text-[10px] text-katch-brown-soft font-bold">
                          {child.age} anos
                        </span>
                      </div>
                      <p className="text-[11px] text-katch-forest flex items-center gap-1 font-semibold truncate mt-0.5">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">{child.locationName}</span>
                      </p>
                    </div>
                  </div>

                  {/* Battery & Quick Info */}
                  <div className="flex flex-col items-end shrink-0 pl-2">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-katch-brown-soft">
                      <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{child.battery}%</span>
                    </div>
                    <span className="text-[10px] text-katch-brown-soft/80 mt-1">
                      {child.lastUpdated}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card 2: Rotina de Hoje (Dinâmico) */}
        <div className="bg-white rounded-3xl p-4 shadow-soft border border-katch-sand">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <CalendarCheck className="w-4 h-4 text-katch-gold-hover" />
              <h3 className="font-extrabold text-sm text-katch-brown font-display">
                Rotina de Hoje ({activeChild?.name.split(' ')[0]})
              </h3>
            </div>
            <button
              onClick={() => setActiveTab('routine')}
              className="text-xs font-bold text-katch-gold-hover hover:underline flex items-center gap-0.5"
            >
              <span>Ver todas</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>

          {/* Progress Bar Mini */}
          <div className="mb-3 bg-katch-cream rounded-xl p-2.5 border border-katch-sand">
            <div className="flex items-center justify-between text-xs font-bold mb-1.5">
              <span className="text-katch-brown-soft">Progresso geral</span>
              <span className="text-katch-forest">
                {completedTasksCount} de {totalTasksCount} atividades ({progressPercentage}%)
              </span>
            </div>
            <div className="w-full bg-katch-sand/60 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-katch-forest h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Highlight Next Task */}
          {nextTask ? (
            <div className="bg-gradient-to-r from-amber-50 to-katch-gold-light/60 border border-katch-gold/50 rounded-2xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-katch-gold text-katch-brown flex items-center justify-center shrink-0 font-black text-xs shadow-xs">
                  ★
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-katch-brown-soft block">
                    Próxima atividade
                  </span>
                  <h4 className="font-extrabold text-sm text-katch-brown truncate">
                    {nextTask.title}
                  </h4>
                  <span className="text-xs font-bold text-katch-brown flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-katch-gold-hover" />
                    {nextTask.time}
                  </span>
                </div>
              </div>

              <button
                onClick={() => toggleTask(nextTask.id)}
                className="shrink-0 bg-katch-gold hover:bg-katch-gold-hover text-katch-brown text-xs font-bold px-3 py-2 rounded-xl shadow-xs transition-all tap-effect"
                title="Marcar como concluída"
              >
                Concluir ✓
              </button>
            </div>
          ) : (
            <div className="bg-katch-forest-light border border-katch-forest/20 rounded-2xl p-3 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-katch-forest shrink-0" />
              <div>
                <h4 className="font-extrabold text-xs text-katch-forest">
                  Todas as tarefas de hoje concluídas!
                </h4>
                <p className="text-[11px] text-katch-forest-medium">
                  Excelente trabalho! {activeChild?.name.split(' ')[0]} cumpriu toda a rotina.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Card 3: Alertas Recentes */}
        <div className="bg-white rounded-3xl p-4 shadow-soft border border-katch-sand">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-katch-coral" />
              <h3 className="font-extrabold text-sm text-katch-brown font-display">
                Alertas Recentes
              </h3>
            </div>
            <button
              onClick={simulateQuickAlert}
              className="text-[11px] font-bold text-katch-forest hover:underline flex items-center gap-1"
              title="Testar alerta simulado"
            >
              <Sparkles className="w-3 h-3" />
              Simular aviso
            </button>
          </div>

          {alerts.length === 0 ? (
            <div className="text-center py-4 text-xs font-semibold text-katch-brown-soft">
              Nenhum alerta novo. Tudo em ordem! 🦉
            </div>
          ) : (
            <div className="space-y-2">
              {alerts.slice(0, 2).map((alert) => (
                <div
                  key={alert.id}
                  className="bg-katch-cream rounded-2xl p-3 border border-katch-sand flex items-start gap-2.5 text-xs"
                >
                  <div className="w-7 h-7 rounded-lg bg-katch-gold-light text-katch-brown flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4 text-katch-forest" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-katch-brown">{alert.title}</h4>
                      <span className="text-[10px] text-katch-brown-soft font-semibold">
                        {alert.time}
                      </span>
                    </div>
                    <p className="text-[11px] text-katch-brown-soft mt-0.5 leading-snug">
                      {alert.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ParentDashboardScreen;
