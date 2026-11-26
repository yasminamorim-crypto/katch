import React from 'react';

export type KarlaVariant =
  | 'welcome'
  | 'peeking'
  | 'heart'
  | 'shield'
  | 'explorer'
  | 'nature'
  | 'support'
  | 'hero'
  | 'app-icon';

interface KarlaMascotProps {
  variant?: KarlaVariant;
  className?: string;
  size?: number | string;
  animate?: boolean;
  onClick?: () => void;
  alt?: string;
}

const VARIANT_ASSETS: Record<KarlaVariant, { src: string; alt: string }> = {
  welcome: {
    src: '/assets/karla/karla-welcome.png',
    alt: 'Karla Coruja atenta com tablet de monitoramento',
  },
  peeking: {
    src: '/assets/karla/karla-peeking.png',
    alt: 'Karla Coruja espiando com óculos redondos amarelos',
  },
  heart: {
    src: '/assets/karla/karla-heart.png',
    alt: 'Karla Coruja abraçando coração amarelo com carinho',
  },
  shield: {
    src: '/assets/karla/karla-shield.png',
    alt: 'Karla Coruja segurando escudo verde de segurança',
  },
  explorer: {
    src: '/assets/karla/karla-nature.png',
    alt: 'Karla Coruja Exploradora do Bem Viver e Natureza',
  },
  nature: {
    src: '/assets/karla/karla-nature.png',
    alt: 'Karla Coruja com folhinhas da natureza e ar livre',
  },
  support: {
    src: '/assets/karla/karla-support.png',
    alt: 'Karla Coruja com headset pronta para ajudar',
  },
  hero: {
    src: '/assets/karla/karla-hero.png',
    alt: 'Karla Coruja Protetora oficial da família',
  },
  'app-icon': {
    src: '/assets/karla/karla-app-icon.png',
    alt: 'Ícone oficial Katch com a Karla piscando',
  },
};

export const KarlaMascot: React.FC<KarlaMascotProps> = ({
  variant = 'welcome',
  className = '',
  size = 140,
  animate = true,
  onClick,
  alt,
}) => {
  const dimension = typeof size === 'number' ? `${size}px` : size;
  const config = VARIANT_ASSETS[variant] || VARIANT_ASSETS.welcome;

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={`inline-flex items-center justify-center select-none relative ${
        onClick
          ? 'cursor-pointer tap-effect hover:scale-105 active:scale-95 transition-transform duration-200'
          : ''
      } ${animate ? 'transition-all duration-300' : ''} ${className}`}
      style={{ width: dimension, height: dimension }}
      aria-label={alt || config.alt}
    >
      <img
        src={config.src}
        alt={alt || config.alt}
        className="w-full h-full object-contain pointer-events-none drop-shadow-sm filter"
        loading="eager"
      />
    </div>
  );
};

export default KarlaMascot;
