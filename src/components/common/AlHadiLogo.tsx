import React, { useState, useEffect } from 'react';

interface AlHadiLogoProps {
  variant?: 'light' | 'dark' | 'white';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
  customLogoUrl?: string;
}

export const AlHadiLogo: React.FC<AlHadiLogoProps> = ({
  variant = 'light',
  size = 'md',
  showTagline = true,
  className = '',
  customLogoUrl
}) => {
  const [logoSrc, setLogoSrc] = useState<string | null>(customLogoUrl || null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('alhadi_custom_logo');
      if (stored) {
        setLogoSrc(stored);
      }
    } catch (e) {
      // Ignore localStorage error
    }
  }, []);

  const heightClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14'
  };

  const isDark = variant === 'dark' || variant === 'white';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {logoSrc ? (
        <img
          src={logoSrc}
          alt="Al Hadi Quran Academy"
          className={`${heightClasses[size]} w-auto object-contain rounded-lg`}
        />
      ) : (
        <div className="flex items-center gap-2">
          {/* Exact Hadi Brand Logo Vector Representation */}
          <svg
            viewBox="0 0 460 260"
            className={`${heightClasses[size]} w-auto aspect-[460/260] shrink-0 drop-shadow-xs`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Upper Line / Top Crown Arch (Upar Line) */}
            <path 
              d="M 45 28 C 140 10 320 10 435 28 C 360 16 120 16 45 28 Z" 
              fill={variant === 'white' ? '#4ADE80' : '#007D53'} 
            />

            {/* Green Arc over 'a' */}
            <path 
              d="M 165 84 C 180 42 246 42 261 84 C 243 62 231 52 213 52 C 195 52 183 62 165 84 Z" 
              fill={variant === 'white' ? '#4ADE80' : '#007D53'} 
            />

            {/* Letter 'h' */}
            <path 
              d="M 40 40 H 70 V 132 C 81 121 95 115 112 115 C 138 115 148 130 148 155 V 220 H 118 V 162 C 118 145 111 138 98 138 C 85 138 70 148 70 166 V 220 H 40 Z" 
              fill={variant === 'white' ? '#FFFFFF' : variant === 'dark' ? '#38BDF8' : '#005CA9'} 
            />

            {/* Letter 'a' */}
            <path 
              d="M 210 115 C 178 115 158 138 158 168 C 158 198 178 221 210 221 C 224 221 237 214 244 204 V 220 H 270 V 118 H 244 V 132 C 237 122 224 115 210 115 Z M 214 140 C 231 140 244 153 244 168 C 244 183 231 196 214 196 C 197 196 186 183 186 168 C 186 153 197 140 214 140 Z" 
              fill={variant === 'white' ? '#FFFFFF' : variant === 'dark' ? '#38BDF8' : '#005CA9'} 
            />

            {/* Letter 'd' */}
            <path 
              d="M 330 115 C 298 115 278 138 278 168 C 278 198 298 221 330 221 C 344 221 357 214 364 204 V 220 H 390 V 40 H 360 V 132 C 353 122 344 115 330 115 Z M 334 140 C 351 140 364 153 364 168 C 364 183 351 196 334 196 C 317 196 306 183 306 168 C 306 153 317 140 334 140 Z" 
              fill={variant === 'white' ? '#FFFFFF' : variant === 'dark' ? '#38BDF8' : '#005CA9'} 
            />

            {/* Letter 'i' stem */}
            <path 
              d="M 405 118 H 435 V 220 H 405 Z" 
              fill={variant === 'white' ? '#FFFFFF' : variant === 'dark' ? '#38BDF8' : '#005CA9'} 
            />

            {/* Letter 'i' Green Dot */}
            <circle 
              cx="420" 
              cy="72" 
              r="16.5" 
              fill={variant === 'white' ? '#4ADE80' : '#007D53'} 
            />
          </svg>

          {/* Subtitle / Academy Text */}
          {showTagline && (
            <div className="flex flex-col justify-center border-l-2 pl-2.5 border-emerald-300/60 leading-tight">
              <span
                className={`font-serif-heading font-black tracking-tight text-xs sm:text-sm uppercase ${
                  isDark ? 'text-white' : 'text-[#0E2145]'
                }`}
              >
                AL HADI
              </span>
              <span
                className={`text-[9px] sm:text-[10px] font-bold tracking-wider uppercase ${
                  isDark ? 'text-emerald-300' : 'text-[#086A47]'
                }`}
              >
                Quran Academy
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};


