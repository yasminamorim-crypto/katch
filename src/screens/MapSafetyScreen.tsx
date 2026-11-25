import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import KarlaMascot from '../components/mascot/KarlaMascot';
import {
  ShieldCheck,
  BatteryCharging,
  Compass,
  AlertTriangle,
  Clock,
  CheckCircle2,
  RefreshCw,
  School,
  Home,
  X,
} from 'lucide-react';

interface MapSafetyScreenProps {
  onClose?: () => void;
}

export const MapSafetyScreen: React.FC<MapSafetyScreenProps> = ({ onClose }) => {
  const {
    activeChild,
    childrenProfiles,
    setActiveChildId,
    simulateQuickAlert,
    showToast,
    settings,
    setIsMapModalOpen,
  } = useApp();

  const [isSimulatingGps, setIsSimulatingGps] = useState(false);

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      setIsMapModalOpen(false);
    }
  };

  const handleSimulateCheckin = () => {
    setIsSimulatingGps(true);
    setTimeout(() => {
      setIsSimulatingGps(false);
      simulateQuickAlert();
      showToast(
        `📍 Check-in confirmado: ${activeChild?.name} está seguro(a) na Escola Aquarela!`,
        'success'
      );
    }, 900);
  };

  const handleSimulateSOS = () => {
    showToast(
      `🚨 TESTE SOS: Alerta simulado disparado para ${settings.emergencyPhone}! Karla está monitorando.`,
      'warning'
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-katch-cream pb-24 animate-fade-in">
      {/* Top Header */}
      <div className="bg-white border-b border-katch-sand px-5 pt-5 pb-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-2xl font-black text-katch-brown tracking-tight font-display">
                Mapa Seguro
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                GPS Ao Vivo
              </span>
            </div>
            <p className="text-xs text-katch-brown-soft font-semibold mt-0.5">
              Zonas seguras e check-ins em tempo real
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-katch-gold/30 border border-katch-gold flex items-center justify-center shrink-0">
              <KarlaMascot variant="shield" size={36} animate={false} />
            </div>

            <button
              onClick={handleClose}
              className="w-9 h-9 rounded-full bg-katch-cream hover:bg-katch-sand text-katch-brown flex items-center justify-center transition-colors tap-effect"
              title="Fechar mapa"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Children switcher */}
        <div className="flex items-center gap-2 mt-3 pt-2 border-t border-katch-sand/60">
          <span className="text-[11px] font-extrabold text-katch-brown-soft uppercase tracking-wider">
            Monitorando:
          </span>
          <div className="flex items-center gap-1.5">
            {childrenProfiles.map((child) => (
              <button
                key={child.id}
                onClick={() => setActiveChildId(child.id)}
                className={`text-xs font-bold px-3 py-1 rounded-xl transition-all ${
                  child.id === activeChild?.id
                    ? 'bg-katch-forest text-white shadow-xs'
                    : 'bg-katch-cream text-katch-brown hover:bg-katch-sand'
                }`}
              >
                {child.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 py-4 space-y-4">
        {/* Interactive Simulated Map Canvas */}
        <div className="relative w-full h-[280px] sm:h-[320px] bg-[#E9E5DB] rounded-3xl border-2 border-katch-sand overflow-hidden shadow-soft">
          {/* Street grid pattern simulation */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(#D6CEC2 1.5px, transparent 1.5px), linear-gradient(90deg, #D6CEC2 1.5px, transparent 1.5px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Simulated Park / Green Area */}
          <div className="absolute top-6 left-6 w-32 h-24 bg-[#D1E7D5] rounded-3xl border border-[#A6D1AE] opacity-80 flex items-center justify-center">
            <span className="text-[10px] font-extrabold text-emerald-800 tracking-wider uppercase">
              Parque Central
            </span>
          </div>

          {/* Road representations */}
          <div className="absolute top-1/2 left-0 right-0 h-8 bg-[#FAF6EE] border-y border-[#DDD5C7] -translate-y-1/2 flex items-center justify-center">
            <div className="w-full border-t border-dashed border-[#C5BCAB]" />
          </div>
          <div className="absolute top-0 bottom-0 left-1/2 w-8 bg-[#FAF6EE] border-x border-[#DDD5C7] -translate-x-1/2 flex items-center justify-center">
            <div className="h-full border-l border-dashed border-[#C5BCAB]" />
          </div>

          {/* Geofence Zone 1: Escola Aquarela */}
          <div className="absolute top-8 right-8 flex flex-col items-center">
            <div className="w-28 h-28 rounded-full border-2 border-dashed border-emerald-500 bg-emerald-500/15 flex items-center justify-center animate-pulse">
              <div className="w-10 h-10 rounded-2xl bg-white shadow-md border-2 border-emerald-600 flex items-center justify-center text-emerald-700">
                <School className="w-5 h-5" />
              </div>
            </div>
            <span className="mt-1 bg-white/95 px-2 py-0.5 rounded-lg text-[10px] font-extrabold text-emerald-800 shadow-xs border border-emerald-200">
              Escola Aquarela
            </span>
          </div>

          {/* Geofence Zone 2: Residência / Casa */}
          <div className="absolute bottom-6 left-12 flex flex-col items-center">
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-katch-gold bg-amber-400/15 flex items-center justify-center">
              <div className="w-10 h-10 rounded-2xl bg-white shadow-md border-2 border-katch-gold flex items-center justify-center text-katch-brown">
                <Home className="w-5 h-5" />
              </div>
            </div>
            <span className="mt-1 bg-white/95 px-2 py-0.5 rounded-lg text-[10px] font-extrabold text-katch-brown shadow-xs border border-katch-sand">
              Casa (Família)
            </span>
          </div>

          {/* Active Child GPS Pin */}
          <div className="absolute top-[38%] right-[32%] flex flex-col items-center z-10">
            <div className="relative">
              <div className="absolute -inset-2 bg-emerald-500/30 rounded-full animate-ping" />
              <div className="relative w-11 h-11 rounded-2xl p-0.5 bg-white shadow-lg border-2 border-emerald-600 flex items-center justify-center">
                <img
                  src={activeChild?.avatar}
                  alt={activeChild?.name}
                  className="w-full h-full rounded-xl object-cover"
                />
              </div>
            </div>
            <div className="mt-1 bg-katch-forest text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-md flex items-center gap-1 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
              <span>{activeChild?.name.split(' ')[0]} (Na Escola)</span>
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-20">
            <button
              onClick={() => showToast('Bússola alinhada ao Norte 🧭', 'info')}
              className="w-8 h-8 rounded-xl bg-white/95 border border-katch-sand text-katch-brown flex items-center justify-center shadow-xs tap-effect"
              title="Centralizar Bússola"
            >
              <Compass className="w-4 h-4 text-katch-gold-hover" />
            </button>
            <button
              onClick={handleSimulateCheckin}
              className="w-8 h-8 rounded-xl bg-white/95 border border-katch-sand text-katch-brown flex items-center justify-center shadow-xs tap-effect"
              title="Atualizar GPS"
            >
              <RefreshCw
                className={`w-4 h-4 text-katch-forest ${isSimulatingGps ? 'animate-spin' : ''}`}
              />
            </button>
          </div>

          {/* Map Bottom Tag */}
          <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-xl text-[10px] font-bold text-katch-brown-soft border border-katch-sand">
            Precisão GPS: ±4 metros
          </div>
        </div>

        {/* Child Safety Card */}
        <div className="bg-white rounded-3xl p-5 shadow-soft border border-katch-sand">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-katch-forest-light text-katch-forest flex items-center justify-center border border-katch-forest/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-katch-brown">
                  {activeChild?.locationName}
                </h3>
                <p className="text-[11px] text-katch-forest font-bold flex items-center gap-1">
                  <span>● Dentro do perímetro seguro</span>
                  <span className="text-katch-brown-soft">• Atualizado agora</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-xs font-black text-katch-brown bg-katch-cream px-2.5 py-1 rounded-xl border border-katch-sand">
              <BatteryCharging className="w-4 h-4 text-emerald-600" />
              <span>{activeChild?.battery}%</span>
            </div>
          </div>

          {/* Quick Simulation Actions */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={handleSimulateCheckin}
              disabled={isSimulatingGps}
              className="w-full bg-katch-gold hover:bg-katch-gold-hover text-katch-brown font-extrabold py-2.5 px-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 shadow-xs tap-effect"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirmar Check-in</span>
            </button>

            <button
              onClick={handleSimulateSOS}
              className="w-full bg-red-50 hover:bg-red-100 text-red-700 font-extrabold py-2.5 px-3 rounded-2xl text-xs border border-red-200 flex items-center justify-center gap-1.5 tap-effect"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Testar Botão SOS</span>
            </button>
          </div>
        </div>

        {/* Check-ins Timeline Card */}
        <div className="bg-white rounded-3xl p-5 shadow-soft border border-katch-sand">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-extrabold text-xs text-katch-brown uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-katch-gold" />
              Histórico de Check-ins de Hoje
            </h4>
          </div>

          <div className="space-y-3 relative before:absolute before:top-2 before:bottom-2 before:left-3.5 before:w-0.5 before:bg-katch-sand">
            <div className="flex items-start gap-3 relative">
              <div className="w-7 h-7 rounded-full bg-katch-forest text-white flex items-center justify-center shrink-0 z-10 text-xs shadow-xs">
                ✓
              </div>
              <div className="flex-1 bg-katch-cream p-2.5 rounded-2xl border border-katch-sand text-xs">
                <div className="flex items-center justify-between font-bold text-katch-brown">
                  <span>Chegada na Escola Aquarela</span>
                  <span className="text-[10px] text-katch-brown-soft">07:58</span>
                </div>
                <p className="text-[11px] text-katch-brown-soft mt-0.5">
                  Entrada confirmada na Zona Segura da Escola.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 relative">
              <div className="w-7 h-7 rounded-full bg-katch-gold text-katch-brown flex items-center justify-center shrink-0 z-10 text-xs shadow-xs font-bold">
                ●
              </div>
              <div className="flex-1 bg-katch-cream p-2.5 rounded-2xl border border-katch-sand text-xs">
                <div className="flex items-center justify-between font-bold text-katch-brown">
                  <span>Saída de Casa</span>
                  <span className="text-[10px] text-katch-brown-soft">07:40</span>
                </div>
                <p className="text-[11px] text-katch-brown-soft mt-0.5">
                  Deslocamento acompanhado em rota segura com a van escolar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapSafetyScreen;
