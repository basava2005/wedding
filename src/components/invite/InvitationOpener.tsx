import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { InvitationData, TemplateTheme } from '../../types/invitation';
import { RealPhysicsDoor } from './RealPhysicsDoor';

interface InvitationOpenerProps {
  invite: InvitationData;
  theme: TemplateTheme;
  guestName?: string;
  tapLabel?: string;
  isOpen: boolean;
  onBeginOpen?: () => void;
  onOpen: () => void;
}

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
        className="absolute top-0"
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
          isLeft ? 'justify-end pr-2' : 'justify-start pl-2'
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

    if (invite.openerStyle === 'split-plaque-doors') {
      setStage('swinging');
      // Let real 3D spring doors swing wide first (~1050ms), then sweep pearl silk curtains apart
      window.setTimeout(() => setStage('curtains'), 1050);
      window.setTimeout(() => {
        onOpen();
        setStage('closed');
      }, 2150);
      return;
    }

    if (invite.openerStyle === 'palace-doors' || invite.openerStyle === 'floral-arch') {
      setStage('swinging');
      window.setTimeout(() => {
        onOpen();
        setStage('closed');
      }, 1780);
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
          {/* 0. ZAREQIA-STYLE 2-STAGE: REAL 3D SPRING-PHYSICS HINGED DOORS -> PEARL CURTAINS */}
          {invite.openerStyle === 'split-plaque-doors' && (
            <div className="relative w-full h-full overflow-hidden">
              {/* LAYER 1 (BEHIND DOORS): PEARL-BEADED IVORY SILK CURTAINS */}
              <div className="absolute inset-0 flex overflow-hidden pointer-events-none z-10">
                <motion.div
                  animate={
                    stage === 'curtains'
                      ? { x: '-104%', skewY: -2.5, scaleX: 0.68 }
                      : { x: 0, skewY: 0, scaleX: 1 }
                  }
                  transition={{ duration: 1.05, ease: [0.25, 1, 0.3, 1] }}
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
                      ? { x: '104%', skewY: 2.5, scaleX: 0.68 }
                      : { x: 0, skewY: 0, scaleX: 1 }
                  }
                  transition={{ duration: 1.05, ease: [0.25, 1, 0.3, 1] }}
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

              {/* LAYER 2 (FRONT): REAL 3D SPRING-PHYSICS HINGED DOORS */}
              <div
                className={`absolute inset-0 z-20 transition-opacity duration-500 ${
                  stage === 'curtains' ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              >
                <RealPhysicsDoor
                  doorImageUrl={theme.doorImageUrl}
                  fallbackGradientLeft={`linear-gradient(135deg, ${theme.bgSecondary}, ${theme.bgPrimary})`}
                  fallbackGradientRight={`linear-gradient(225deg, ${theme.bgSecondary}, ${theme.bgPrimary})`}
                  borderColor="#9e7835"
                  isOpening={stage === 'swinging' || stage === 'curtains'}
                  onTriggerOpen={handleTrigger}
                  leftOverlay={<ScallopedPlaqueHalf side="left" label="TAP TO" />}
                  rightOverlay={<ScallopedPlaqueHalf side="right" label="OPEN" />}
                  centerOverlay={
                    guestName ? (
                      <div className="pt-7 flex justify-center">
                        <span className="px-4 py-1.5 rounded-full text-xs tracking-widest uppercase bg-white/88 text-stone-800 border border-amber-700/30 shadow-md backdrop-blur-sm">
                          Invited: {guestName}
                        </span>
                      </div>
                    ) : null
                  }
                />
              </div>
            </div>
          )}

          {/* 1. 3D SPRING-PHYSICS CARVED PALACE DOORS */}
          {invite.openerStyle === 'palace-doors' && (
            <RealPhysicsDoor
              doorImageUrl={theme.doorImageUrl}
              fallbackGradientLeft={`linear-gradient(135deg, ${theme.bgSecondary} 0%, ${theme.bgPrimary} 100%)`}
              fallbackGradientRight={`linear-gradient(225deg, ${theme.bgSecondary} 0%, ${theme.bgPrimary} 100%)`}
              borderColor="#8a6227"
              isOpening={stage === 'swinging'}
              onTriggerOpen={handleTrigger}
              centerOverlay={
                <div className="h-full flex flex-col items-center justify-end pb-14 px-6 text-center">
                  {guestName && (
                    <div className="mb-4 px-4 py-1 rounded-full text-[11px] tracking-[0.22em] uppercase border bg-stone-950/70 text-amber-100 border-amber-200/35 backdrop-blur-md">
                      {guestName}
                    </div>
                  )}

                  <div
                    className="px-7 py-3 rounded-full flex items-center gap-3 shadow-[0_14px_40px_rgba(0,0,0,0.85)] border border-amber-400/55"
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
                </div>
              }
            />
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
            <RealPhysicsDoor
              fallbackGradientLeft={`linear-gradient(145deg, ${theme.bgSecondary}, ${theme.bgPrimary})`}
              fallbackGradientRight={`linear-gradient(215deg, ${theme.bgSecondary}, ${theme.bgPrimary})`}
              borderColor={theme.accent}
              isOpening={stage === 'swinging'}
              onTriggerOpen={handleTrigger}
              centerOverlay={
                <div className="h-full flex flex-col items-center justify-center px-6 text-center">
                  {guestName && (
                    <p className="text-[11px] uppercase tracking-[0.24em] opacity-80 mb-3">
                      Welcome, {guestName}
                    </p>
                  )}
                  <div
                    className="w-28 h-28 rounded-full border flex flex-col items-center justify-center shadow-2xl"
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
                  </div>
                </div>
              }
            />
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
            <div className="pointer-events-none absolute bottom-4 inset-x-0 flex items-center justify-center gap-1.5 text-[11px] text-amber-100/85 z-30 drop-shadow">
              <Volume2 className="w-3.5 h-3.5" />
              <span>Tap or push doors to enter</span>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
