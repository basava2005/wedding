import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  CalendarPlus,
  ChevronDown,
  Clock,
  ExternalLink,
  Film,
  Flame,
  Globe,
  MapPin,
  MessageCircle,
  Pause,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { INVITE_TRANSLATIONS, InviteLanguage } from '../../data/translations';
import { InvitationData, TemplateTheme } from '../../types/invitation';
import { musicEngine } from '../../utils/musicEngine';
import { buildGoogleMapsLink, downloadCalendarIcs } from '../../utils/shareUtils';
import { CinemaAtmosphere } from './CinemaAtmosphere';
import { CountdownTimer } from './CountdownTimer';
import { InvitationOpener } from './InvitationOpener';
import { ScratchDateCard } from './ScratchDateCard';
import { SweetMemoriesGallery } from './SweetMemoriesGallery';
import { OrnamentalDivider, TopArchBackdrop } from './TemplateMotifs';
import { TemplateWorldBackdrop } from './TemplateWorldBackdrop';
import { BrideGroomVector, GaneshSanctuaryVector } from './WeddingVectors';

interface InvitationViewProps {
  invite: InvitationData;
  theme: TemplateTheme;
  guestName?: string;
  uploadedSongUrl?: string | null;
  onOpenShareModal?: () => void;
  isFullscreenMode?: boolean;
  onExitFullscreen?: () => void;
  openerTriggerKey?: number;
}

const LANG_ORDER: InviteLanguage[] = ['en', 'hi', 'kn', 'ar'];

