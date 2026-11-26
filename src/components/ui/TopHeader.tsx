import React from 'react';
import { useApp } from '../../context/AppContext';
import KarlaMascot from '../mascot/KarlaMascot';
import { ShieldCheck, Sparkles, UserCheck, HelpCircle } from 'lucide-react';

export const TopHeader: React.FC = () => {
  const {
    role,
    selectRole,
    childrenProfiles,
    activeChildId,
    setActiveChildId,
    setIsKarlaHelpOpen,
  } = useApp();

  return (
    <header className="sticky top-0 z-30 bg-katch-cream/90 backdrop-blur-md border-b border-katch-sand/60 px-4 py-2.5">
      <div className="flex items-center justify-between">
        {/* Brand & Karla */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-b from-amber-100 to-amber-200/60 border border-katch-gold/60 flex items-center justify-center overflow-hidden shrink-0 p-0.5 shadow-xs">
            <KarlaMascot variant="peeking" size={36} animate={false} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg text-katch-brown tracking-tight leading-none font-display">
                Katch
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-katch-forest-light text-katch-forest border border-katch-forest/20 flex items-center gap-0.5">
                <ShieldCheck className="w-2.5 h-2.5" />
                Ativo
              </span>
            </div>
            <p className="text-[10px] text-katch-brown-soft leading-none mt-0.5 font-medium">
              Karla cuida de tudo
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Quick Children Selector (if in parent mode or multiple children) */}
          {childrenProfiles.length > 1 && (
            <div className="flex items-center bg-white/80 p-0.5 rounded-xl border border-katch-sand">
              {childrenProfiles.map((child) => (
                <button
                  key={child.id}
                  onClick={() => setActiveChildId(child.id)}
                  className={`text-[11px] font-bold px-2 py-1 rounded-lg transition-all ${
                    activeChildId === child.id
                      ? 'bg-katch-gold text-katch-brown shadow-xs'
                      : 'text-katch-brown-soft hover:text-katch-brown'
                  }`}
                  title={`Ver dados de ${child.name}`}
                >
                  {child.name.split(' ')[0]}
                </button>
              ))}
            </div>
          )}

          {/* Role Pill Switcher */}
          <button
            onClick={() => selectRole(role === 'parent' ? 'child' : 'parent')}
            className={`flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-xl transition-all border tap-effect ${
              role === 'parent'
                ? 'bg-white text-katch-brown border-katch-sand shadow-xs'
                : 'bg-katch-gold text-katch-brown border-katch-gold-hover shadow-xs'
            }`}
            title="Alternar entre perfil de Responsável e Filho(a)"
          >
            {role === 'parent' ? (
              <>
                <UserCheck className="w-3.5 h-3.5 text-katch-forest" />
                <span>Pais</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-katch-brown" />
                <span>Kids</span>
              </>
            )}
          </button>

          {/* Karla Help Button */}
          <button
            onClick={() => setIsKarlaHelpOpen(true)}
            className="w-8 h-8 rounded-full bg-white border border-katch-sand flex items-center justify-center text-katch-brown hover:bg-katch-gold-light hover:border-katch-gold transition-colors tap-effect"
            aria-label="Abrir ajuda da Karla"
            title="Fale com a Karla"
          >
            <HelpCircle className="w-4 h-4 text-katch-gold" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopHeader;
