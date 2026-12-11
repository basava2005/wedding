import React from 'react';
import { motion } from 'framer-motion';
import { TemplateTheme } from '../../types/invitation';

interface SilkClothOpenerProps {
  theme: TemplateTheme;
  coupleNames: string;
  blessingLine: string;
  guestName?: string;
  tapLabel?: string;
  isOpening: boolean;
  onTrigger: () => void;
}

export const SilkClothOpener: React.FC<SilkClothOpenerProps> = ({
  theme,
  coupleNames,
  blessingLine,
  guestName,
  tapLabel = 'Tap to Open',
  isOpening,
  onTrigger,
}) => {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Stationary Razor-Sharp Floral Arch & Marble Floor Frame (Walk-through zoom on open) */}
      <motion.div
        onClick={onTrigger}
        animate={
          isOpening
            ? { scale: 1.18, opacity: 0 }
            : { scale: 1, opacity: 1 }
        }
        transition={{ duration: 1.35, ease: [0.25, 1, 0.3, 1] }}
        style={{
          backgroundImage: 'url(/assets/curtain-floral-drape.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        className="absolute inset-0 cursor-pointer"
      />

      {/* Inner Sheer Chiffon Cloth Veil Panels (Softly shaded folds inside the arch — zero hard stripes) */}
      <div
        onClick={onTrigger}
        className="pointer-events-none absolute inset-y-[14%] inset-x-[22%] flex overflow-hidden"
      >
        {/* Left Inner Sheer Chiffon Panel */}
        <motion.div
          animate={
            isOpening
              ? {
                  x: '-88%',
                  scaleX: 0.18,
                  skewY: -3,
                  opacity: 0,
                }
              : {
                  x: ['0%', '1.5%', '0%'],
                  skewX: [0, 1.2, 0],
                  opacity: 0.78,
                }
          }
          transition={
            isOpening
              ? { duration: 1.25, ease: [0.25, 1, 0.3, 1] }
              : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{
            transformOrigin: 'left top',
            background:
              'linear-gradient(90deg, rgba(246,238,224,0.88) 0%, rgba(255,252,247,0.68) 28%, rgba(232,218,196,0.78) 54%, rgba(255,251,244,0.62) 80%, rgba(242,231,212,0.85) 100%)',
            backdropFilter: 'blur(4px)',
            borderRight: '1px solid rgba(196, 158, 92, 0.45)',
          }}
          className="w-1/2 h-full"
        />

        {/* Right Inner Sheer Chiffon Panel */}
        <motion.div
          animate={
            isOpening
              ? {
                  x: '88%',
                  scaleX: 0.18,
                  skewY: 3,
                  opacity: 0,
                }
              : {
                  x: ['0%', '-1.5%', '0%'],
                  skewX: [0, -1.2, 0],
                  opacity: 0.78,
                }
          }
          transition={
            isOpening
              ? { duration: 1.25, ease: [0.25, 1, 0.3, 1] }
              : { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }
          }
          style={{
            transformOrigin: 'right top',
            background:
              'linear-gradient(270deg, rgba(246,238,224,0.88) 0%, rgba(255,252,247,0.68) 28%, rgba(232,218,196,0.78) 54%, rgba(255,251,244,0.62) 80%, rgba(242,231,212,0.85) 100%)',
            backdropFilter: 'blur(4px)',
            borderLeft: '1px solid rgba(196, 158, 92, 0.45)',
          }}
          className="w-1/2 h-full"
        />
      </div>

      {/* Crisp Typography Positioned Strictly Inside the Clear Center Gap (Never Touches Roses) */}
      <motion.div
        animate={
          isOpening
            ? { opacity: 0, scale: 1.06 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.5 }}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-16 text-center z-20"
        style={{ color: '#462c1c' }}
      >
        <p className="text-[9.5px] uppercase tracking-[0.26em] opacity-80 mb-2">
          {blessingLine}
        </p>

        {guestName && (
          <div className="mb-2.5 px-3 py-0.5 rounded-full text-[10px] uppercase tracking-[0.2em] border border-amber-800/25 bg-white/80 text-stone-800">
            For {guestName}
          </div>
        )}

        <h2 className={`${theme.scriptFontClass} text-[34px] sm:text-[38px] leading-tight mb-5 max-w-[205px]`}>
          {coupleNames}
        </h2>

        <button
          type="button"
          onClick={onTrigger}
          className="pointer-events-auto relative group focus:outline-none cursor-pointer"
          aria-label="Tap to open wedding invitation"
        >
          <span
            className="absolute -inset-1.5 rounded-full animate-pulse-ring"
            style={{ border: '1.5px solid rgba(180, 128, 54, 0.55)' }}
          />
          <div
            className="px-6 py-2.5 rounded-full shadow-lg border border-amber-700/35 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-active:scale-95 backdrop-blur-md"
            style={{
              background:
                'linear-gradient(145deg, rgba(255,252,246,0.94) 0%, rgba(239,225,197,0.94) 100%)',
              color: '#573915',
            }}
          >
            <span className={`${theme.displayFontClass} text-[10.5px] uppercase tracking-[0.24em] font-semibold`}>
              {tapLabel}
            </span>
          </div>
        </button>
      </motion.div>
    </div>
  );
};
