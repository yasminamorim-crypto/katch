import React from 'react';
import { useApp } from './context/AppContext';
import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/LoginScreen';
import ProfileSelectScreen from './screens/ProfileSelectScreen';
import ParentDashboardScreen from './screens/ParentDashboardScreen';
import RoutineScreen from './screens/RoutineScreen';
import WellnessScreen from './screens/WellnessScreen';
import SettingsScreen from './screens/SettingsScreen';
import MapSafetyScreen from './screens/MapSafetyScreen';
import TopHeader from './components/ui/TopHeader';
import BottomNav from './components/ui/BottomNav';
import KarlaHelpDrawer from './components/ui/KarlaHelpDrawer';
import ToastContainer from './components/ui/ToastContainer';
import KarlaEmotionalCheckin from './components/mascot/KarlaEmotionalCheckin';
import KarlaMascot from './components/mascot/KarlaMascot';
import { Sparkles, Leaf } from 'lucide-react';

export const AppContent: React.FC = () => {
  const { currentScreen, activeTab, role, isMapModalOpen, setIsMapModalOpen } = useApp();

  const renderTabContent = () => {
    switch (activeTab) {
      case 'home':
        return role === 'parent' ? <ParentDashboardScreen /> : <RoutineScreen />;
      case 'routine':
        return <RoutineScreen />;
      case 'wellness':
        return <WellnessScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <ParentDashboardScreen />;
    }
  };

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
          <div className="flex flex-col min-h-screen relative">
            <TopHeader />
            <main className="flex-1">
              {renderTabContent()}
            </main>
            <BottomNav />

            {/* Map Modal Overlay */}
            {isMapModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-katch-brown/40 backdrop-blur-xs">
                <div className="w-full max-w-[430px] h-full sm:h-[880px] bg-katch-cream overflow-y-auto sm:rounded-[36px] shadow-2xl relative">
                  <MapSafetyScreen onClose={() => setIsMapModalOpen(false)} />
                </div>
              </div>
            )}

            {/* Floating Emotional Check-in with Karla */}
            <KarlaEmotionalCheckin />
          </div>
        );
      default:
        return <WelcomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-[#EDE7DD] flex items-center justify-center p-0 sm:py-8 sm:px-4">
      {/* Background Decor Elements for Desktop Presentation */}
      <div className="hidden lg:flex fixed left-10 top-12 flex-col gap-4 max-w-xs select-none pointer-events-none">
        <div className="flex items-center gap-3 bg-white/80 backdrop-blur-md p-4 rounded-3xl border border-katch-sand shadow-soft">
          <KarlaMascot variant="explorer" size={54} animate={false} />
          <div>
            <h2 className="text-xl font-black text-katch-brown font-display leading-tight">
              Katch &bull; Bem Viver
            </h2>
            <p className="text-xs font-bold text-katch-forest">
              Karla observa, cuida e avisa!
            </p>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-md p-5 rounded-3xl border border-katch-sand text-xs text-katch-brown-soft space-y-3 shadow-soft">
          <div className="flex items-center gap-2 font-black text-katch-brown">
            <Leaf className="w-4 h-4 text-katch-forest shrink-0" />
            <span>Desconexão & Bem Viver</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            Atividades ao ar livre para cultivar vínculos familiares e reduzir o tempo de telas.
          </p>

          <div className="flex items-center gap-2 font-black text-katch-brown pt-1">
            <Sparkles className="w-4 h-4 text-katch-gold-hover shrink-0" />
            <span>Karla Companion Interativa</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            Toque na Karla a qualquer momento para receber dicas carinhosas e check-in emocional.
          </p>
        </div>
      </div>

      <div className="hidden lg:flex fixed right-10 bottom-12 flex-col items-end gap-3 max-w-xs select-none pointer-events-none">
        <div className="bg-white/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-katch-sand shadow-soft flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center">
            <KarlaMascot variant="app-icon" size={40} animate={false} />
          </div>
          <div className="text-right">
            <span className="block text-xs font-black text-katch-brown">
              Katch App Oficial 🦉
            </span>
            <span className="text-[10px] font-bold text-katch-forest">
              Mascote Karla Ativa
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
