import React from 'react';
import { MotifPattern } from '../../types/invitation';

interface MotifProps {
  motif: MotifPattern;
  accent: string;
}

export const OrnamentalDivider: React.FC<MotifProps> = ({ motif, accent }) => {
  return (
    <div className="flex items-center justify-center gap-3 my-4 opacity-85" aria-hidden="true">
      <span className="h-px w-10 sm:w-14" style={{ background: `linear-gradient(90deg, transparent, ${accent})` }} />
      {motif === 'celestial-stars' ? (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
            stroke={accent}
            strokeWidth="1.4"
            fill={accent}
            fillOpacity="0.22"
          />
        </svg>
      ) : motif === 'botanical-vine' || motif === 'coastal-wave' ? (
        <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
          <path
            d="M2 10C7 4 11 4 14 10C17 16 21 16 26 10"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="14" cy="10" r="2.2" fill={accent} />
        </svg>
      ) : (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <path
            d="M13 2C15 6 18 8 23 13C18 18 15 20 13 24C11 20 8 18 3 13C8 8 11 6 13 2Z"
            stroke={accent}
            strokeWidth="1.3"
            fill={accent}
            fillOpacity="0.18"
          />
          <circle cx="13" cy="13" r="2.4" fill={accent} />
        </svg>
      )}
      <span className="h-px w-10 sm:w-14" style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />
    </div>
  );
};

export const TopArchBackdrop: React.FC<MotifProps> = ({ motif, accent }) => {
  if (motif === 'editorial-frame') {
    return (
      <div
        className="pointer-events-none absolute inset-3 border opacity-30"
        style={{ borderColor: accent }}
        aria-hidden="true"
      />
    );
  }

  if (motif === 'celestial-stars') {
    const stars = [
      { top: '8%', left: '14%', delay: '0s' },
      { top: '14%', left: '82%', delay: '0.6s' },
      { top: '26%', left: '24%', delay: '1.1s' },
      { top: '20%', left: '72%', delay: '1.8s' },
      { top: '34%', left: '88%', delay: '0.4s' },
      { top: '42%', left: '10%', delay: '1.4s' },
    ];
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {stars.map((s, idx) => (
          <span
            key={idx}
            className="absolute w-1.5 h-1.5 rounded-full animate-twinkle"
            style={{ top: s.top, left: s.left, backgroundColor: accent, animationDelay: s.delay }}
          />
        ))}
        <svg
          className="w-full h-44 opacity-25"
          viewBox="0 0 400 180"
          fill="none"
          preserveAspectRatio="none"
        >
          <circle cx="200" cy="16" r="145" stroke={accent} strokeWidth="0.8" strokeDasharray="4 6" />
        </svg>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center overflow-hidden opacity-25" aria-hidden="true">
      <svg width="390" height="190" viewBox="0 0 390 190" fill="none">
        {motif === 'mughal-arch' || motif === 'jaipur-lotus' || motif === 'arabesque' ? (
          <>
            <path
              d="M25 188V92C25 56 80 34 195 10C310 34 365 56 365 92V188"
              stroke={accent}
              strokeWidth="1.5"
            />
            <path
              d="M42 188V98C42 66 90 46 195 24C300 46 348 66 348 98V188"
              stroke={accent}
              strokeWidth="0.9"
              strokeDasharray="3 4"
            />
            <circle cx="195" cy="18" r="4" fill={accent} />
          </>
        ) : (
          <>
            <path
              d="M20 180C20 80 100 18 195 18C290 18 370 80 370 180"
              stroke={accent}
              strokeWidth="1.3"
            />
            <path
              d="M55 75C85 45 120 35 155 45M335 75C305 45 270 35 235 45"
              stroke={accent}
              strokeWidth="1"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </div>
  );
};