const KineticWord: React.FC<{ text: string; className?: string; color: string; delay?: number }> = ({
  text,
  className = '',
  color,
  delay = 0,
}) => {
  const letters = Array.from(text);
  return (
    <span className={`inline-flex flex-wrap justify-center ${className}`} style={{ color }}>
      {letters.map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: 0.55,
            delay: delay + i * 0.04,
            ease: [0.25, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </span>
  );
};

export const InvitationView: React.FC<InvitationViewProps> = ({
  invite,
  theme,
  guestName,
  uploadedSongUrl,
  onOpenShareModal,
  isFullscreenMode = false,
  onExitFullscreen,
  openerTriggerKey = 0,
}) => {
  const [openingStarted, setOpeningStarted] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [cinemaPlaying, setCinemaPlaying] = useState(false);
  const [diyaLit, setDiyaLit] = useState(false);
  const [lang, setLang] = useState<InviteLanguage>('en');
  const [portraitTilt, setPortraitTilt] = useState({ rx: 0, ry: 0, gx: 50 });
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const layout = theme.layoutVariant;
  const t = INVITE_TRANSLATIONS[lang];
  const coupleMonogram = `${invite.partnerOne.trim().charAt(0) || 'A'} ♥ ${
    invite.partnerTwo.trim().charAt(0) || 'M'
  }`;

  const { scrollYProgress } = useScroll({
    container: isFullscreenMode ? undefined : scrollContainerRef,
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const activeSongSource =
    invite.musicMode === 'uploaded-file'
      ? uploadedSongUrl ?? ''
      : invite.musicMode === 'custom-url'
        ? invite.customMusicUrl
        : '';

  useEffect(() => {
    setOpeningStarted(false);
    setIsOpened(false);
    setCinemaPlaying(false);
    setDiyaLit(false);
    musicEngine.stop();
    setMusicPlaying(false);
  }, [openerTriggerKey]);

  useEffect(() => {
    return () => {
      musicEngine.stop();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isOpened || !cinemaPlaying) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    let lastTime = performance.now();
    const speedPxPerSec = 24;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isFullscreenMode) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (window.scrollY < maxScroll - 2) {
          window.scrollBy(0, speedPxPerSec * dt);
          rafRef.current = requestAnimationFrame(step);
        } else {
          setCinemaPlaying(false);
        }
      } else if (scrollContainerRef.current) {
        const el = scrollContainerRef.current;
        const maxScroll = el.scrollHeight - el.clientHeight;
        if (el.scrollTop < maxScroll - 2) {
          el.scrollTop += speedPxPerSec * dt;
          rafRef.current = requestAnimationFrame(step);
        } else {
          setCinemaPlaying(false);
        }
      }
    };

    const startDelay = window.setTimeout(() => {
      lastTime = performance.now();
      rafRef.current = requestAnimationFrame(step);
    }, 1800);

    return () => {
      window.clearTimeout(startDelay);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isOpened, cinemaPlaying, isFullscreenMode]);

  const pauseCinemaOnManualInteraction = () => {
    if (cinemaPlaying) setCinemaPlaying(false);
  };

  const handleBeginOpening = () => {
    setOpeningStarted(true);
    if (invite.enableMusic && !musicPlaying) {
      const ok = musicEngine.start(invite.musicMode, activeSongSource);
      setMusicPlaying(ok);
    }
  };

  const handleOpenInvitation = () => {
    setOpeningStarted(true);
    setIsOpened(true);
    if (invite.cinemaAutoPlay) {
      setCinemaPlaying(true);
    }
    if (invite.enableMusic && !musicPlaying) {
      const ok = musicEngine.start(invite.musicMode, activeSongSource);
      setMusicPlaying(ok);
    }
  };

  const toggleMusic = () => {
    if (musicPlaying) {
      musicEngine.stop();
      setMusicPlaying(false);
    } else {
      const ok = musicEngine.start(invite.musicMode, activeSongSource);
      setMusicPlaying(ok);
    }
  };

  const handleReplay = () => {
    musicEngine.stop();
    setMusicPlaying(false);
    setCinemaPlaying(false);
    setOpeningStarted(false);
    setIsOpened(false);
    setDiyaLit(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const cycleLanguage = () => {
    const idx = LANG_ORDER.indexOf(lang);
    setLang(LANG_ORDER[(idx + 1) % LANG_ORDER.length]);
  };

  const mapQuery = encodeURIComponent(
    invite.venueMapQuery?.trim() || `${invite.venueName}, ${invite.venueAddress}`
  );
  const googleMapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  const floatingIconStyle: React.CSSProperties = {
    background: theme.isDark ? 'rgba(18, 14, 12, 0.56)' : 'rgba(54, 68, 48, 0.78)',
    color: '#fdf8ee',
    backdropFilter: 'blur(8px)',
  };

  return (
    <div
      dir={t.rtl ? 'rtl' : 'ltr'}
      className={`relative w-full overflow-hidden ${isFullscreenMode ? 'min-h-screen' : 'h-full'}`}
      style={{
        background: `linear-gradient(180deg, ${theme.bgPrimary} 0%, ${theme.bgSecondary} 50%, ${theme.bgPrimary} 100%)`,
        color: theme.textPrimary,
      }}
    >
      <InvitationOpener
        invite={invite}
        theme={theme}
        guestName={guestName}
        tapLabel={t.tapToOpen}
        isOpen={isOpened}
        onBeginOpen={handleBeginOpening}
        onOpen={handleOpenInvitation}
      />

      <TemplateWorldBackdrop theme={theme} />

      {(openingStarted || isOpened) && <CinemaAtmosphere accent={theme.accent} />}

      {/* Discreet Floating Corner Controls + Zareqia-style Bottom Language Pill */}
      {isOpened && (
        <>
          <motion.div
            className="fixed sm:absolute top-0 inset-x-0 h-[2px] origin-left z-30 pointer-events-none"
            style={{ scaleX: smoothProgress, background: theme.accent }}
          />

          <div className="absolute top-3.5 left-3.5 z-30 flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleReplay}
              className="w-8 h-8 rounded-lg flex items-center justify-center shadow-md transition-transform active:scale-95 cursor-pointer"
              style={floatingIconStyle}
              title="Replay Doors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {isFullscreenMode && onExitFullscreen && (
              <button
                type="button"
                onClick={onExitFullscreen}
                className="px-2.5 h-8 rounded-lg text-[11px] font-medium shadow-md cursor-pointer"
                style={floatingIconStyle}
              >
                Studio
              </button>
            )}
          </div>

          <div className="absolute top-3.5 right-3.5 z-30 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCinemaPlaying((p) => !p)}
              className="w-8 h-8 rounded-lg flex items-center justify-center shadow-md cursor-pointer"
              style={{
                ...floatingIconStyle,
                outline: cinemaPlaying ? `1.5px solid ${theme.foilAccent}` : 'none',
              }}
              title={cinemaPlaying ? 'Pause Film Auto-Glide' : 'Play Film Auto-Glide'}
            >
              {cinemaPlaying ? <Pause className="w-3.5 h-3.5" /> : <Film className="w-3.5 h-3.5" />}
            </button>

            {invite.enableMusic && (
              <button
                type="button"
                onClick={toggleMusic}
                className="w-8 h-8 rounded-lg flex items-center justify-center shadow-md cursor-pointer"
                style={floatingIconStyle}
                title={musicPlaying ? 'Mute Music' : 'Play Music'}
              >
                {musicPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-75" />}
              </button>
            )}

            {onOpenShareModal && (
              <button
                type="button"
                onClick={onOpenShareModal}
                className="w-8 h-8 rounded-lg flex items-center justify-center shadow-md cursor-pointer"
                style={floatingIconStyle}
                title="Share & QR Code"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Discreet Zareqia-Style Floating Language Switcher Pill */}
          <button
            type="button"
            onClick={cycleLanguage}
            className="absolute bottom-3.5 left-3.5 z-30 px-3 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 shadow-lg border transition-transform active:scale-95 cursor-pointer"
            style={{
              background: theme.isDark ? 'rgba(20, 16, 14, 0.78)' : 'rgba(255, 252, 245, 0.92)',
              color: theme.textPrimary,
              borderColor: theme.surfaceBorder,
              backdropFilter: 'blur(8px)',
            }}
            title="Switch Language (English / Hindi / Kannada / Arabic)"
          >
            <Globe className="w-3.5 h-3.5" style={{ color: theme.accent }} />
            <span>{t.nativeName}</span>
          </button>
        </>
      )}

      {/* Scrollable Mobile Content */}
      <motion.div
        ref={scrollContainerRef}
        onWheel={pauseCinemaOnManualInteraction}
        onTouchStart={pauseCinemaOnManualInteraction}
        animate={
          openingStarted || isOpened
            ? { scale: 1, filter: 'brightness(1)' }
            : { scale: 0.9, filter: 'brightness(0.45)' }
        }
        transition={{ duration: 1.45, ease: [0.25, 1, 0.3, 1] }}
        className={`${
          isFullscreenMode
            ? 'max-w-md mx-auto'
            : isOpened
              ? 'h-full overflow-y-auto no-scrollbar'
              : 'h-full overflow-hidden'
        } relative pb-20 z-20`}
      >
        {!theme.backdropImageUrl && <TopArchBackdrop motif={theme.motif} accent={theme.accent} />}

        {/* ==================== CHAPTER 1: OPENING HERO ==================== */}
        {layout === 'vogue-editorial' ? (
          <section className="relative min-h-[100%] flex flex-col justify-between px-7 pt-16 pb-16 text-center">
            <div className="border-y py-3" style={{ borderColor: theme.surfaceBorder }}>
              <p className="text-[9.5px] uppercase tracking-[0.34em] opacity-70">
                The Wedding Edition · {invite.cityDisplay}
              </p>
              <h1 className={`${theme.displayFontClass} text-3xl font-bold tracking-tight mt-1`}>
                {invite.partnerOne.toUpperCase()} &amp; {invite.partnerTwo.toUpperCase()}
              </h1>
            </div>

            {invite.showGaneshSanctuary && (
              <div className="my-4">
                <GaneshSanctuaryVector theme={theme} />
                <p className="text-[11px] tracking-[0.2em] uppercase mt-1 opacity-75">
                  {invite.blessingLine}
                </p>
              </div>
            )}

            <div className="space-y-2">
              {guestName && (
                <p className="text-[10px] uppercase tracking-[0.26em]" style={{ color: theme.accent }}>
                  Invited: {guestName}
                </p>
              )}
              <p className="font-display-serif italic text-sm opacity-80">{invite.weddingDateDisplay}</p>
              <div className="pt-2 flex flex-col items-center gap-1 opacity-65">
                <span className="text-[9px] uppercase tracking-[0.32em]">{t.scroll}</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </section>
        ) : layout === 'garden-estate' ? (
          <section className="relative min-h-[100%] flex flex-col items-center justify-center text-center px-7 pt-16 pb-20 overflow-hidden">
            {theme.backdropImageUrl && (
              <motion.div
                animate={openingStarted || isOpened ? { scale: [1, 1.03, 1] } : { scale: 1 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-0 bg-cover bg-center bottom-fade-mask"
                style={{ backgroundImage: `url(${theme.backdropImageUrl})` }}
              />
            )}
            <div className="relative z-10 flex flex-col items-center">
              {guestName && (
                <p className="text-[10px] uppercase tracking-[0.28em] mb-2 font-semibold" style={{ color: theme.accent }}>
                  For {guestName}
                </p>
              )}
              <p className="font-display-serif text-base tracking-wide opacity-85 mb-2">
                {t.gettingMarried}
              </p>
              <div className="w-16 h-px mb-3" style={{ background: theme.surfaceBorder }} />
              <h1 className={`${theme.scriptFontClass} text-[52px] leading-none`} style={{ color: theme.textPrimary }}>
                {invite.partnerOne}
              </h1>
              <p className="font-display-serif italic text-xs opacity-75 whitespace-pre-line mt-1 max-w-[230px]">
                {invite.partnerOneSubtitle}
              </p>
              <span className={`${theme.scriptFontClass} text-2xl my-2`} style={{ color: theme.accent }}>
                &amp;
              </span>
              <h1 className={`${theme.scriptFontClass} text-[52px] leading-none`} style={{ color: theme.textPrimary }}>
                {invite.partnerTwo}
              </h1>
              <p className="font-display-serif italic text-xs opacity-75 whitespace-pre-line mt-1 max-w-[230px]">
                {invite.partnerTwoSubtitle}
              </p>

              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="mt-8 flex flex-col items-center gap-1 opacity-85"
              >
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.3em]">{t.scroll}</span>
                <ChevronDown className="w-4 h-4" style={{ color: theme.accent }} />
              </motion.div>
            </div>
          </section>
        ) : (
          <section className="relative min-h-[100%] flex flex-col items-center justify-center text-center px-7 pt-20 pb-20 overflow-hidden">
            {theme.backdropImageUrl && (
              <motion.div
                animate={openingStarted || isOpened ? { scale: [1, 1.035, 1] } : { scale: 1 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-0 bg-cover bg-center bottom-fade-mask"
                style={{ backgroundImage: `url(${theme.backdropImageUrl})` }}
              />
            )}

            {/* Golden Sacred Halo Boost when Guest Lights the Diya */}
            {diyaLit && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 0.55, scale: 1.25 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
                className="pointer-events-none absolute w-72 h-72 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(251, 191, 36, 0.5) 0%, transparent 70%)',
                  filter: 'blur(18px)',
                }}
              />
            )}

            <div className="relative z-10 flex flex-col items-center">
              {guestName && (
                <p className="text-[10.5px] uppercase tracking-[0.28em] mb-4 font-medium" style={{ color: theme.accent }}>
                  Cordially Inviting · {guestName}
                </p>
              )}

              {invite.showGaneshSanctuary && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={openingStarted || isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{ duration: 1.0, ease: [0.25, 1, 0.3, 1] }}
                  className="w-full flex flex-col items-center"
                >
                  <GaneshSanctuaryVector theme={theme} />
                  <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] mt-3" style={{ color: theme.accent }}>
                    {invite.blessingLine}
                  </p>
                  <p className="font-display-serif text-xs leading-relaxed opacity-85 mt-2.5 max-w-[260px]">
                    {invite.ganeshMantra}
                  </p>

                  {/* Interactive Sacred Diya Blessing Moment */}
                  <button
                    type="button"
                    onClick={() => setDiyaLit(true)}
                    className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-[0.2em] border transition-all cursor-pointer"
                    style={{
                      borderColor: diyaLit ? '#f59e0b' : theme.surfaceBorder,
                      background: diyaLit ? 'rgba(245, 158, 11, 0.16)' : theme.surfaceCard,
                      color: diyaLit ? '#b45309' : theme.accent,
                    }}
                  >
                    <Flame className={`w-3.5 h-3.5 ${diyaLit ? 'text-amber-500 animate-pulse' : ''}`} />
                    <span>{diyaLit ? t.diyaLit : t.lightDiya}</span>
                  </button>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0 }}
                animate={isOpened ? { opacity: 0.8 } : { opacity: 0 }}
                transition={{ delay: 0.7 }}
                className="mt-8 flex flex-col items-center gap-1"
              >
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.32em]">{t.scroll}</span>
                <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
                  <ChevronDown className="w-4 h-4" style={{ color: theme.accent }} />
                </motion.div>
              </motion.div>
            </div>
          </section>
        )}

        <div className="px-6 sm:px-7">
          <OrnamentalDivider motif={theme.motif} accent={theme.accent} />

          {/* ==================== CHAPTER 2: MONOGRAM CREST, PORTRAIT & NAMES ==================== */}
          <section className="py-8 text-center">
            {/* Animated Royal Monogram Seal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65 }}
              className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border mb-4 text-[11px] tracking-[0.26em] uppercase"
              style={{ borderColor: theme.surfaceBorder, color: theme.accent, background: theme.surfaceCard }}
            >
              <span className={theme.displayFontClass}>{coupleMonogram}</span>
            </motion.div>

            <p className="font-display-serif italic text-sm leading-relaxed max-w-[285px] mx-auto mb-6 opacity-80">
              {invite.parentsLine}
            </p>

            {theme.coupleIllustrationUrl ? (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, ease: [0.25, 1, 0.3, 1] }}
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const px = (e.clientX - rect.left) / rect.width;
                  const py = (e.clientY - rect.top) / rect.height;
                  setPortraitTilt({
                    rx: (0.5 - py) * 7,
                    ry: (px - 0.5) * 9,
                    gx: Math.round(px * 100),
                  });
                }}
                onPointerLeave={() => setPortraitTilt({ rx: 0, ry: 0, gx: 50 })}
                animate={{ rotateX: portraitTilt.rx, rotateY: portraitTilt.ry }}
                style={{ transformPerspective: 1000 }}
                className="relative mx-auto max-w-[305px] mb-5"
              >
                <motion.img
                  src={theme.coupleIllustrationUrl}
                  alt={`${invite.partnerOne} and ${invite.partnerTwo}`}
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full h-[355px] object-cover object-top feather-mask"
                />
                <div
                  className="pointer-events-none absolute inset-0 feather-mask"
                  style={{
                    background: `radial-gradient(circle at ${portraitTilt.gx}% 28%, rgba(255, 245, 210, 0.18), transparent 55%)`,
                  }}
                />
              </motion.div>
            ) : (
              <div className="mb-4">
                <BrideGroomVector theme={theme} />
              </div>
            )}

            {layout !== 'garden-estate' && (
              <div className="space-y-3">
                <div>
                  <h2 className={`${theme.scriptFontClass} text-[50px] leading-tight`}>
                    <KineticWord text={invite.partnerOne} color={theme.textPrimary} delay={0.05} />
                  </h2>
                  {invite.partnerOneSubtitle && (
                    <p className="font-display-serif italic text-[13px] opacity-75 whitespace-pre-line mt-1 leading-relaxed">
                      {invite.partnerOneSubtitle}
                    </p>
                  )}
                </div>

                <span className={`${theme.scriptFontClass} block text-3xl opacity-85`} style={{ color: theme.accent }}>
                  &amp;
                </span>

                <div>
                  <h2 className={`${theme.scriptFontClass} text-[50px] leading-tight`}>
                    <KineticWord text={invite.partnerTwo} color={theme.textPrimary} delay={0.25} />
                  </h2>
                  {invite.partnerTwoSubtitle && (
                    <p className="font-display-serif italic text-[13px] opacity-75 whitespace-pre-line mt-1 leading-relaxed">
                      {invite.partnerTwoSubtitle}
                    </p>
                  )}
                </div>
              </div>
            )}

            <p className="mt-6 leading-[1.7] max-w-[300px] mx-auto font-display-serif text-[15px] opacity-85">
              {invite.heroQuote}
            </p>
          </section>

          <OrnamentalDivider motif={theme.motif} accent={theme.accent} />

          {/* ==================== CHAPTER 3: SACRED DATE & COUNTDOWN ==================== */}
          <motion.section
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="py-7 text-center"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] opacity-65">{t.saveTheDate}</p>
            <h2
              className={`${theme.displayFontClass} text-xl font-semibold mt-1.5 tracking-wide ${
                theme.isDark ? '' : 'text-gold-foil'
              }`}
              style={theme.isDark ? { color: theme.accent } : undefined}
            >
              {t.auspiciousDay}
            </h2>

            {invite.enableScratchCard ? (
              <ScratchDateCard
                dateDisplay={invite.weddingDateDisplay}
                cityDisplay={invite.auspiciousTimeDisplay || invite.cityDisplay}
                prompt={invite.scratchPrompt}
                theme={theme}
              />
            ) : (
              <div
                className="my-5 rounded-2xl border py-6 px-4 heirloom-card"
                style={{
                  background: theme.surfaceCard,
                  borderColor: theme.surfaceBorder,
                  outline: `1px solid ${theme.surfaceBorder}`,
                  outlineOffset: '-6px',
                }}
              >
                <p className="text-[9.5px] uppercase tracking-[0.28em] opacity-70">{t.saveTheDate}</p>
                <p className={`${theme.displayFontClass} text-xl font-semibold mt-1.5`} style={{ color: theme.accent }}>
                  {invite.weddingDateDisplay}
                </p>
                <p className="text-xs opacity-80 mt-1">{invite.auspiciousTimeDisplay}</p>
              </div>
            )}

            <CountdownTimer
              targetISO={invite.weddingDateISO}
              theme={theme}
              layoutVariant={layout}
              labels={t}
            />

            <button
              type="button"
              onClick={() => downloadCalendarIcs(invite)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.18em] font-medium border transition-transform hover:scale-[1.02] cursor-pointer heirloom-card"
              style={{ borderColor: theme.surfaceBorder, background: theme.surfaceCard }}
            >
              <CalendarPlus className="w-3.5 h-3.5" style={{ color: theme.accent }} />
              <span>{t.saveCalendar}</span>
            </button>
          </motion.section>

          <OrnamentalDivider motif={theme.motif} accent={theme.accent} />

          {/* ==================== CHAPTER 4: SWEET MEMORIES PHOTO GALLERY ==================== */}
          {invite.story.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="py-7"
            >
              <div className="text-center mb-5">
                <p className="text-[10px] uppercase tracking-[0.3em] opacity-65">{t.capturedTogether}</p>
                <h2
                  className={`${theme.displayFontClass} text-xl font-semibold mt-1.5 tracking-wide ${
                    theme.isDark ? '' : 'text-gold-foil'
                  }`}
                  style={theme.isDark ? { color: theme.accent } : undefined}
                >
                  {t.sweetMemories}
                </h2>
              </div>

              <SweetMemoriesGallery memories={invite.story} theme={theme} layoutVariant={layout} />
            </motion.section>
          )}

          <OrnamentalDivider motif={theme.motif} accent={theme.accent} />

          {/* ==================== CHAPTER 5: VENUE (+ CONDITIONAL GOOGLE MAPS) ==================== */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="py-7"
          >
            <div className="text-center mb-5">
              <p className="text-[10px] uppercase tracking-[0.3em] opacity-65">{t.location}</p>
              <h2
                className={`${theme.displayFontClass} text-xl font-semibold mt-1.5 tracking-wide ${
                  theme.isDark ? '' : 'text-gold-foil'
                }`}
                style={theme.isDark ? { color: theme.accent } : undefined}
              >
                {t.weddingVenue}
              </h2>
            </div>

            <div
              className={`border p-6 text-center space-y-3.5 heirloom-card overflow-hidden ${
                layout === 'celestial-orbit'
                  ? 'rounded-3xl border-dashed'
                  : layout === 'vogue-editorial'
                    ? 'rounded-none'
                    : 'rounded-2xl'
              }`}
              style={{
                background: theme.surfaceCard,
                borderColor: theme.surfaceBorder,
                outline: layout === 'vogue-editorial' ? 'none' : `1px solid ${theme.surfaceBorder}`,
                outlineOffset: '-6px',
              }}
            >
              {layout === 'celestial-orbit' && (
                <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.24em] pb-2 border-b opacity-70" style={{ borderColor: theme.surfaceBorder }}>
                  <span>Destination Pass</span>
                  <span>{invite.cityDisplay}</span>
                </div>
              )}

              <div
                className="w-10 h-10 mx-auto rounded-full flex items-center justify-center"
                style={{ background: theme.accentSoft, color: theme.accent }}
              >
                <MapPin className="w-4 h-4" />
              </div>

              <div>
                <h3 className={`${theme.displayFontClass} text-lg font-semibold`}>{invite.venueName}</h3>
                <p className="text-xs opacity-80 mt-1.5 leading-relaxed max-w-[260px] mx-auto">
                  {invite.venueAddress}
                </p>
                <p className="text-[10.5px] uppercase tracking-[0.2em] font-medium mt-1.5" style={{ color: theme.accent }}>
                  {invite.cityDisplay}
                </p>
              </div>

              {invite.venueNote && (
                <p className="font-display-serif italic text-xs opacity-75 border-t pt-3" style={{ borderColor: theme.surfaceBorder }}>
                  {invite.venueNote}
                </p>
              )}

              {invite.useGoogleMaps && (
                <div className="space-y-3 pt-2">
                  <div className="w-full h-44 rounded-xl overflow-hidden border" style={{ borderColor: theme.surfaceBorder }}>
                    <iframe
                      title="Wedding Venue Google Map"
                      src={googleMapEmbedUrl}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <a
                    href={buildGoogleMapsLink(invite)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl text-[11px] uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-1.5 shadow"
                    style={{ background: theme.buttonBg, color: theme.buttonText }}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {t.openMaps}
                  </a>
                </div>
              )}

              {invite.hostWhatsapp && (
                <a
                  href={`https://wa.me/${invite.hostWhatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl text-[11px] uppercase tracking-[0.16em] font-medium border flex items-center justify-center gap-1.5"
                  style={{ borderColor: theme.surfaceBorder }}
                >
                  <MessageCircle className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                  {t.concierge}
                </a>
              )}
            </div>
          </motion.section>

          <OrnamentalDivider motif={theme.motif} accent={theme.accent} />

          {/* ==================== CHAPTER 6: CEREMONIES ==================== */}
          <section className="py-7">
            <div className="text-center mb-5">
              <p className="text-[10px] uppercase tracking-[0.3em] opacity-65">{t.celebrations}</p>
              <h2
                className={`${theme.displayFontClass} text-xl font-semibold mt-1.5 tracking-wide ${
                  theme.isDark ? '' : 'text-gold-foil'
                }`}
                style={theme.isDark ? { color: theme.accent } : undefined}
              >
                {t.eventsSchedule}
              </h2>
            </div>

            {layout === 'vogue-editorial' ? (
              <div className="border-t" style={{ borderColor: theme.surfaceBorder }}>
                {invite.ceremonies.map((event) => (
                  <div key={event.id} className="py-4 border-b grid grid-cols-12 gap-3 text-left" style={{ borderColor: theme.surfaceBorder }}>
                    <div className="col-span-4">
                      <p className="text-[10px] uppercase tracking-[0.18em] font-semibold">{event.dateLabel}</p>
                      <p className="text-[11px] opacity-65 mt-0.5">{event.timeLabel}</p>
                    </div>
                    <div className="col-span-8">
                      <h3 className={`${theme.displayFontClass} text-sm font-bold`}>{event.title}</h3>
                      <p className="text-xs opacity-75 mt-0.5">{event.venue}</p>
                      {event.dressCode && (
                        <p className="text-[10px] uppercase tracking-[0.14em] opacity-60 mt-1">
                          Dress: {event.dressCode}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : layout === 'garden-estate' ? (
              <div className="grid grid-cols-2 gap-2.5">
                {invite.ceremonies.map((event) => (
                  <div
                    key={event.id}
                    className="rounded-2xl border p-3.5 text-center heirloom-card flex flex-col justify-between"
                    style={{ background: theme.surfaceCard, borderColor: theme.surfaceBorder }}
                  >
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.2em] font-semibold" style={{ color: theme.accent }}>
                        {event.dateLabel}
                      </p>
                      <h3 className={`${theme.displayFontClass} text-sm font-semibold mt-1 leading-snug`}>
                        {event.title}
                      </h3>
                      <p className="text-[11px] opacity-75 mt-1.5">{event.timeLabel}</p>
                      <p className="text-[11px] opacity-70 mt-0.5">{event.venue}</p>
                    </div>
                    {event.dressCode && (
                      <p className="text-[9.5px] mt-2.5 pt-2 border-t opacity-75" style={{ borderColor: theme.surfaceBorder }}>
                        {event.dressCode}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative pl-5 space-y-4">
                <div
                  className="absolute left-1.5 top-3 bottom-3 w-px opacity-45"
                  style={{ background: `linear-gradient(180deg, transparent, ${theme.accent}, transparent)` }}
                />
                {invite.ceremonies.map((event, idx) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.06 }}
                    className={`border p-5 relative heirloom-card ${
                      layout === 'darbar-night' ? 'rounded-t-3xl rounded-b-xl' : 'rounded-2xl'
                    }`}
                    style={{
                      background: theme.surfaceCard,
                      borderColor: theme.surfaceBorder,
                    }}
                  >
                    <span
                      className="absolute -left-[22px] top-6 w-2.5 h-2.5 rounded-full border-2"
                      style={{ background: theme.bgPrimary, borderColor: theme.accent }}
                    />
                    <p className="text-[10px] uppercase tracking-[0.24em] font-semibold" style={{ color: theme.accent }}>
                      {event.dateLabel}
                    </p>
                    <h3 className={`${theme.displayFontClass} text-base font-semibold mt-1`}>
                      {event.title}
                    </h3>

                    <div className="mt-2.5 space-y-1 text-xs opacity-80">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accent }} />
                        <span>{event.timeLabel}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accent }} />
                        <span>{event.venue}</span>
                      </div>
                    </div>

                    <p className="text-xs opacity-75 mt-2.5 leading-relaxed">{event.description}</p>

                    {event.dressCode && (
                      <p className="mt-3 text-[10.5px] uppercase tracking-[0.16em] font-medium opacity-80">
                        Attire · <span style={{ color: theme.accent }}>{event.dressCode}</span>
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </section>

          <footer className="pt-8 pb-4 text-center">
            <OrnamentalDivider motif={theme.motif} accent={theme.accent} />
            <p className={`${theme.scriptFontClass} text-4xl mt-3`} style={{ color: theme.accent }}>
              {invite.partnerOne} &amp; {invite.partnerTwo}
            </p>
            <p className="text-[10px] mt-1.5 tracking-[0.26em] uppercase opacity-65">
              {t.blessingsFooter}
            </p>
          </footer>
        </div>
      </motion.div>
    </div>
  );
};
