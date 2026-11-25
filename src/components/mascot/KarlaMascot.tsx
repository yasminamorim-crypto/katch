import React from 'react';

export type KarlaVariant = 'welcome' | 'peeking' | 'heart' | 'shield' | 'explorer';

interface KarlaMascotProps {
  variant?: KarlaVariant;
  className?: string;
  size?: number | string;
  animate?: boolean;
  onClick?: () => void;
}

export const KarlaMascot: React.FC<KarlaMascotProps> = ({
  variant = 'welcome',
  className = '',
  size = 140,
  animate = true,
  onClick,
}) => {
  const dimension = typeof size === 'number' ? `${size}px` : size;

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={`inline-flex items-center justify-center select-none ${
        onClick ? 'cursor-pointer tap-effect hover:scale-105 active:scale-95 transition-transform duration-200' : ''
      } ${animate ? 'transition-transform duration-300' : ''} ${className}`}
      style={{ width: dimension, height: dimension }}
      aria-label={`Karla Coruja - ${variant}`}
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="karlaBodyGrad" x1="100" y1="30" x2="100" y2="180" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8A5A36" />
            <stop offset="1" stopColor="#5D3A20" />
          </linearGradient>

          <linearGradient id="karlaBellyGrad" x1="100" y1="90" x2="100" y2="175" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFF9F0" />
            <stop offset="1" stopColor="#F6E7D2" />
          </linearGradient>

          <linearGradient id="karlaGoldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#FFD152" />
            <stop offset="1" stopColor="#E5A017" />
          </linearGradient>

          <linearGradient id="karlaForestGrad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#257E4E" />
            <stop offset="1" stopColor="#14462B" />
          </linearGradient>

          <linearGradient id="karlaShieldGrad" x1="100" y1="90" x2="150" y2="180" gradientUnits="userSpaceOnUse">
            <stop stopColor="#257E4E" />
            <stop offset="1" stopColor="#14462B" />
          </linearGradient>

          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* ============================================================== */}
        {/* VARIANT 1: WELCOME / ATENTA (Monitorando, com celular/olhos atentos) */}
        {/* ============================================================== */}
        {variant === 'welcome' && (
          <g>
            {/* Feathers / Ear Tufts */}
            <path d="M55 45 C40 20 30 55 46 68 Z" fill="#6A4225" />
            <path d="M145 45 C160 20 170 55 154 68 Z" fill="#6A4225" />

            {/* Little Feet */}
            <ellipse cx="80" cy="180" rx="12" ry="7" fill="#F5B82E" />
            <ellipse cx="120" cy="180" rx="12" ry="7" fill="#F5B82E" />

            {/* Main Body */}
            <path
              d="M52 82 C52 46 72 32 100 32 C128 32 148 46 148 82 C148 135 142 176 100 176 C58 176 52 135 52 82 Z"
              fill="url(#karlaBodyGrad)"
            />

            {/* Cream Belly */}
            <ellipse cx="100" cy="128" rx="35" ry="42" fill="url(#karlaBellyGrad)" />

            {/* Belly Feather Chevrons */}
            <path d="M92 112 Q100 118 108 112" stroke="#D7BA9A" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M88 126 Q100 133 112 126" stroke="#D7BA9A" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M92 140 Q100 146 108 140" stroke="#D7BA9A" strokeWidth="3" strokeLinecap="round" fill="none" />

            {/* Big Eyes */}
            <circle cx="78" cy="74" r="19" fill="#FFFFFF" />
            <circle cx="122" cy="74" r="19" fill="#FFFFFF" />

            {/* Iris / Pupils */}
            <circle cx="82" cy="74" r="10" fill="#2C1D13" />
            <circle cx="126" cy="74" r="10" fill="#2C1D13" />

            {/* Eye Highlights */}
            <circle cx="79" cy="70" r="3.5" fill="#FFFFFF" />
            <circle cx="85" cy="76" r="1.5" fill="#FFFFFF" />
            <circle cx="123" cy="70" r="3.5" fill="#FFFFFF" />
            <circle cx="129" cy="76" r="1.5" fill="#FFFFFF" />

            {/* Round Gold Glasses */}
            <circle cx="78" cy="74" r="21" stroke="#F5B82E" strokeWidth="5.5" fill="none" />
            <circle cx="122" cy="74" r="21" stroke="#F5B82E" strokeWidth="5.5" fill="none" />
            <path d="M99 74 Q100 70 101 74" stroke="#F5B82E" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M57 73 L48 76" stroke="#F5B82E" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M143 73 L152 76" stroke="#F5B82E" strokeWidth="4.5" strokeLinecap="round" />

            {/* Cheeks blush */}
            <ellipse cx="61" cy="91" rx="8" ry="4.5" fill="#FF8D7A" opacity="0.45" />
            <ellipse cx="139" cy="91" rx="8" ry="4.5" fill="#FF8D7A" opacity="0.45" />

            {/* Cute Yellow Beak */}
            <polygon points="100,82 92,93 108,93" fill="#E5A017" />
            <polygon points="100,83 94,92 106,92" fill="#FFD152" />

            {/* Left Wing (holding mobile phone with checkmark) */}
            <g transform="translate(18, 92)">
              <path d="M38 12 C30 25 28 45 42 55" stroke="#6A4225" strokeWidth="16" strokeLinecap="round" />
              <rect x="18" y="14" width="22" height="36" rx="5" fill="#2A3B4C" />
              <rect x="20" y="17" width="18" height="30" rx="3" fill="#E8F5ED" />
              <circle cx="29" cy="30" r="6" fill="#1B5E3A" />
              <path d="M26 30 L28 32 L32 27" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <ellipse cx="26" cy="46" rx="5" ry="4" fill="#8A5A36" />
              <ellipse cx="33" cy="46" rx="5" ry="4" fill="#8A5A36" />
            </g>

            {/* Right Wing (Waving happily) */}
            <g transform="translate(138, 90)">
              <path d="M10 28 C26 22 36 6 38 -6 C36 -8 30 -6 24 2 C16 10 12 18 4 22" fill="#784B29" />
              <circle cx="38" cy="-12" r="3" fill="#F5B82E" />
            </g>

            {/* Shiny Gold Star on Head */}
            <g transform="translate(100, 22) scale(0.95)">
              <polygon
                points="0,-16 4.5,-5 16,-4 7.5,4 10.5,15 0,9 -10.5,15 -7.5,4 -16,-4 -4.5,-5"
                fill="url(#karlaGoldGrad)"
              />
              <circle cx="0" cy="0" r="3" fill="#FFFBE6" opacity="0.8" />
            </g>
          </g>
        )}

        {/* ============================================================== */}
        {/* VARIANT 2: EXPLORER / BEM VIVER (Com chapéu de exploradora e folhinha) */}
        {/* ============================================================== */}
        {variant === 'explorer' && (
          <g>
            {/* Little Feet */}
            <ellipse cx="80" cy="180" rx="12" ry="7" fill="#F5B82E" />
            <ellipse cx="120" cy="180" rx="12" ry="7" fill="#F5B82E" />

            {/* Body */}
            <path
              d="M52 82 C52 46 72 32 100 32 C128 32 148 46 148 82 C148 135 142 176 100 176 C58 176 52 135 52 82 Z"
              fill="url(#karlaBodyGrad)"
            />

            {/* Explorer Safari Vest / Harness in Sage Green */}
            <path
              d="M56 100 C56 125 64 165 100 165 C136 165 144 125 144 100 L136 94 C132 120 120 148 100 148 C80 148 68 120 64 94 Z"
              fill="url(#karlaForestGrad)"
              opacity="0.9"
            />
            {/* Little compass badge on chest */}
            <circle cx="100" cy="132" r="8" fill="#F5B82E" />
            <circle cx="100" cy="132" r="6" fill="#FFFFFF" />
            <polygon points="100,128 102,132 100,136 98,132" fill="#1B5E3A" />

            {/* Cream Belly */}
            <ellipse cx="100" cy="124" rx="26" ry="32" fill="url(#karlaBellyGrad)" />

            {/* Eyes - Curious, wide and sparkling */}
            <circle cx="78" cy="76" r="19" fill="#FFFFFF" />
            <circle cx="122" cy="76" r="19" fill="#FFFFFF" />
            <circle cx="80" cy="76" r="11" fill="#2C1D13" />
            <circle cx="120" cy="76" r="11" fill="#2C1D13" />
            <circle cx="77" cy="72" r="4" fill="#FFFFFF" />
            <circle cx="117" cy="72" r="4" fill="#FFFFFF" />
            <circle cx="83" cy="78" r="1.5" fill="#FFFFFF" />
            <circle cx="123" cy="78" r="1.5" fill="#FFFFFF" />

            {/* Round Gold Glasses */}
            <circle cx="78" cy="76" r="21" stroke="#F5B82E" strokeWidth="5.5" fill="none" />
            <circle cx="122" cy="76" r="21" stroke="#F5B82E" strokeWidth="5.5" fill="none" />
            <path d="M99 76 Q100 72 101 76" stroke="#F5B82E" strokeWidth="5.5" strokeLinecap="round" />

            {/* Beak */}
            <polygon points="100,85 92,96 108,96" fill="#E5A017" />
            <polygon points="100,86 94,95 106,95" fill="#FFD152" />

            {/* Blush */}
            <ellipse cx="61" cy="94" rx="7" ry="4" fill="#FF8D7A" opacity="0.4" />
            <ellipse cx="139" cy="94" rx="7" ry="4" fill="#FF8D7A" opacity="0.4" />

            {/* Right Wing holding a Fresh Green Leaf / Plant Sprout */}
            <g transform="translate(136, 88)">
              <path d="M8 20 C22 18 32 4 34 -6" stroke="#6A4225" strokeWidth="12" strokeLinecap="round" />
              {/* Green Sprout in Wing */}
              <path d="M30 -8 Q38 -22 34 -28 Q22 -26 28 -10" fill="#2FB26E" />
              <path d="M32 -10 Q46 -12 48 -22 Q38 -20 32 -10" fill="#1B5E3A" />
              <path d="M30 -6 L33 -26" stroke="#14462B" strokeWidth="1.5" />
            </g>

            {/* Left Wing pointing towards Nature */}
            <g transform="translate(24, 94)">
              <path d="M34 16 C22 28 8 36 -2 30" stroke="#6A4225" strokeWidth="12" strokeLinecap="round" />
            </g>

            {/* Explorer Safari Hat on Head */}
            <g transform="translate(100, 36)">
              {/* Hat Brim */}
              <ellipse cx="0" cy="2" rx="46" ry="12" fill="#D2B48C" stroke="#B8976C" strokeWidth="2" />
              {/* Hat Crown */}
              <path
                d="M-28 2 C-26 -20 -18 -32 0 -32 C18 -32 26 -20 28 2 Z"
                fill="#DEB887"
                stroke="#B8976C"
                strokeWidth="2"
              />
              {/* Hat Green Ribbon */}
              <path d="M-28 0 C-20 -6 20 -6 28 0" stroke="#1B5E3A" strokeWidth="5" strokeLinecap="round" />
              {/* Star on the Hat front */}
              <g transform="translate(0, -14) scale(0.65)">
                <polygon
                  points="0,-16 4.5,-5 16,-4 7.5,4 10.5,15 0,9 -10.5,15 -7.5,4 -16,-4 -4.5,-5"
                  fill="url(#karlaGoldGrad)"
                />
              </g>
            </g>
          </g>
        )}

        {/* ============================================================== */}
        {/* VARIANT 3: HEART / ORGULHOSA (Abraçando o coração amarelo)    */}
        {/* ============================================================== */}
        {variant === 'heart' && (
          <g>
            <path d="M55 45 C40 20 30 55 46 68 Z" fill="#6A4225" />
            <path d="M145 45 C160 20 170 55 154 68 Z" fill="#6A4225" />
            <ellipse cx="80" cy="180" rx="12" ry="7" fill="#F5B82E" />
            <ellipse cx="120" cy="180" rx="12" ry="7" fill="#F5B82E" />

            <path
              d="M52 82 C52 46 72 32 100 32 C128 32 148 46 148 82 C148 135 142 176 100 176 C58 176 52 135 52 82 Z"
              fill="url(#karlaBodyGrad)"
            />

            {/* Happy Closed Smiling Eyes */}
            <path d="M66 76 Q78 86 90 76" stroke="#2C1D13" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M110 76 Q122 86 134 76" stroke="#2C1D13" strokeWidth="4.5" strokeLinecap="round" fill="none" />

            {/* Round Gold Glasses */}
            <circle cx="78" cy="74" r="21" stroke="#F5B82E" strokeWidth="5.5" fill="none" />
            <circle cx="122" cy="74" r="21" stroke="#F5B82E" strokeWidth="5.5" fill="none" />
            <path d="M99 74 Q100 70 101 74" stroke="#F5B82E" strokeWidth="5.5" strokeLinecap="round" />

            <ellipse cx="60" cy="88" rx="8" ry="4.5" fill="#FF8D7A" opacity="0.5" />
            <ellipse cx="140" cy="88" rx="8" ry="4.5" fill="#FF8D7A" opacity="0.5" />
            <polygon points="100,80 93,90 107,90" fill="#FFD152" />

            {/* Big Glowing Golden Heart Being Hugged */}
            <g transform="translate(100, 138) scale(1.15)">
              <path
                d="M0 -18 C-16 -38 -44 -16 -44 10 C-44 32 -18 48 0 62 C18 48 44 32 44 10 C44 -16 16 -38 0 -18 Z"
                fill="url(#karlaGoldGrad)"
                filter="url(#softGlow)"
              />
              <path
                d="M0 -18 C-16 -38 -44 -16 -44 10 C-44 32 -18 48 0 62 C18 48 44 32 44 10 C44 -16 16 -38 0 -18 Z"
                fill="url(#karlaGoldGrad)"
              />
              <path d="M-28 6 C-30 -8 -20 -20 -10 -22" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.75" />
            </g>

            <path
              d="M48 106 C52 136 76 156 88 152 C94 150 90 134 82 126 C72 116 62 104 48 106 Z"
              fill="#784B29"
            />
            <path
              d="M152 106 C148 136 124 156 112 152 C106 150 110 134 118 126 C128 116 138 104 152 106 Z"
              fill="#784B29"
            />

            {/* Star on Head */}
            <g transform="translate(100, 22) scale(0.95)">
              <polygon
                points="0,-16 4.5,-5 16,-4 7.5,4 10.5,15 0,9 -10.5,15 -7.5,4 -16,-4 -4.5,-5"
                fill="url(#karlaGoldGrad)"
              />
              <circle cx="0" cy="0" r="3" fill="#FFFBE6" opacity="0.8" />
            </g>
          </g>
        )}

        {/* ============================================================== */}
        {/* VARIANT 4: SHIELD / PROTETORA (Com escudo verde de proteção)   */}
        {/* ============================================================== */}
        {variant === 'shield' && (
          <g>
            <path d="M55 45 C40 20 30 55 46 68 Z" fill="#6A4225" />
            <path d="M145 45 C160 20 170 55 154 68 Z" fill="#6A4225" />
            <ellipse cx="80" cy="180" rx="12" ry="7" fill="#F5B82E" />
            <ellipse cx="120" cy="180" rx="12" ry="7" fill="#F5B82E" />

            <path
              d="M52 82 C52 46 72 32 100 32 C128 32 148 46 148 82 C148 135 142 176 100 176 C58 176 52 135 52 82 Z"
              fill="url(#karlaBodyGrad)"
            />

            <circle cx="78" cy="74" r="19" fill="#FFFFFF" />
            <circle cx="122" cy="74" r="19" fill="#FFFFFF" />
            <circle cx="82" cy="74" r="10" fill="#2C1D13" />
            <circle cx="122" cy="74" r="10" fill="#2C1D13" />
            <circle cx="80" cy="70" r="3.5" fill="#FFFFFF" />
            <circle cx="120" cy="70" r="3.5" fill="#FFFFFF" />

            <circle cx="78" cy="74" r="21" stroke="#F5B82E" strokeWidth="5.5" fill="none" />
            <circle cx="122" cy="74" r="21" stroke="#F5B82E" strokeWidth="5.5" fill="none" />
            <path d="M99 74 Q100 70 101 74" stroke="#F5B82E" strokeWidth="5.5" strokeLinecap="round" />

            <polygon points="100,82 92,93 108,93" fill="#E5A017" />
            <polygon points="100,83 94,92 106,92" fill="#FFD152" />

            {/* Left Wing on Hip */}
            <path d="M52 108 C34 118 36 142 54 148" stroke="#6A4225" strokeWidth="14" strokeLinecap="round" />

            {/* Green Protection Shield in Front */}
            <g transform="translate(112, 100)">
              <path
                d="M20 0 L55 0 C55 0 60 40 45 68 C35 84 20 96 20 96 C20 96 5 84 -5 68 C-20 40 -15 0 -15 0 L20 0 Z"
                fill="url(#karlaShieldGrad)"
                stroke="#F5B82E"
                strokeWidth="4"
              />
              <path
                d="M20 8 L47 8 C47 8 51 38 39 60 C30 73 20 82 20 82 C20 82 10 73 1 60 C-11 38 -7 8 -7 8 L20 8 Z"
                stroke="#2FB26E"
                strokeWidth="1.5"
                fill="none"
                opacity="0.6"
              />
              <path
                d="M10 44 L17 52 L32 32"
                stroke="#FFFFFF"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            <ellipse cx="106" cy="138" rx="8" ry="12" fill="#8A5A36" transform="rotate(-20 106 138)" />

            <g transform="translate(100, 22) scale(0.95)">
              <polygon
                points="0,-16 4.5,-5 16,-4 7.5,4 10.5,15 0,9 -10.5,15 -7.5,4 -16,-4 -4.5,-5"
                fill="url(#karlaGoldGrad)"
              />
              <circle cx="0" cy="0" r="3" fill="#FFFBE6" opacity="0.8" />
            </g>
          </g>
        )}

        {/* ============================================================== */}
        {/* VARIANT 5: PEEKING (Espiando curiosa com olhinhos atentos)     */}
        {/* ============================================================== */}
        {variant === 'peeking' && (
          <g>
            <rect x="10" y="135" width="180" height="60" rx="14" fill="#EADBC8" />
            <line x1="12" y1="135" x2="188" y2="135" stroke="#D1BEA8" strokeWidth="3" />

            <path d="M58 46 C42 24 35 56 48 70 Z" fill="#6A4225" />
            <path d="M142 46 C158 24 165 56 152 70 Z" fill="#6A4225" />

            <path
              d="M50 135 C48 90 65 42 100 42 C135 42 152 90 150 135 Z"
              fill="url(#karlaBodyGrad)"
            />

            <circle cx="76" cy="90" r="23" fill="#FFFFFF" />
            <circle cx="124" cy="90" r="23" fill="#FFFFFF" />
            <circle cx="76" cy="86" r="13" fill="#2C1D13" />
            <circle cx="124" cy="86" r="13" fill="#2C1D13" />
            <circle cx="72" cy="81" r="5" fill="#FFFFFF" />
            <circle cx="79" cy="89" r="2" fill="#FFFFFF" />
            <circle cx="120" cy="81" r="5" fill="#FFFFFF" />
            <circle cx="127" cy="89" r="2" fill="#FFFFFF" />

            <circle cx="76" cy="90" r="25" stroke="#F5B82E" strokeWidth="6" fill="none" />
            <circle cx="124" cy="90" r="25" stroke="#F5B82E" strokeWidth="6" fill="none" />
            <path d="M101 90 Q100 85 99 90" stroke="#F5B82E" strokeWidth="6" strokeLinecap="round" />

            <polygon points="100,102 91,116 109,116" fill="#E5A017" />
            <polygon points="100,104 93,114 107,114" fill="#FFD152" />

            <ellipse cx="58" cy="136" rx="14" ry="9" fill="#784B29" />
            <ellipse cx="68" cy="138" rx="8" ry="6" fill="#8A5A36" />
            <ellipse cx="142" cy="136" rx="14" ry="9" fill="#784B29" />
            <ellipse cx="132" cy="138" rx="8" ry="6" fill="#8A5A36" />

            <g transform="translate(100, 26) scale(0.95)">
              <polygon
                points="0,-16 4.5,-5 16,-4 7.5,4 10.5,15 0,9 -10.5,15 -7.5,4 -16,-4 -4.5,-5"
                fill="url(#karlaGoldGrad)"
              />
              <circle cx="0" cy="0" r="3" fill="#FFFBE6" opacity="0.8" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

export default KarlaMascot;
