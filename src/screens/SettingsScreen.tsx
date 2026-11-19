import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import KarlaMascot from '../components/mascot/KarlaMascot';
import {
  User,
  Bell,
  Shield,
  HelpCircle,
  Users,
  Save,
  LogOut,
  ChevronRight,
  Phone,
  Mail,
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

  // Local form state initialized from context
  const [formData, setFormData] = useState({
    parentName: settings.parentName || user?.name || 'Mariana Silva',
    parentEmail: settings.parentEmail || user?.email || 'mariana.silva@katch.app',
    emergencyPhone: settings.emergencyPhone || '(11) 98765-4321',
    notificationsRoutine: settings.notificationsRoutine,
    notificationsSafety: settings.notificationsSafety,
    geofenceAlerts: settings.geofenceAlerts,
    soundEnabled: settings.soundEnabled,
    autoCheckIn: settings.autoCheckIn,
  });

  // Sub-modal states
  const [activeSubSection, setActiveSubSection] = useState<
    'profile' | 'children' | 'notifications' | 'privacy' | 'support' | null
  >(null);

  // New child draft
  const [newChildName, setNewChildName] = useState('');
  const [newChildAge, setNewChildAge] = useState(7);
  const [newChildSchool, setNewChildSchool] = useState('');

  const handleToggle = (key: keyof typeof formData) => {
    setFormData((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSavePreferences = () => {
    updateSettings(formData);
  };

  const handleAddChild = (e: React.FormEvent) => {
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
    setNewChildAge(7);
    setNewChildSchool('');
    setActiveSubSection(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-katch-cream pb-28">
      {/* Header */}
      <div className="bg-white border-b border-katch-sand px-5 pt-5 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-katch-brown tracking-tight font-display">
              Configurações
            </h1>
            <p className="text-xs text-katch-brown-soft font-semibold mt-0.5">
              Gerencie sua conta e preferências
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-katch-gold/30 border border-katch-gold flex items-center justify-center shrink-0">
            <KarlaMascot variant="peeking" size={42} animate={false} />
          </div>
        </div>
      </div>

      <div className="px-5 py-4 space-y-4">
        {/* Quick Profile Overview Card */}
        <div className="bg-white rounded-3xl p-4 border border-katch-sand shadow-soft flex items-center gap-3.5">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'}
            alt="Foto do responsável"
            className="w-14 h-14 rounded-2xl object-cover border-2 border-katch-gold"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-extrabold text-base text-katch-brown truncate">
              {formData.parentName}
            </h3>
            <p className="text-xs text-katch-brown-soft truncate flex items-center gap-1 mt-0.5">
              <Mail className="w-3 h-3 text-katch-gold" />
              {formData.parentEmail}
            </p>
            <div className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-katch-forest bg-katch-forest-light px-2 py-0.5 rounded-md border border-katch-forest/20">
              <span>Perfil Ativo: {role === 'parent' ? 'Responsável' : 'Filho(a)'}</span>
            </div>
          </div>
        </div>

        {/* Settings Group List */}
        <div className="bg-white rounded-3xl shadow-soft border border-katch-sand overflow-hidden divide-y divide-katch-sand/70">
          {/* Meu Perfil */}
          <button
            onClick={() =>
              setActiveSubSection(activeSubSection === 'profile' ? null : 'profile')
            }
            className="w-full p-4 flex items-center justify-between text-left hover:bg-amber-50/40 transition-colors tap-effect"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-katch-cream flex items-center justify-center text-katch-brown">
                <User className="w-5 h-5 text-katch-gold-hover" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-katch-brown">Meu perfil</h4>
                <p className="text-[11px] text-katch-brown-soft">Dados do responsável e contato</p>
              </div>
            </div>
            <ChevronRight
              className={`w-4 h-4 text-katch-brown-soft transition-transform ${
                activeSubSection === 'profile' ? 'rotate-90' : ''
              }`}
            />
          </button>

          {/* Sub-form: Meu Perfil */}
          {activeSubSection === 'profile' && (
            <div className="p-4 bg-katch-cream/60 space-y-3 animate-fade-in text-xs font-semibold">
              <div>
                <label className="block text-katch-brown uppercase tracking-wider text-[10px] font-extrabold mb-1">
                  Nome do Responsável
                </label>
                <input
                  type="text"
                  value={formData.parentName}
                  onChange={(e) =>
                    setFormData({ ...formData, parentName: e.target.value })
                  }
                  className="w-full bg-white border border-katch-sand rounded-xl px-3 py-2 text-xs font-bold text-katch-brown focus:outline-hidden focus:border-katch-gold"
                />
              </div>

              <div>
                <label className="block text-katch-brown uppercase tracking-wider text-[10px] font-extrabold mb-1">
                  E-mail de Notificação
                </label>
                <input
                  type="email"
                  value={formData.parentEmail}
                  onChange={(e) =>
                    setFormData({ ...formData, parentEmail: e.target.value })
                  }
                  className="w-full bg-white border border-katch-sand rounded-xl px-3 py-2 text-xs font-bold text-katch-brown focus:outline-hidden focus:border-katch-gold"
                />
              </div>

              <div>
                <label className="block text-katch-brown uppercase tracking-wider text-[10px] font-extrabold mb-1 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-katch-gold" />
                  Telefone de Emergência
                </label>
                <input
                  type="text"
                  value={formData.emergencyPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, emergencyPhone: e.target.value })
                  }
                  className="w-full bg-white border border-katch-sand rounded-xl px-3 py-2 text-xs font-bold text-katch-brown focus:outline-hidden focus:border-katch-gold"
                />
              </div>
            </div>
          )}

          {/* Perfis das Crianças */}
          <button
            onClick={() =>
              setActiveSubSection(activeSubSection === 'children' ? null : 'children')
            }
            className="w-full p-4 flex items-center justify-between text-left hover:bg-amber-50/40 transition-colors tap-effect"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-katch-cream flex items-center justify-center text-katch-brown">
                <Users className="w-5 h-5 text-katch-forest" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-katch-brown">
                  Perfis das crianças
                </h4>
                <p className="text-[11px] text-katch-brown-soft">
                  {childrenProfiles.length} crianças cadastradas
                </p>
              </div>
            </div>
            <ChevronRight
              className={`w-4 h-4 text-katch-brown-soft transition-transform ${
                activeSubSection === 'children' ? 'rotate-90' : ''
              }`}
            />
          </button>

          {/* Sub-form: Perfis das Crianças */}
          {activeSubSection === 'children' && (
            <div className="p-4 bg-katch-cream/60 space-y-3 animate-fade-in">
              <div className="space-y-2">
                {childrenProfiles.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between p-2.5 bg-white rounded-2xl border border-katch-sand"
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={c.avatar}
                        alt={c.name}
                        className="w-9 h-9 rounded-xl object-cover"
                      />
                      <div>
                        <h5 className="font-extrabold text-xs text-katch-brown">{c.name}</h5>
                        <p className="text-[10px] text-katch-brown-soft">
                          {c.age} anos • {c.schoolName}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-katch-forest bg-katch-forest-light px-2 py-0.5 rounded-md">
                      Conectado
                    </span>
                  </div>
                ))}
              </div>

              {/* Add child form */}
              <div className="pt-2 border-t border-katch-sand/70">
                <h5 className="text-xs font-black text-katch-brown mb-2 flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5 text-katch-gold" />
                  Cadastrar mais uma criança
                </h5>
                <form onSubmit={handleAddChild} className="space-y-2">
                  <input
                    type="text"
                    required
                    placeholder="Nome da criança"
                    value={newChildName}
                    onChange={(e) => setNewChildName(e.target.value)}
                    className="w-full bg-white border border-katch-sand rounded-xl px-3 py-2 text-xs font-semibold text-katch-brown"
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
                      className="w-full bg-white border border-katch-sand rounded-xl px-3 py-2 text-xs font-semibold text-katch-brown"
                    />
                    <input
                      type="text"
                      placeholder="Escola"
                      value={newChildSchool}
                      onChange={(e) => setNewChildSchool(e.target.value)}
                      className="w-full bg-white border border-katch-sand rounded-xl px-3 py-2 text-xs font-semibold text-katch-brown"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-katch-gold hover:bg-katch-gold-hover text-katch-brown font-extrabold py-2 rounded-xl text-xs shadow-xs"
                  >
                    Adicionar Criança
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Notificações */}
          <button
            onClick={() =>
              setActiveSubSection(
                activeSubSection === 'notifications' ? null : 'notifications'
              )
            }
            className="w-full p-4 flex items-center justify-between text-left hover:bg-amber-50/40 transition-colors tap-effect"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-katch-cream flex items-center justify-center text-katch-brown">
                <Bell className="w-5 h-5 text-katch-gold-hover" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-katch-brown">Notificações</h4>
                <p className="text-[11px] text-katch-brown-soft">
                  Toggles para alertas de rotina e segurança
                </p>
              </div>
            </div>
            <ChevronRight
              className={`w-4 h-4 text-katch-brown-soft transition-transform ${
                activeSubSection === 'notifications' ? 'rotate-90' : ''
              }`}
            />
          </button>

          {/* Sub-form: Notificações */}
          {activeSubSection === 'notifications' && (
            <div className="p-4 bg-katch-cream/60 space-y-3 animate-fade-in text-xs font-bold text-katch-brown">
              <div className="flex items-center justify-between py-1">
                <div>
                  <p className="font-extrabold text-katch-brown">Alertas de Rotina</p>
                  <p className="text-[10px] text-katch-brown-soft font-normal">
                    Avisar quando uma tarefa estiver próxima do horário
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggle('notificationsRoutine')}
                  className={`w-12 h-6 rounded-full transition-colors relative ${
                    formData.notificationsRoutine ? 'bg-katch-forest' : 'bg-katch-sand'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform transform ${
                      formData.notificationsRoutine ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between py-1">
                <div>
                  <p className="font-extrabold text-katch-brown">Alertas de Zonas Seguras</p>
                  <p className="text-[10px] text-katch-brown-soft font-normal">
                    Notificar entrada e saída da escola e de casa
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggle('geofenceAlerts')}
                  className={`w-12 h-6 rounded-full transition-colors relative ${
                    formData.geofenceAlerts ? 'bg-katch-forest' : 'bg-katch-sand'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform transform ${
                      formData.geofenceAlerts ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between py-1">
                <div>
                  <p className="font-extrabold text-katch-brown">Som e Vibração</p>
                  <p className="text-[10px] text-katch-brown-soft font-normal">
                    Tocar som alegre de coruja para lembretes
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggle('soundEnabled')}
                  className={`w-12 h-6 rounded-full transition-colors relative ${
                    formData.soundEnabled ? 'bg-katch-forest' : 'bg-katch-sand'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform transform ${
                      formData.soundEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {/* Privacidade e Segurança */}
          <button
            onClick={() =>
              setActiveSubSection(activeSubSection === 'privacy' ? null : 'privacy')
            }
            className="w-full p-4 flex items-center justify-between text-left hover:bg-amber-50/40 transition-colors tap-effect"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-katch-cream flex items-center justify-center text-katch-brown">
                <Shield className="w-5 h-5 text-katch-forest" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-katch-brown">
                  Privacidade e segurança
                </h4>
                <p className="text-[11px] text-katch-brown-soft">
                  Permissões e troca rápida de perfil
                </p>
              </div>
            </div>
            <ChevronRight
              className={`w-4 h-4 text-katch-brown-soft transition-transform ${
                activeSubSection === 'privacy' ? 'rotate-90' : ''
              }`}
            />
          </button>

          {/* Sub-form: Privacidade */}
          {activeSubSection === 'privacy' && (
            <div className="p-4 bg-katch-cream/60 space-y-3 animate-fade-in text-xs font-semibold">
              <div className="p-3 bg-white rounded-2xl border border-katch-sand">
                <p className="font-extrabold text-katch-brown">Modo Ativo</p>
                <p className="text-[11px] text-katch-brown-soft mt-0.5">
                  Atualmente no modo{' '}
                  <span className="font-bold text-katch-forest">
                    {role === 'parent' ? 'Responsável' : 'Filho(a)'}
                  </span>
                </p>
                <button
                  onClick={() => selectRole(role === 'parent' ? 'child' : 'parent')}
                  className="mt-2 text-xs font-bold px-3 py-1.5 rounded-xl bg-katch-gold text-katch-brown"
                >
                  Trocar para {role === 'parent' ? 'Modo Criança' : 'Modo Responsável'}
                </button>
              </div>
              <p className="text-[11px] text-katch-brown-soft leading-relaxed">
                🔒 Criptografia ponta a ponta para dados de localização infantil conforme normas da LGPD.
              </p>
            </div>
          )}

          {/* Ajuda e Suporte */}
          <button
            onClick={() => setIsKarlaHelpOpen(true)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-amber-50/40 transition-colors tap-effect"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-katch-cream flex items-center justify-center text-katch-brown">
                <HelpCircle className="w-5 h-5 text-katch-gold-hover" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-katch-brown">Ajuda e suporte</h4>
                <p className="text-[11px] text-katch-brown-soft">
                  Canal de atendimento Katch & Karla
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-katch-brown-soft" />
          </button>
        </div>

        {/* Primary Action Button: SALVAR PREFERÊNCIAS */}
        <div className="pt-2">
          <button
            onClick={handleSavePreferences}
            className="w-full py-4 rounded-2xl bg-katch-gold hover:bg-katch-gold-hover text-katch-brown font-black text-sm uppercase tracking-wider shadow-gold transition-all duration-200 flex items-center justify-center gap-2 tap-effect"
          >
            <Save className="w-4 h-4 stroke-[2.5]" />
            <span>SALVAR PREFERÊNCIAS</span>
          </button>
        </div>

        {/* Logout Button */}
        <div className="pt-2 text-center">
          <button
            onClick={logout}
            className="text-xs font-bold text-katch-coral hover:text-red-700 inline-flex items-center gap-1.5 py-2 px-3 rounded-xl transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sair da conta no dispositivo</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
