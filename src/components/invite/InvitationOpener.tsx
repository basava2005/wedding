import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { InvitationData, TemplateTheme } from '../../types/invitation';
import { SilkClothOpener } from './SilkClothOpener';

interface InvitationOpenerProps {
  invite: InvitationData;
  theme: TemplateTheme;
  guestName?: string;
  tapLabel?: string;
  isOpen: boolean;
  onBeginOpen?: () => void;
  onOpen: () => void;
}

const ScrollFinialRod: React.FC<{ position: 'top' | 'bottom' }> = ({ position }) => (
  <div className="relative w-full max-w-[348px] mx-auto h-6 flex items-center justify-center select-none pointer-events-none">
    {/* Left Turned Rosewood & Gold Finial Knob */}
    <div
      className="w-5 h-5 rounded-full shrink-0 shadow-md border border-amber-300/60"
      style={{
        background: 'radial-gradient(circle at 30% 30%, #f8df9c, #9f6d24 70%, #5c3a0b 100%)',
      }}
    />
    <div
      className="w-2.5 h-6 rounded-xs shrink-0 border-x border-amber-900/40"
      style={{
        background: 'linear-gradient(180deg, #632418 0%, #3d110a 55%, #7a3122 100%)',
      }}
    />

    {/* Cylindrical Turned Brass & Gold Scroll Shaft */}
    <div
      className="flex-1 h-4 shadow-lg relative overflow-hidden"
      style={{
        background:
          position === 'top'
            ? 'linear-gradient(180deg, #6b4310 0%, #c99742 28%, #fff1be 52%, #b17d28 80%, #533108 100%)'
            : 'linear-gradient(180deg, #533108 0%, #b17d28 20%, #fff1be 48%, #c99742 72%, #6b4310 100%)',
        boxShadow:
          position === 'top'
            ? '0 8px 18px rgba(32, 16, 4, 0.42)'
            : '0 -8px 18px rgba(32, 16, 4, 0.42)',
      }}
    >
      {/* Subtle Etched Rings */}
      <div className="absolute inset-y-0 left-3 w-[2px] bg-amber-950/35" />
      <div className="absolute inset-y-0 right-3 w-[2px] bg-amber-950/35" />
    </div>

    {/* Right Turned Rosewood & Gold Finial Knob */}
    <div
      className="w-2.5 h-6 rounded-xs shrink-0 border-x border-amber-900/40"
      style={{
        background: 'linear-gradient(180deg, #632418 0%, #3d110a 55%, #7a3122 100%)',
      }}
    />
    <div
      className="w-5 h-5 rounded-full shrink-0 shadow-md border border-amber-300/60"
      style={{
        background: 'radial-gradient(circle at 30% 30%, #f8df9c, #9f6d24 70%, #5c3a0b 100%)',
      }}
    />
  </div>
);

