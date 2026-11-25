import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, CalendarCheck, Leaf, Settings } from 'lucide-react';
import type { AppTab } from '../../types';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, unreadAlertsCount, role } = useApp();

  const navItems: { tab: AppTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    {
      tab: 'home',
      label: 'Início',
      icon: <Home className="w-5 h-5" />,
    },
    {
      tab: 'routine',
      label: 'Rotina',
      icon: <CalendarCheck className="w-5 h-5" />,
    },
    {
      tab: 'wellness',
      label: 'Bem Viver',
      icon: <Leaf className="w-5 h-5" />,
    },
    {
      tab: 'settings',
      label: 'Ajustes',
      icon: <Settings className="w-5 h-5" />,
      badge: role === 'parent' ? unreadAlertsCount : 0,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none">
      <div className="w-full max-w-[430px] bg-white/95 backdrop-blur-md border-t border-katch-sand/80 shadow-[0_-4px_20px_rgba(61,43,31,0.06)] px-4 py-2 pointer-events-auto safe-pb">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.tab}
                onClick={() => setActiveTab(item.tab)}
                className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all duration-200 tap-effect ${
                  isActive
                    ? 'text-katch-brown font-black'
                    : 'text-katch-brown-soft hover:text-katch-brown font-semibold'
                }`}
              >
                <div
                  className={`relative p-1.5 rounded-2xl transition-all duration-200 ${
                    isActive
                      ? 'bg-katch-gold/30 text-katch-brown scale-105'
                      : 'text-katch-brown-soft'
                  }`}
                >
                  {item.icon}
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute -top-1 -right-1 bg-katch-coral text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[11px] mt-0.5 tracking-tight ${isActive ? 'text-katch-brown font-black' : ''}`}>
                  {item.label}
                </span>

                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-katch-gold mt-0.5" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;
