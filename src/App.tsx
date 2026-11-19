import React from 'react';
import { useApp } from './context/AppContext';
import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/LoginScreen';
import ProfileSelectScreen from './screens/ProfileSelectScreen';
import ParentDashboardScreen from './screens/ParentDashboardScreen';
import RoutineScreen from './screens/RoutineScreen';
import SettingsScreen from './screens/SettingsScreen';
import MapSafetyScreen from './screens/MapSafetyScreen';
import TopHeader from './components/ui/TopHeader';
import BottomNav from './components/ui/BottomNav';
import KarlaHelpDrawer from './components/ui/KarlaHelpDrawer';
import ToastContainer from './components/ui/ToastContainer';
import KarlaMascot from './components/mascot/KarlaMascot';
import { Sparkles, Shield, Heart } from 'lucide-react';

export const AppContent: React.FC = () => {
  const { currentScreen, activeTab, role } = useApp();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen />;
      case 'login':
        return <LoginScreen />;
      case 'profile_select':
        return <ProfileSelectScreen />;
      case 'app':
        return (
          <div className="flex flex-col min-h-screen">
            <TopHeader />
            <main className="flex-1">
              {activeTab === 'home' && (
                role === 'parent' ? <ParentDashboardScreen /> : <RoutineScreen />
              )}
              {activeTab === 'routine' && <RoutineScreen />}
              {activeTab === 'map' && <MapSafetyScreen />}
              {activeTab === 'settings' && <SettingsScreen />}
            </main>
            <BottomNav />
          </div>
        );
      default:
        return <WelcomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-[#E5DFD5] flex items-center justify-center p-0 sm:py-8 sm:px-4">
      {/* Background Decor Elements for Desktop Presentation */}
      <div className="hidden lg:flex fixed left-10 top-12 flex-col gap-4 max-w-xs select-none pointer-events-none">
        <div className="flex items-center gap-3 bg-white/70 backdrop-blur-md p-4 rounded-3xl border border-katch-sand shadow-soft">
          <KarlaMascot variant="welcome" size={54} animate={false} />
          <div>
            <h2 className="text-xl font-black text-katch-brown font-display leading-tight">
              Katch App
            </h2>
            <p className="text-xs font-bold text-katch-gold-hover">
              Karla observa, cuida e avisa!
            </p>
          </div>
        </div>

        <div className="bg-white/60 backdrop-blur-md p-4 rounded-3xl border border-katch-sand text-xs text-katch-brown-soft space-y-2">
          <div className="flex items-center gap-2 font-bold text-katch-brown">
            <Shield className="w-4 h-4 text-katch-forest shrink-0" />
            <span>Segurança e Geofencing</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            Monitoramento de zonas seguras (Escola e Casa) com notificações inteligentes.
          </p>
          <div className="flex items-center gap-2 font-bold text-katch-brown pt-1">
            <Sparkles className="w-4 h-4 text-katch-gold-hover shrink-0" />
            <span>Rotina Diária Gamificada</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            Gestão interativa com cálculo em tempo real da próxima atividade e progresso.
          </p>
        </div>
      </div>

      <div className="hidden lg:flex fixed right-10 bottom-12 flex-col items-end gap-3 max-w-xs select-none pointer-events-none">
        <div className="bg-white/70 backdrop-blur-md px-4 py-3 rounded-2xl border border-katch-sand shadow-soft flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-katch-forest-light flex items-center justify-center text-katch-forest">
            <Heart className="w-4 h-4" />
          </div>
          <div className="text-right">
            <span className="block text-xs font-extrabold text-katch-brown">
              Mascote Karla 🦉
            </span>
            <span className="text-[10px] text-katch-brown-soft">
              4 Expressões SVG Exclusivas
            </span>
          </div>
        </div>
      </div>

      {/* Mobile-First Centered Container */}
      <div className="w-full max-w-[430px] min-h-screen sm:min-h-[880px] sm:max-h-[920px] bg-katch-cream sm:rounded-[40px] shadow-2xl border-0 sm:border-8 sm:border-katch-brown/10 flex flex-col relative overflow-hidden sm:overflow-y-auto">
        {/* Simulated Phone Speaker on desktop */}
        <div className="hidden sm:flex justify-center pt-2 pb-1 bg-katch-cream sticky top-0 z-50">
          <div className="w-24 h-4 bg-katch-sand/70 rounded-full flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-katch-brown/20 mr-2" />
            <div className="w-10 h-1 bg-katch-brown/20 rounded-full" />
          </div>
        </div>

        {/* Screen View */}
        <div className="flex-1 flex flex-col">
          {renderScreen()}
        </div>

        {/* Global Floating Modals & Toasts */}
        <KarlaHelpDrawer />
        <ToastContainer />
      </div>
    </div>
  );
};

export default function App() {
  return <AppContent />;
}