const ScallopedPlaqueHalf: React.FC<{
  side: 'left' | 'right';
  label: string;
}> = ({ side, label }) => {
  const isLeft = side === 'left';
  return (
    <div
      className={`relative h-[168px] w-[76px] overflow-hidden select-none pointer-events-none ${
        isLeft ? 'self-end' : 'self-start'
      }`}
    >
      <svg
        width="152"
        height="168"
        viewBox="0 0 152 168"
        fill="none"
        className="absolute top-0 drop-shadow-xl"
        style={{ left: isLeft ? 0 : -76 }}
      >
        <defs>
          <linearGradient id="plaqueCream" x1="0" y1="0" x2="152" y2="168" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fdf9f0" />
            <stop offset="100%" stopColor="#eadcc0" />
          </linearGradient>
          <linearGradient id="plaqueGold" x1="0" y1="0" x2="152" y2="168" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e3c278" />
            <stop offset="50%" stopColor="#9c732d" />
            <stop offset="100%" stopColor="#e7ca85" />
          </linearGradient>
        </defs>
        <path
          d="M76 6 C90 12 96 24 114 26 C126 28 130 42 128 56 C128 68 140 74 146 84 C140 94 128 100 128 112 C130 126 126 140 114 142 C96 144 90 156 76 162 C62 156 56 144 38 142 C26 140 22 126 24 112 C24 100 12 94 6 84 C12 74 24 68 24 56 C22 42 26 28 38 26 C56 24 62 12 76 6 Z"
          fill="url(#plaqueCream)"
          stroke="url(#plaqueGold)"
          strokeWidth="2.5"
        />
        <path
          d="M76 15 C88 21 94 31 108 33 C118 35 121 46 119 58 C119 69 129 74 135 84 C129 94 119 99 119 110 C121 122 118 133 108 135 C94 137 88 147 76 153 C64 147 58 137 44 135 C34 133 31 122 33 110 C33 99 23 94 17 84 C23 74 33 69 33 58 C31 46 34 35 44 33 C58 31 64 21 76 15 Z"
          fill="none"
          stroke="url(#plaqueGold)"
          strokeWidth="1.2"
          strokeOpacity="0.8"
        />
        <circle cx="76" cy="22" r="3" fill="#fffdf8" stroke="#c8a258" strokeWidth="0.9" />
        <circle cx="69" cy="24" r="2.2" fill="#fffdf8" stroke="#c8a258" strokeWidth="0.8" />
        <circle cx="83" cy="24" r="2.2" fill="#fffdf8" stroke="#c8a258" strokeWidth="0.8" />
        <circle cx="76" cy="146" r="3" fill="#fffdf8" stroke="#c8a258" strokeWidth="0.9" />
        <circle cx="69" cy="144" r="2.2" fill="#fffdf8" stroke="#c8a258" strokeWidth="0.8" />
        <circle cx="83" cy="144" r="2.2" fill="#fffdf8" stroke="#c8a258" strokeWidth="0.8" />
        <path d="M76 34 L73 46 L76 52 L79 46 Z" fill="#9f7732" />
        <path d="M76 134 L73 122 L76 116 L79 122 Z" fill="#9f7732" />
        <line x1="42" y1="68" x2="110" y2="68" stroke="#c5a15b" strokeWidth="0.8" strokeOpacity="0.65" />
        <line x1="42" y1="100" x2="110" y2="100" stroke="#c5a15b" strokeWidth="0.8" strokeOpacity="0.65" />
      </svg>

      <div
        className={`relative z-10 h-full flex items-center ${
          isLeft ? 'justify-end pr-1.5' : 'justify-start pl-1.5'
        }`}
      >
        <span
          className="font-display-serif text-[12px] font-bold tracking-[0.14em]"
          style={{ color: '#6b5324' }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

export const InvitationOpener: React.FC<InvitationOpenerProps> = ({
  invite,
  theme,
  guestName,
  tapLabel = 'Tap to Open',
  isOpen,
  onBeginOpen,
  onOpen,
}) => {
  const [stage, setStage] = useState<'closed' | 'unlocking' | 'swinging' | 'curtains'>('closed');

  const initials = `${invite.partnerOne.trim().charAt(0) || 'A'} & ${
    invite.partnerTwo.trim().charAt(0) || 'M'
  }`;

  const isAnimating = stage !== 'closed';

  const handleTrigger = () => {
    if (isAnimating) return;

    onBeginOpen?.();
    setStage('unlocking');

    if (invite.openerStyle === 'silk-cloth-drape') {
      setStage('swinging');
      window.setTimeout(() => {
        onOpen();
        setStage('closed');
      }, 1720);
      return;
    }

    if (invite.openerStyle === 'royal-scroll-unroll') {
      window.setTimeout(() => setStage('swinging'), 340);
      window.setTimeout(() => {
        onOpen();
        setStage('closed');
      }, 1780);
      return;
    }

    if (invite.openerStyle === 'lotus-mandala-veil') {
      window.setTimeout(() => setStage('swinging'), 200);
      window.setTimeout(() => {
        onOpen();
        setStage('closed');
      }, 1620);
      return;
    }

    if (invite.openerStyle === 'split-plaque-doors') {
      window.setTimeout(() => setStage('swinging'), 180);
      window.setTimeout(() => setStage('curtains'), 950);
      window.setTimeout(() => {
        onOpen();
        setStage('closed');
      }, 2050);
      return;
    }

    if (invite.openerStyle === 'palace-doors' || invite.openerStyle === 'floral-arch') {
      window.setTimeout(() => setStage('swinging'), 240);
      window.setTimeout(() => {
        onOpen();
        setStage('closed');
      }, 1720);
      return;
    }

    if (invite.openerStyle === 'wax-envelope') {
      window.setTimeout(() => setStage('swinging'), 280);
      window.setTimeout(() => {
        onOpen();
        setStage('closed');
      }, 1350);
      return;
    }

    window.setTimeout(() => setStage('swinging'), 180);
    window.setTimeout(() => {
      onOpen();
      setStage('closed');
    }, 1280);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opener-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="absolute inset-0 z-40 overflow-hidden select-none flex flex-col justify-between bg-transparent"
          style={{ color: theme.textPrimary }}
        >
          {/* FLAGSHIP OPENER: 60FPS SHAKING & FOLDING REAL SILK CLOTH DRAPE */}
          {invite.openerStyle === 'silk-cloth-drape' && (
            <SilkClothOpener
              theme={theme}
              coupleNames={`${invite.partnerOne} & ${invite.partnerTwo}`}
              blessingLine={invite.blessingLine}
              guestName={guestName}
              tapLabel={tapLabel}
              isOpening={isAnimating}
              onTrigger={handleTrigger}
            />
          )}

          {/* NEW DEFAULT CREATIVE OPENER A: ROYAL SILK SCROLL UNROLL */}
          {invite.openerStyle === 'royal-scroll-unroll' && (
            <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
              {/* Top Silk Backdrop Sheet (slides up with top brass rod) */}
              <motion.div
                animate={
                  stage === 'swinging'
                    ? { y: '-100%' }
                    : { y: 0 }
                }
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: `linear-gradient(180deg, ${theme.bgSecondary} 0%, ${theme.bgPrimary} 100%)`,
                }}
                className="absolute top-0 inset-x-0 h-1/2 z-10 flex flex-col items-center justify-end px-6 pb-3 paper-grain"
              >
                <div className="text-center mb-6">
                  <p className="text-[10px] uppercase tracking-[0.34em] opacity-70 mb-2">
                    {invite.blessingLine}
                  </p>
                  {guestName && (
                    <p
                      className="text-xs uppercase tracking-[0.22em] font-semibold mb-1.5"
                      style={{ color: theme.accent }}
                    >
                      For {guestName}
                    </p>
                  )}
                  <h2
                    className={`${theme.scriptFontClass} text-5xl leading-none`}
                    style={{ color: theme.textPrimary }}
                  >
                    {invite.partnerOne} &amp; {invite.partnerTwo}
                  </h2>
                </div>
                <ScrollFinialRod position="top" />
              </motion.div>

              {/* Bottom Silk Backdrop Sheet (slides down with bottom brass rod) */}
              <motion.div
                animate={
                  stage === 'swinging'
                    ? { y: '100%' }
                    : { y: 0 }
                }
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: `linear-gradient(0deg, ${theme.bgSecondary} 0%, ${theme.bgPrimary} 100%)`,
                }}
                className="absolute bottom-0 inset-x-0 h-1/2 z-10 flex flex-col items-center justify-start px-6 pt-3 paper-grain"
              >
                <ScrollFinialRod position="bottom" />
                <div className="text-center mt-7 space-y-1.5">
                  <p className="font-display-serif italic text-sm opacity-80">
                    You Are Cordially Invited
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.28em] opacity-60">
                    {invite.cityDisplay}
                  </p>
                </div>
              </motion.div>

              {/* Center Crimson & Gold Zari Silk Sash Ribbon (Unties horizontally on tap) */}
              <div className="relative z-20 w-full flex items-center justify-center pointer-events-none">
                <motion.div
                  animate={
                    stage === 'unlocking'
                      ? { x: '-105%', opacity: 0.2 }
                      : stage === 'swinging'
                        ? { x: '-115%', opacity: 0 }
                        : { x: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.65, ease: [0.25, 1, 0.3, 1] }}
                  className="w-1/2 h-11 border-y-2 shadow-lg"
                  style={{
                    background:
                      'linear-gradient(180deg, #7c1322 0%, #a51c30 48%, #5b0b17 100%)',
                    borderColor: '#e0bc6f',
                  }}
                />
                <motion.div
                  animate={
                    stage === 'unlocking'
                      ? { x: '105%', opacity: 0.2 }
                      : stage === 'swinging'
                        ? { x: '115%', opacity: 0 }
                        : { x: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.65, ease: [0.25, 1, 0.3, 1] }}
                  className="w-1/2 h-11 border-y-2 shadow-lg"
                  style={{
                    background:
                      'linear-gradient(180deg, #7c1322 0%, #a51c30 48%, #5b0b17 100%)',
                    borderColor: '#e0bc6f',
                  }}
                />
              </div>

              {/* Center Sculpted Antique Gold Wax Seal Button */}
              <motion.div
                animate={
                  stage === 'unlocking'
                    ? { scale: 0.88, rotate: -14, opacity: 0.7 }
                    : stage === 'swinging'
                      ? { scale: 1.25, opacity: 0 }
                      : { scale: 1, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.45 }}
                className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
              >
                <button
                  type="button"
                  onClick={handleTrigger}
                  className="pointer-events-auto relative group focus:outline-none cursor-pointer"
                  aria-label="Tap seal to unroll royal wedding scroll"
                >
                  <span
                    className="absolute -inset-2 rounded-full animate-pulse-ring"
                    style={{ border: '1.5px solid rgba(201, 142, 56, 0.7)' }}
                  />
                  <div
                    className="w-28 h-28 rounded-full flex flex-col items-center justify-center shadow-[0_14px_38px_rgba(32,12,4,0.48)] transition-transform duration-300 group-hover:scale-105 group-active:scale-95 border-2"
                    style={{
                      background:
                        'radial-gradient(circle at 32% 28%, #fae3a7 0%, #c98f36 58%, #855312 100%)',
                      color: '#321706',
                      borderColor: '#fff2cf',
                    }}
                  >
                    <span className="absolute inset-1.5 rounded-full border border-amber-950/25" />
                    <span className={`${theme.displayFontClass} text-xl font-bold tracking-wider`}>
                      {initials}
                    </span>
                    <span className="text-[8.5px] uppercase tracking-[0.22em] mt-1 font-bold opacity-85">
                      {tapLabel}
                    </span>
                  </div>
                </button>
              </motion.div>
            </div>
          )}

          {/* NEW CREATIVE OPENER B: 12-PETAL BLOOMING LOTUS MANDALA & SILK VEIL */}
          {invite.openerStyle === 'lotus-mandala-veil' && (
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
              {/* Two Frosted Sheer Silk Veil Halves */}
              <motion.div
                animate={stage === 'swinging' ? { x: '-102%', opacity: 0 } : { x: 0, opacity: 1 }}
                transition={{ duration: 1.25, ease: [0.25, 1, 0.3, 1] }}
                style={{
                  background: `linear-gradient(90deg, ${theme.bgPrimary}, ${theme.bgSecondary})`,
                  backdropFilter: 'blur(12px)',
                  borderRight: `1px solid ${theme.surfaceBorder}`,
                }}
                className="w-1/2 h-full"
              />
              <motion.div
                animate={stage === 'swinging' ? { x: '102%', opacity: 0 } : { x: 0, opacity: 1 }}
                transition={{ duration: 1.25, ease: [0.25, 1, 0.3, 1] }}
                style={{
                  background: `linear-gradient(270deg, ${theme.bgPrimary}, ${theme.bgSecondary})`,
                  backdropFilter: 'blur(12px)',
                  borderLeft: `1px solid ${theme.surfaceBorder}`,
                }}
                className="w-1/2 h-full"
              />

              {/* Blooming 12-Petal Sculpted Mandala */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none z-20">
                {guestName && stage === 'closed' && (
                  <p className="text-[11px] uppercase tracking-[0.28em] opacity-80 mb-6">
                    Cordially Inviting · {guestName}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleTrigger}
                  className="pointer-events-auto relative w-64 h-64 flex items-center justify-center focus:outline-none cursor-pointer group"
                  aria-label="Tap lotus mandala to bloom open"
                >
                  {/* 12 Animated Concentric Lotus Petals */}
                  {Array.from({ length: 12 }).map((_, idx) => {
                    const angle = idx * 30;
                    const isOuter = idx % 2 === 0;
                    return (
                      <motion.div
                        key={idx}
                        animate={
                          stage === 'swinging'
                            ? {
                                rotate: angle + 45,
                                scale: 1.75,
                                opacity: 0,
                              }
                            : {
                                rotate: angle,
                                scale: 1,
                                opacity: 1,
                              }
                        }
                        transition={{
                          duration: 1.15,
                          delay: idx * 0.025,
                          ease: [0.25, 1, 0.3, 1],
                        }}
                        style={{
                          transformOrigin: 'center center',
                          position: 'absolute',
                        }}
                      >
                        <svg
                          width="70"
                          height={isOuter ? '130' : '112'}
                          viewBox="0 0 70 130"
                          fill="none"
                          style={{ transform: 'translateY(-44px)' }}
                        >
                          <path
                            d="M35 4 C54 32 60 72 35 124 C10 72 16 32 35 4 Z"
                            fill={isOuter ? theme.surfaceCard : theme.accentSoft}
                            stroke={theme.accent}
                            strokeWidth="1.3"
                          />
                        </svg>
                      </motion.div>
                    );
                  })}

                  {/* Center Jewel Monogram Core */}
                  <motion.div
                    animate={
                      stage === 'swinging'
                        ? { scale: 1.35, opacity: 0 }
                        : { scale: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.65 }}
                    className="relative z-10 w-28 h-28 rounded-full flex flex-col items-center justify-center shadow-2xl border-2 transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background: theme.buttonBg,
                      color: theme.buttonText,
                      borderColor: theme.foilAccent,
                    }}
                  >
                    <span className={`${theme.displayFontClass} text-xl font-bold`}>
                      {initials}
                    </span>
                    <span className="text-[8.5px] uppercase tracking-[0.22em] mt-1 font-semibold opacity-90">
                      {tapLabel}
                    </span>
                  </motion.div>
                </button>

                <motion.div
                  animate={stage === 'swinging' ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-5"
                >
                  <h2 className={`${theme.scriptFontClass} text-4xl`} style={{ color: theme.accent }}>
                    {invite.partnerOne} &amp; {invite.partnerTwo}
                  </h2>
                  <p className="text-[10.5px] uppercase tracking-[0.26em] opacity-70 mt-1">
                    {invite.cityDisplay}
                  </p>
                </motion.div>
              </div>
            </div>
          )}

          {/* 0. ZAREQIA-STYLE 2-STAGE: SLIDING EMBOSSED DOORS -> PEARL SILK CURTAINS */}
          {invite.openerStyle === 'split-plaque-doors' && (
            <div className="relative w-full h-full overflow-hidden">
              <div className="absolute inset-0 flex overflow-hidden pointer-events-none">
                <motion.div
                  animate={
                    stage === 'curtains'
                      ? { x: '-104%', skewY: -2, scaleX: 0.72 }
                      : { x: 0, skewY: 0, scaleX: 1 }
                  }
                  transition={{ duration: 1.1, ease: [0.25, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'left top' }}
                  className="w-1/2 h-full relative flex justify-end"
                >
                  <div
                    className="w-full h-full relative flex justify-end"
                    style={{
                      background:
                        'repeating-linear-gradient(90deg, #e5d7bd 0px, #f8f1e4 14px, #dccba9 28px, #f6edd9 44px)',
                      boxShadow: 'inset -24px 0 38px rgba(72, 52, 26, 0.18)',
                    }}
                  >
                    <div
                      className="h-full w-3 border-r-2 flex flex-col items-center justify-around py-1"
                      style={{ borderColor: '#b7924b', background: 'rgba(218, 190, 132, 0.36)' }}
                    >
                      {Array.from({ length: 34 }).map((_, i) => (
                        <span
                          key={i}
                          className="w-2.5 h-2.5 rounded-full shadow-xs"
                          style={{
                            background: 'radial-gradient(circle at 35% 30%, #ffffff, #dfd2b8)',
                            border: '0.5px solid #bfa167',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={
                    stage === 'curtains'
                      ? { x: '104%', skewY: 2, scaleX: 0.72 }
                      : { x: 0, skewY: 0, scaleX: 1 }
                  }
                  transition={{ duration: 1.1, ease: [0.25, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'right top' }}
                  className="w-1/2 h-full relative flex justify-start"
                >
                  <div
                    className="w-full h-full relative flex justify-start"
                    style={{
                      background:
                        'repeating-linear-gradient(90deg, #f6edd9 0px, #dccba9 14px, #f8f1e4 28px, #e5d7bd 44px)',
                      boxShadow: 'inset 24px 0 38px rgba(72, 52, 26, 0.18)',
                    }}
                  >
                    <div
                      className="h-full w-3 border-l-2 flex flex-col items-center justify-around py-1"
                      style={{ borderColor: '#b7924b', background: 'rgba(218, 190, 132, 0.36)' }}
                    >
                      {Array.from({ length: 34 }).map((_, i) => (
                        <span
                          key={i}
                          className="w-2.5 h-2.5 rounded-full shadow-xs"
                          style={{
                            background: 'radial-gradient(circle at 35% 30%, #ffffff, #dfd2b8)',
                            border: '0.5px solid #bfa167',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>

              <button
                type="button"
                onClick={handleTrigger}
                className="absolute inset-0 w-full h-full flex cursor-pointer focus:outline-none bg-transparent p-0 border-0 z-20"
                aria-label="Tap to open wedding doors"
              >
                <motion.div
                  animate={
                    stage === 'swinging' || stage === 'curtains'
                      ? { x: '-96%', opacity: stage === 'curtains' ? 0 : 1 }
                      : { x: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.95, ease: [0.25, 1, 0.3, 1] }}
                  style={{
                    backgroundImage: theme.doorImageUrl
                      ? `url(${theme.doorImageUrl})`
                      : `linear-gradient(135deg, ${theme.bgSecondary}, ${theme.bgPrimary})`,
                    backgroundSize: '200% 100%',
                    backgroundPosition: 'left center',
                    borderRight: '2px solid #b5924c',
                    boxShadow: '6px 0 24px rgba(0,0,0,0.32)',
                  }}
                  className="w-1/2 h-full relative flex flex-col items-end justify-center"
                >
                  <ScallopedPlaqueHalf side="left" label="TAP TO" />
                </motion.div>

                <motion.div
                  animate={
                    stage === 'swinging' || stage === 'curtains'
                      ? { x: '96%', opacity: stage === 'curtains' ? 0 : 1 }
                      : { x: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.95, ease: [0.25, 1, 0.3, 1] }}
                  style={{
                    backgroundImage: theme.doorImageUrl
                      ? `url(${theme.doorImageUrl})`
                      : `linear-gradient(225deg, ${theme.bgSecondary}, ${theme.bgPrimary})`,
                    backgroundSize: '200% 100%',
                    backgroundPosition: 'right center',
                    borderLeft: '2px solid #b5924c',
                    boxShadow: '-6px 0 24px rgba(0,0,0,0.32)',
                  }}
                  className="w-1/2 h-full relative flex flex-col items-start justify-center"
                >
                  <ScallopedPlaqueHalf side="right" label="OPEN" />
                </motion.div>
              </button>

              {guestName && stage === 'closed' && (
                <div className="pointer-events-none absolute top-7 inset-x-0 flex justify-center z-30">
                  <span className="px-4 py-1.5 rounded-full text-xs tracking-widest uppercase bg-white/88 text-stone-800 border border-amber-700/30 shadow-md backdrop-blur-sm">
                    Invited: {guestName}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* 1. 3D INWARD-SWINGING CARVED PALACE DOORS (WITH MATCHING ANTIQUE-BRONZE SEAL) */}
          {invite.openerStyle === 'palace-doors' && (
            <div
              className="relative w-full h-full flex items-center justify-center overflow-hidden"
              style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
            >
              <motion.div
                initial={{ opacity: 0.65 }}
                animate={
                  stage === 'swinging'
                    ? { opacity: 0 }
                    : stage === 'unlocking'
                      ? { opacity: 0.45 }
                      : { opacity: 0.65 }
                }
                transition={{ duration: 1.35, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 bg-stone-950 z-0"
              />

              <motion.div
                animate={
                  stage === 'swinging'
                    ? { rotateY: 102, filter: 'brightness(0.76)' }
                    : stage === 'unlocking'
                      ? { rotateY: 3, filter: 'brightness(1)' }
                      : { rotateY: 0, filter: 'brightness(1)' }
                }
                transition={{
                  duration: stage === 'unlocking' ? 0.24 : 1.5,
                  ease: [0.25, 1, 0.3, 1],
                }}
                style={{
                  transformOrigin: '0% 50%',
                  transformStyle: 'preserve-3d',
                  backgroundImage: theme.doorImageUrl
                    ? `url(${theme.doorImageUrl})`
                    : `linear-gradient(135deg, ${theme.bgSecondary} 0%, ${theme.bgPrimary} 100%)`,
                  backgroundSize: '200% 100%',
                  backgroundPosition: 'left center',
                  borderRight: '2.5px solid #8a6227',
                  boxShadow: stage === 'swinging' ? '20px 0 44px rgba(0,0,0,0.65)' : 'none',
                }}
                className="w-1/2 h-full relative z-20"
              />

              <motion.div
                animate={
                  stage === 'swinging'
                    ? { rotateY: -102, filter: 'brightness(0.76)' }
                    : stage === 'unlocking'
                      ? { rotateY: -3, filter: 'brightness(1)' }
                      : { rotateY: 0, filter: 'brightness(1)' }
                }
                transition={{
                  duration: stage === 'unlocking' ? 0.24 : 1.5,
                  ease: [0.25, 1, 0.3, 1],
                }}
                style={{
                  transformOrigin: '100% 50%',
                  transformStyle: 'preserve-3d',
                  backgroundImage: theme.doorImageUrl
                    ? `url(${theme.doorImageUrl})`
                    : `linear-gradient(225deg, ${theme.bgSecondary} 0%, ${theme.bgPrimary} 100%)`,
                  backgroundSize: '200% 100%',
                  backgroundPosition: 'right center',
                  borderLeft: '2.5px solid #8a6227',
                  boxShadow: stage === 'swinging' ? '-20px 0 44px rgba(0,0,0,0.65)' : 'none',
                }}
                className="w-1/2 h-full relative z-20"
              />

              <motion.div
                animate={
                  stage === 'unlocking'
                    ? { scale: 1.04 }
                    : stage === 'swinging'
                      ? { scale: 1.15, opacity: 0 }
                      : { scale: 1, opacity: 1 }
                }
                transition={{ duration: stage === 'unlocking' ? 0.22 : 0.45 }}
                className="absolute inset-0 flex flex-col items-center justify-end pb-14 px-6 text-center pointer-events-none z-30"
              >
                {guestName && (
                  <div className="mb-4 px-4 py-1 rounded-full text-[11px] tracking-[0.22em] uppercase border bg-stone-950/70 text-amber-100 border-amber-200/35 backdrop-blur-md">
                    {guestName}
                  </div>
                )}

                {/* Patinated Antique Bronze & Engraved Gold Hardware Seal */}
                <button
                  type="button"
                  onClick={handleTrigger}
                  className="pointer-events-auto relative group focus:outline-none cursor-pointer"
                  aria-label="Tap to open palace doors"
                >
                  <div
                    className="px-7 py-3 rounded-full flex items-center gap-3 shadow-[0_14px_40px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-105 group-active:scale-95 border border-amber-400/55"
                    style={{
                      background:
                        'linear-gradient(145deg, rgba(46,18,12,0.94) 0%, rgba(26,9,6,0.96) 100%)',
                      color: '#f7dfa4',
                    }}
                  >
                    <span className={`${theme.displayFontClass} text-sm font-semibold tracking-widest`}>
                      {initials}
                    </span>
                    <span className="h-3.5 w-px bg-amber-400/40" />
                    <span className="text-[10px] uppercase tracking-[0.24em] font-semibold">
                      {tapLabel}
                    </span>
                  </div>
                </button>
              </motion.div>
            </div>
          )}

          {/* 2. HEIRLOOM COTTON ENVELOPE WITH 3D WAX SEAL */}
          {invite.openerStyle === 'wax-envelope' && (
            <div
              className="relative w-full h-full flex flex-col items-center justify-center px-5"
              style={{
                background: `radial-gradient(circle at top, ${theme.bgSecondary}, ${theme.bgPrimary})`,
              }}
            >
              <motion.div
                animate={
                  stage === 'swinging'
                    ? { y: 45, opacity: 0, scale: 0.95 }
                    : { y: 0, opacity: 1, scale: 1 }
                }
                transition={{ duration: 0.95, ease: [0.25, 1, 0.3, 1] }}
                className="w-full max-w-[330px] relative"
                style={{ perspective: '900px' }}
              >
                {guestName && (
                  <p className="text-center text-[11px] tracking-[0.24em] uppercase mb-3 opacity-80">
                    For {guestName}
                  </p>
                )}

                <div
                  className="relative rounded-2xl overflow-hidden shadow-2xl border p-6 pt-32 pb-10 text-center paper-grain"
                  style={{
                    background: theme.surfaceCard,
                    borderColor: theme.surfaceBorder,
                    outline: `1px solid ${theme.surfaceBorder}`,
                    outlineOffset: '-8px',
                  }}
                >
                  <motion.div
                    animate={
                      stage !== 'closed'
                        ? { rotateX: 165, opacity: 0.25 }
                        : { rotateX: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.85, ease: [0.25, 1, 0.3, 1] }}
                    style={{
                      transformOrigin: 'top center',
                      background: `linear-gradient(180deg, ${theme.bgSecondary} 0%, ${theme.bgPrimary} 100%)`,
                      clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                      borderBottom: `1.5px solid ${theme.accent}`,
                    }}
                    className="absolute top-0 inset-x-0 h-36 shadow-md"
                  />

                  <p className="text-[10px] uppercase tracking-[0.28em] opacity-70 mb-2">
                    The Wedding Suite
                  </p>
                  <h2 className={`${theme.scriptFontClass} text-4xl mb-1`} style={{ color: theme.accent }}>
                    {invite.partnerOne} &amp; {invite.partnerTwo}
                  </h2>
                  <p className="font-display-serif italic text-xs opacity-75 mb-7">
                    {invite.cityDisplay}
                  </p>

                  <motion.button
                    type="button"
                    onClick={handleTrigger}
                    animate={stage === 'unlocking' ? { scale: 0.9, rotate: -12 } : { scale: 1, rotate: 0 }}
                    className="relative mx-auto w-24 h-24 rounded-full flex flex-col items-center justify-center shadow-xl transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                    style={{
                      background: `radial-gradient(circle at 35% 30%, ${theme.foilAccent}, ${theme.foilColor})`,
                      color: '#2a1608',
                      boxShadow: '0 12px 28px rgba(0,0,0,0.28), inset 0 2px 4px rgba(255,255,255,0.4)',
                    }}
                  >
                    <span className="absolute inset-1.5 rounded-full border border-black/15" />
                    <span className={`${theme.displayFontClass} text-lg font-bold`}>{initials}</span>
                    <span className="text-[8.5px] uppercase tracking-widest font-semibold mt-0.5">
                      Unseal
                    </span>
                  </motion.button>
                </div>
              </motion.div>
            </div>
          )}

          {/* 3. PLEATED VELVET CURTAINS */}
          {invite.openerStyle === 'velvet-curtain' && (
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
              <motion.div
                animate={
                  stage === 'swinging'
                    ? { x: '-102%', skewY: -2, scaleX: 0.72 }
                    : { x: 0, skewY: 0, scaleX: 1 }
                }
                transition={{ duration: 1.15, ease: [0.25, 1, 0.3, 1] }}
                style={{
                  transformOrigin: 'left top',
                  background: `repeating-linear-gradient(90deg, ${theme.bgPrimary}, ${theme.bgSecondary} 22px, ${theme.bgPrimary} 44px)`,
                  borderRight: `2px solid ${theme.accent}`,
                  boxShadow: 'inset -24px 0 40px rgba(0,0,0,0.45)',
                }}
                className="w-1/2 h-full relative"
              />
              <motion.div
                animate={
                  stage === 'swinging'
                    ? { x: '102%', skewY: 2, scaleX: 0.72 }
                    : { x: 0, skewY: 0, scaleX: 1 }
                }
                transition={{ duration: 1.15, ease: [0.25, 1, 0.3, 1] }}
                style={{
                  transformOrigin: 'right top',
                  background: `repeating-linear-gradient(90deg, ${theme.bgPrimary}, ${theme.bgSecondary} 22px, ${theme.bgPrimary} 44px)`,
                  borderLeft: `2px solid ${theme.accent}`,
                  boxShadow: 'inset 24px 0 40px rgba(0,0,0,0.45)',
                }}
                className="w-1/2 h-full relative"
              />

              <motion.div
                animate={isAnimating ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
              >
                <p className="text-[11px] uppercase tracking-[0.3em] mb-3 opacity-80">
                  {invite.blessingLine}
                </p>
                <h2 className={`${theme.scriptFontClass} text-5xl mb-2`} style={{ color: theme.accent }}>
                  {invite.partnerOne} &amp; {invite.partnerTwo}
                </h2>
                {guestName && (
                  <p className="text-xs tracking-[0.22em] uppercase opacity-80 mb-6">
                    For {guestName}
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleTrigger}
                  className="pointer-events-auto mt-3 px-8 py-3.5 rounded-full font-semibold text-xs uppercase tracking-[0.24em] shadow-2xl transition-transform hover:scale-105 active:scale-95 cursor-pointer border"
                  style={{
                    background: theme.buttonBg,
                    color: theme.buttonText,
                    borderColor: theme.foilAccent,
                  }}
                >
                  {tapLabel}
                </button>
              </motion.div>
            </div>
          )}

          {/* 4. 3D SWINGING BOTANICAL GARDEN GATES */}
          {invite.openerStyle === 'floral-arch' && (
            <div
              className="relative w-full h-full flex items-center justify-center overflow-hidden"
              style={{ perspective: '980px', transformStyle: 'preserve-3d' }}
            >
              <motion.div
                animate={stage === 'swinging' ? { opacity: 0 } : { opacity: 0.45 }}
                transition={{ duration: 1.2 }}
                className="pointer-events-none absolute inset-0 bg-stone-900 z-0"
              />

              <motion.div
                animate={stage === 'swinging' ? { rotateY: 102 } : { rotateY: 0 }}
                transition={{ duration: 1.4, ease: [0.25, 1, 0.3, 1] }}
                style={{
                  transformOrigin: '0% 50%',
                  background: `linear-gradient(145deg, ${theme.bgSecondary}, ${theme.bgPrimary})`,
                  borderRight: `2px solid ${theme.accent}`,
                }}
                className="w-1/2 h-full relative z-20 flex items-center justify-end pr-4"
              >
                <div className="absolute inset-4 rounded-tl-[120px] border opacity-45 pointer-events-none" style={{ borderColor: theme.accent }} />
              </motion.div>

              <motion.div
                animate={stage === 'swinging' ? { rotateY: -102 } : { rotateY: 0 }}
                transition={{ duration: 1.4, ease: [0.25, 1, 0.3, 1] }}
                style={{
                  transformOrigin: '100% 50%',
                  background: `linear-gradient(215deg, ${theme.bgSecondary}, ${theme.bgPrimary})`,
                  borderLeft: `2px solid ${theme.accent}`,
                }}
                className="w-1/2 h-full relative z-20 flex items-center justify-start pl-4"
              >
                <div className="absolute inset-4 rounded-tr-[120px] border opacity-45 pointer-events-none" style={{ borderColor: theme.accent }} />
              </motion.div>

              <motion.div
                animate={stage === 'swinging' ? { scale: 1.12, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none z-30"
              >
                {guestName && (
                  <p className="text-[11px] uppercase tracking-[0.24em] opacity-80 mb-3">
                    Welcome, {guestName}
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleTrigger}
                  className="pointer-events-auto w-28 h-28 rounded-full border flex flex-col items-center justify-center shadow-2xl transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                  style={{
                    background: theme.surfaceCard,
                    borderColor: theme.accent,
                    color: theme.textPrimary,
                  }}
                >
                  <span className={`${theme.displayFontClass} text-xl font-semibold`}>{initials}</span>
                  <span className="text-[9px] uppercase tracking-[0.22em] mt-1 opacity-75">
                    {tapLabel}
                  </span>
                </button>
              </motion.div>
            </div>
          )}

          {/* 5. CELESTIAL ASTROLABE PORTAL */}
          {invite.openerStyle === 'starlight-portal' && (
            <div
              className="relative w-full h-full flex flex-col items-center justify-center px-6 text-center"
              style={{
                background: `radial-gradient(circle at 50% 35%, ${theme.bgSecondary}, ${theme.bgPrimary})`,
              }}
            >
              <motion.div
                animate={isAnimating ? { scale: 1.35, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 1.0, ease: [0.25, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <p className="text-[10.5px] uppercase tracking-[0.32em] opacity-75 mb-6">
                  {invite.blessingLine}
                </p>

                <button
                  type="button"
                  onClick={handleTrigger}
                  className="relative w-36 h-36 rounded-full flex flex-col items-center justify-center border transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                  style={{
                    borderColor: theme.accent,
                    background: theme.accentSoft,
                    boxShadow: `0 0 55px ${theme.accentSoft}`,
                  }}
                >
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
                    className="absolute -inset-3 rounded-full border border-dashed opacity-45"
                    style={{ borderColor: theme.accent }}
                  />
                  <span className={`${theme.displayFontClass} text-xl font-semibold`}>
                    {initials}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.24em] opacity-80 mt-1">
                    {tapLabel}
                  </span>
                </button>

                <h2 className={`${theme.scriptFontClass} text-4xl mt-7`} style={{ color: theme.accent }}>
                  {invite.partnerOne} &amp; {invite.partnerTwo}
                </h2>
                {guestName && (
                  <p className="text-xs mt-2 opacity-80 tracking-wider uppercase">{guestName}</p>
                )}
              </motion.div>
            </div>
          )}

          {invite.enableMusic && stage === 'closed' && (
            <div className="pointer-events-none absolute bottom-4 inset-x-0 flex items-center justify-center gap-1.5 text-[11px] opacity-75 z-30 drop-shadow">
              <Volume2 className="w-3.5 h-3.5" />
              <span>Tap to enter with music</span>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
