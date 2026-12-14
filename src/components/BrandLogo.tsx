import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  subtitle?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  subtitle = 'Auto-Deploy Platform',
}) => {
  const isDarkBg = variant === 'dark';

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Custom Luxury Emblem SVG */}
      <div className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 via-gold-500 to-amber-700 p-[1.5px] shadow-md shadow-black/20">
        <div
          className={`w-full h-full rounded-[10px] flex items-center justify-center ${
            isDarkBg ? 'bg-emerald-950' : 'bg-stone-900'
          }`}
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="goldLogoGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="50%" stopColor="#D4A853" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>
            {/* Outer diamond/crest frame */}
            <rect
              x="5"
              y="7"
              width="22"
              height="18"
              rx="3"
              stroke="url(#goldLogoGrad)"
              strokeWidth="1.75"
            />
            {/* Envelope flap */}
            <path
              d="M6.5 9L16 16.5L25.5 9"
              stroke="url(#goldLogoGrad)"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Wax seal / heart accent */}
            <circle cx="16" cy="17" r="3" fill="url(#goldLogoGrad)" />
          </svg>
        </div>
      </div>

      {/* Brand Typography */}
      <div className="leading-tight">
        <div className="flex items-baseline gap-0.5">
          <span
            className={`font-serif font-bold text-lg tracking-tight ${
              isDarkBg ? 'text-white' : 'text-stone-900'
            }`}
          >
            Go
          </span>
          <span className="font-serif font-bold text-lg tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-amber-500">
            Undangan
          </span>
        </div>
        {subtitle && (
          <span
            className={`text-[10px] block -mt-0.5 font-medium tracking-wide ${
              isDarkBg ? 'text-emerald-300/80' : 'text-stone-500'
            }`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};
