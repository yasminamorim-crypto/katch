import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import KarlaCompanion from '../components/mascot/KarlaCompanion';
import KarlaMascot from '../components/mascot/KarlaMascot';
import {
  Shield,
  HelpCircle,
  Users,
  Save,
  LogOut,
  ChevronRight,
  Plus,
} from 'lucide-react';

export const SettingsScreen: React.FC = () => {
  const {
    user,
    role,
    selectRole,
    settings,
    updateSettings,
    childrenProfiles,
    addChildProfile,
    setIsKarlaHelpOpen,
    logout,
  } = useApp();

  const [formData, setFormData] = useState({
    parentName: settings.parentName || user?.name || 'Mariana Silva',
    parentEmail: settings.parentEmail || user?.email || 'mariana.silva@katch.app',
    emergencyPhone: settings.emergencyPhone || '(11) 98765-4321',
    notificationsRoutine: settings.notificationsRoutine,
    notificationsSafety: settings.notificationsSafety,
    geofenceAlerts: settings.geofenceAlerts,
    soundEnabled: settings.soundEnabled,
  });

  // New child draft
  const [newChildName, setNewChildName] = useState('');
  const [newChildAge, setNewChildAge] = useState(8);
  const [newChildSchool, setNewChildSchool] = useState('');
  const [isAddingChild, setIsAddingChild] = useState(false);

  const handleToggle = (key: keyof typeof formData) => {
    setFormData((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    updateSettings(formData);
  };

  const handleCreateChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChildName.trim()) return;

    addChildProfile({
      name: newChildName.trim(),
      age: Number(newChildAge),
      avatar: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?auto=format&fit=crop&w=200&q=80',
      status: 'safe',
      battery: 100,
      locationName: 'Casa (Zona Segura)',
      lastUpdated: 'Agora',
      schoolName: newChildSchool.trim() || 'Escola Aquarela',
      emergencyContact: formData.emergencyPhone,
      coords: { lat: -23.5505, lng: -46.6333 },
    });

    setNewChildName('');
    setNewChildAge(8);
    setNewChildSchool('');
    setIsAddingChild(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-katch-cream pb-28">
      {/* Top Banner */}
      <div className="px-5 pt-6 pb-2 space-y-4">
        <div>
          <span className="text-[11px] font-black uppercase tracking-widest text-katch-forest bg-katch-forest-light px-3 py-1 rounded-full border border-katch-forest/20">
            Preferências & Família
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-katch-brown tracking-tight font-display mt-2">
            Ajustes do App
          </h1>
          <p className="text-xs sm:text-sm text-katch-brown-soft font-semibold mt-0.5">
            Organize os dados da sua família e proteções em 3 passos simples.
          </p>
        </div>

        {/* Karla Companion in Protector mode */}
        <KarlaCompanion
          variant="shield"
          context="settings"
          defaultMessage="Sua privacidade é prioridade. Todos os dados de rotina e localização estão protegidos e sob o seu controle."
        />
      </div>

      <div className="px-5 py-3 space-y-4">
        {/* BLOCO 1: FAMÍLIA (Meu Perfil & Crianças) */}
        <div className="bg-white rounded-3xl p-5 border border-katch-sand shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-katch-gold-light text-katch-brown flex items-center justify-center font-black">
                <Users className="w-5 h-5 text-katch-gold-hover" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm sm:text-base text-katch-brown">
                  1. Família & Perfis
                </h3>
                <p className="text-xs text-katch-brown-soft">
                  {childrenProfiles.length} crianças conectadas
                </p>
              </div>
            </div>
          </div>

          {/* Children List */}
          <div className="space-y-2 pt-1">
            {childrenProfiles.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between p-3 bg-katch-cream-dark/40 rounded-2xl border border-katch-sand"
              >
                <div className="flex items-center gap-3">
                  <img src={c.avatar} alt={c.name} className="w-9 h-9 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-extrabold text-xs text-katch-brown">{c.name}</h4>
                    <p className="text-[11px] text-katch-brown-soft">{c.age} anos &bull; {c.schoolName}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-katch-forest bg-katch-forest-light px-2.5 py-0.5 rounded-full">
                  Ativo
                </span>
              </div>
            ))}
          </div>

          {/* Add child button or form */}
          {isAddingChild ? (
            <form onSubmit={handleCreateChild} className="p-4 bg-katch-cream-dark/60 rounded-2xl border border-katch-sand space-y-2.5">
              <h5 className="font-black text-xs text-katch-brown">Novo Perfil de Criança</h5>
              <input
                type="text"
                required
                placeholder="Nome da criança"
                value={newChildName}
                onChange={(e) => setNewChildName(e.target.value)}
                className="w-full bg-white border border-katch-sand rounded-xl px-3 py-2 text-xs font-semibold text-katch-brown focus:outline-hidden focus:border-katch-gold"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  required
                  min={2}
                  max={18}
                  placeholder="Idade"
                  value={newChildAge}
                  onChange={(e) => setNewChildAge(Number(e.target.value))}
                  className="w-full bg-white border border-katch-sand rounded-xl px-3 py-2 text-xs font-semibold text-katch-brown focus:outline-hidden focus:border-katch-gold"
                />
                <input
                  type="text"
                  placeholder="Escola"
                  value={newChildSchool}
                  onChange={(e) => setNewChildSchool(e.target.value)}
                  className="w-full bg-white border border-katch-sand rounded-xl px-3 py-2 text-xs font-semibold text-katch-brown focus:outline-hidden focus:border-katch-gold"
                />
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-katch-gold font-bold text-xs text-katch-brown shadow-xs"
                >
                  Salvar Criança
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingChild(false)}
                  className="py-2 px-3 rounded-xl bg-white border border-katch-sand text-xs font-bold text-katch-brown-soft"
                >
                  Cancelar
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setIsAddingChild(true)}
              className="w-full py-2.5 bg-katch-cream hover:bg-amber-50 text-katch-brown border border-dashed border-katch-sand hover:border-katch-gold rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all tap-effect"
            >
              <Plus className="w-4 h-4 text-katch-gold-hover" />
              <span>Adicionar outra criança</span>
            </button>
          )}

          {/* Quick parent contact inputs */}
          <div className="pt-2 border-t border-katch-sand/60 space-y-2 text-xs">
            <div>
              <label className="text-[10px] font-extrabold uppercase text-katch-brown-soft block mb-1">
                Nome do Responsável
              </label>
              <input
                type="text"
                value={formData.parentName}
                onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                className="w-full bg-katch-cream border border-katch-sand rounded-xl px-3 py-2 font-bold text-katch-brown text-xs"
              />
            </div>
            <div>
              <label className="text-[10px] font-extrabold uppercase text-katch-brown-soft block mb-1">
                Telefone de Emergência
              </label>
              <input
                type="text"
                value={formData.emergencyPhone}
                onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                className="w-full bg-katch-cream border border-katch-sand rounded-xl px-3 py-2 font-bold text-katch-brown text-xs"
              />
            </div>
          </div>
        </div>

        {/* BLOCO 2: PROTEÇÃO (Alertas Inteligentes & Zonas Seguras) */}
        <div className="bg-white rounded-3xl p-5 border border-katch-sand shadow-soft space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-katch-forest-light text-katch-forest flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-katch-brown">
                2. Proteção & Alertas
              </h3>
              <p className="text-xs text-katch-brown-soft">
                Notificações de rotina e geofencing
              </p>
            </div>
          </div>

          <div className="space-y-2.5 pt-1 text-xs">
            <div className="flex items-center justify-between p-2.5 bg-katch-cream-dark/30 rounded-2xl">
              <div>
                <p className="font-extrabold text-katch-brown">Alertas de Rotina</p>
                <p className="text-[10px] text-katch-brown-soft">Avisar quando faltar 15min para uma tarefa</p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('notificationsRoutine')}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  formData.notificationsRoutine ? 'bg-katch-forest' : 'bg-katch-sand'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform ${
                    formData.notificationsRoutine ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-katch-cream-dark/30 rounded-2xl">
              <div>
                <p className="font-extrabold text-katch-brown">Zonas Seguras (Geofence)</p>
                <p className="text-[10px] text-katch-brown-soft">Avisar chegadas e saídas da escola e casa</p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('geofenceAlerts')}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  formData.geofenceAlerts ? 'bg-katch-forest' : 'bg-katch-sand'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform ${
                    formData.geofenceAlerts ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-katch-cream-dark/30 rounded-2xl">
              <div>
                <p className="font-extrabold text-katch-brown">Sons Amigáveis de Coruja</p>
                <p className="text-[10px] text-katch-brown-soft">Toques carinhosos de lembrete</p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('soundEnabled')}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  formData.soundEnabled ? 'bg-katch-forest' : 'bg-katch-sand'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform transform ${
                    formData.soundEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* BLOCO 3: SUPORTE & KARLA */}
        <div className="bg-white rounded-3xl p-5 border border-katch-sand shadow-soft space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-katch-brown flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-katch-gold-hover" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-katch-brown">
                3. Suporte & Karla
              </h3>
              <p className="text-xs text-katch-brown-soft">
                Tire dúvidas ou fale com nossa equipe
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <button
              onClick={() => setIsKarlaHelpOpen(true)}
              className="w-full p-3 bg-katch-cream hover:bg-amber-50 rounded-2xl border border-katch-sand flex items-center justify-between text-left transition-all tap-effect"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-katch-gold/30 flex items-center justify-center overflow-hidden p-0.5">
                  <KarlaMascot variant="support" size={22} animate={false} />
                </div>
                <span className="text-xs font-extrabold text-katch-brown">Falar com a Karla</span>
              </div>
              <ChevronRight className="w-4 h-4 text-katch-brown-soft" />
            </button>

            <button
              onClick={() => selectRole(role === 'parent' ? 'child' : 'parent')}
              className="w-full p-3 bg-katch-cream hover:bg-amber-50 rounded-2xl border border-katch-sand flex items-center justify-between text-left transition-all tap-effect"
            >
              <span className="text-xs font-extrabold text-katch-brown">
                Alternar para {role === 'parent' ? 'Modo Criança (Kids)' : 'Modo Responsável'}
              </span>
              <span className="text-[10px] font-bold text-katch-forest bg-katch-forest-light px-2 py-0.5 rounded-full">
                Trocar perfil
              </span>
            </button>
          </div>
        </div>

        {/* Primary Action Button */}
        <div className="pt-2">
          <button
            onClick={handleSave}
            className="w-full py-4 rounded-2xl bg-katch-gold hover:bg-katch-gold-hover text-katch-brown font-black text-sm uppercase tracking-wider shadow-gold transition-all duration-200 flex items-center justify-center gap-2 tap-effect"
          >
            <Save className="w-4 h-4 stroke-[2.5]" />
            <span>SALVAR PREFERÊNCIAS</span>
          </button>
        </div>

        {/* Logout */}
        <div className="pt-1 text-center">
          <button
            onClick={logout}
            className="text-xs font-bold text-katch-coral hover:underline inline-flex items-center gap-1.5 py-1 px-3"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sair do aplicativo</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
