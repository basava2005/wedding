import React from 'react';
import { motion } from 'framer-motion';
import { MemoryIconType, TemplateTheme } from '../../types/invitation';

interface VectorProps {
  theme: TemplateTheme;
}

export const GaneshSanctuaryVector: React.FC<VectorProps> = ({ theme }) => {
  const accent = theme.accent;
  const soft = theme.accentSoft;

  return (
    <div className="relative flex flex-col items-center justify-center py-2">
      {/* Subtle Double-Hairline Sacred Mandala Halo */}
      <motion.svg
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 64, ease: 'linear' }}
        width="176"
        height="176"
        viewBox="0 0 176 176"
        className="opacity-35 pointer-events-none"
        aria-hidden="true"
      >
        <circle cx="88" cy="88" r="82" stroke={accent} strokeWidth="0.7" strokeDasharray="2 4" fill="none" />
        <circle cx="88" cy="88" r="72" stroke={accent} strokeWidth="0.6" fill="none" />
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 360) / 24;
          return (
            <line
              key={i}
              x1="88"
              y1="6"
              x2="88"
              y2="13"
              stroke={accent}
              strokeWidth="0.8"
              transform={`rotate(${angle} 88 88)`}
            />
          );
        })}
      </motion.svg>

      {/* Fine-Line Gold-Foil Engraved Lord Ganesha Crest */}
      <motion.svg
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.25, 1, 0.3, 1] }}
        width="124"
        height="132"
        viewBox="0 0 160 170"
        fill="none"
        className="absolute"
      >
        <defs>
          <linearGradient id="ganeshFoil" x1="20" y1="15" x2="140" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9c6c20" />
            <stop offset="50%" stopColor={accent} />
            <stop offset="100%" stopColor="#855714" />
          </linearGradient>
        </defs>

        <circle cx="80" cy="82" r="50" fill={soft} fillOpacity="0.45" />

        {/* Mukut Crown */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, ease: 'easeInOut' }}
          d="M62 47 L67 30 L74 38 L80 18 L86 38 L93 30 L98 47"
          stroke="url(#ganeshFoil)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="80" cy="14" r="2" fill={accent} />

        {/* Stylized Fine-Line Ears */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.12 }}
          d="M58 55 C40 46 33 66 40 80 C45 90 54 85 58 76"
          stroke="url(#ganeshFoil)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.12 }}
          d="M102 55 C120 46 127 66 120 80 C115 90 106 85 102 76"
          stroke="url(#ganeshFoil)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Forehead & Tilak */}
        <path d="M60 52 C64 42 96 42 100 52" stroke="url(#ganeshFoil)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M80 46 V54" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="80" cy="57" r="1.6" fill={accent} />

        {/* Serene Eyes */}
        <path d="M66 62 Q71 59.5 75 63" stroke="url(#ganeshFoil)" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M85 63 Q89 59.5 94 62" stroke="url(#ganeshFoil)" strokeWidth="1.4" strokeLinecap="round" />

        {/* Graceful Curved Trunk */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.35, delay: 0.2 }}
          d="M74 68 C74 84 70 96 77 103 C83 109 92 106 93 100 C94 95 89 93 86 96"
          stroke="url(#ganeshFoil)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M65 77 L60 82" stroke="url(#ganeshFoil)" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M95 77 L102 84" stroke="url(#ganeshFoil)" strokeWidth="1.4" strokeLinecap="round" />

        {/* Seated Posture & Lotus Base */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          d="M57 90 C48 104 52 122 80 124 C108 122 112 104 103 90"
          stroke="url(#ganeshFoil)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M44 134 Q62 126 80 134 Q98 126 116 134 Q100 144 80 144 Q60 144 44 134 Z"
          stroke="url(#ganeshFoil)"
          strokeWidth="1.3"
          fill={soft}
          fillOpacity="0.4"
        />
      </motion.svg>
    </div>
  );
};

export const BrideGroomVector: React.FC<VectorProps> = ({ theme }) => {
  const accent = theme.accent;
  const soft = theme.accentSoft;
  const text = theme.textPrimary;

  return (
    <div className="relative flex items-center justify-center my-2">
      <svg width="260" height="205" viewBox="0 0 290 225" fill="none" className="overflow-visible">
        <motion.circle
          cx="145"
          cy="112"
          r="90"
          stroke={accent}
          strokeWidth="0.8"
          strokeDasharray="3 5"
          fill={soft}
          fillOpacity="0.45"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 58, ease: 'linear' }}
          style={{ transformOrigin: '145px 112px' }}
        />

        {/* GROOM */}
        <motion.g
          animate={{ y: [0, -1.5, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
        >
          <path
            d="M84 54 C84 36 116 36 116 54 C112 58 88 58 84 54 Z"
            fill={soft}
            stroke={accent}
            strokeWidth="1.5"
          />
          <path d="M108 39 Q114 23 122 25 Q116 33 110 40" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="100" cy="64" r="10.5" stroke={text} strokeWidth="1.4" fill={theme.bgSecondary} />
          <path
            d="M78 88 C78 78 122 78 122 88 L128 168 C128 174 72 174 72 168 Z"
            fill={soft}
            stroke={accent}
            strokeWidth="1.6"
          />
          <path d="M84 82 Q98 118 118 136" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M118 100 Q134 112 142 108" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M86 172 V200 M114 172 V200" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </motion.g>

        {/* BRIDE */}
        <motion.g
          animate={{ y: [0, -1.5, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.5 }}
        >
          <path
            d="M192 48 C218 56 232 98 228 154 C216 144 206 122 198 92"
            fill={soft}
            stroke={accent}
            strokeWidth="1.4"
          />
          <circle cx="185" cy="66" r="10" stroke={text} strokeWidth="1.4" fill={theme.bgSecondary} />
          <path
            d="M172 86 C176 79 196 79 200 86 L202 106 L168 106 Z"
            fill={soft}
            stroke={accent}
            strokeWidth="1.5"
          />
          <path
            d="M168 106 L202 106 L220 196 C198 204 166 204 148 196 Z"
            fill={soft}
            stroke={accent}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M168 98 Q154 112 142 108" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </motion.g>
      </svg>
    </div>
  );
};

export const MemoryIllustrationVector: React.FC<{
  type: MemoryIconType;
  accent: string;
  soft: string;
}> = ({ type, accent, soft }) => {
  if (type === 'coffee') {
    return (
      <svg width="48" height="48" viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="25" fill={soft} stroke={accent} strokeWidth="1" />
        <path d="M22 17 C20 14 24 12 22 9 M30 17 C28 14 32 12 30 9" stroke={accent} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M18 22 H36 V32 C36 37 32 40 27 40 C22 40 18 37 18 32 Z" stroke={accent} strokeWidth="1.4" />
        <path d="M36 25 H39 C41 25 42 27 42 29 C42 31 40 32 36 32" stroke={accent} strokeWidth="1.3" />
      </svg>
    );
  }

  if (type === 'roadtrip') {
    return (
      <svg width="48" height="48" viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="25" fill={soft} stroke={accent} strokeWidth="1" />
        <path d="M12 35 L21 22 L28 30 L35 20 L44 35" stroke={accent} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M13 40 Q28 34 43 40" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="48" height="48" viewBox="0 0 56 56" fill="none">
      <circle cx="28" cy="28" r="25" fill={soft} stroke={accent} strokeWidth="1" />
      <circle cx="23" cy="29" r="7.5" stroke={accent} strokeWidth="1.4" />
      <circle cx="33" cy="29" r="7.5" stroke={accent} strokeWidth="1.4" />
    </svg>
  );
};
