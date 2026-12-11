import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Expand, X } from 'lucide-react';
import { LayoutVariant, StoryMilestone, TemplateTheme } from '../../types/invitation';
import { MemoryIllustrationVector } from './WeddingVectors';

interface SweetMemoriesGalleryProps {
  memories: StoryMilestone[];
  theme: TemplateTheme;
  layoutVariant: LayoutVariant;
}

export const SweetMemoriesGallery: React.FC<SweetMemoriesGalleryProps> = ({
  memories,
  theme,
  layoutVariant,
}) => {
  const [deckIndex, setDeckIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<StoryMilestone | null>(null);

  if (memories.length === 0) return null;

  const advanceDeck = () => {
    setDeckIndex((i) => (i + 1) % memories.length);
  };

  const renderPhotoOrFallback = (item: StoryMilestone, heightClass: string) => {
    if (item.imageUrl) {
      return (
        <img
          src={item.imageUrl}
          alt={item.title}
          draggable={false}
          className={`w-full ${heightClass} object-cover transition-transform duration-500 group-hover:scale-105`}
        />
      );
    }
    return (
      <div
        className={`w-full ${heightClass} flex items-center justify-center`}
        style={{ background: theme.accentSoft }}
      >
        <MemoryIllustrationVector
          type={item.illustration}
          accent={theme.accent}
          soft={theme.surfaceCard}
        />
      </div>
    );
  };

  // Ordered stack indices starting at deckIndex
  const orderedStack = memories.map((_, offset) => {
    const idx = (deckIndex + offset) % memories.length;
    return { item: memories[idx], offset };
  });

  return (
    <>
      {/* 1. VOGUE EDITORIAL: 2x2 Edge-to-Edge Editorial Photo Grid */}
      {layoutVariant === 'vogue-editorial' && (
        <div className="grid grid-cols-2 gap-2.5">
          {memories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group relative text-left overflow-hidden border cursor-pointer"
              style={{ borderColor: theme.surfaceBorder, background: theme.surfaceCard }}
            >
              {renderPhotoOrFallback(item, 'h-36')}
              <div className="p-2.5 border-t" style={{ borderColor: theme.surfaceBorder }}>
                <p className="text-[9px] uppercase tracking-[0.2em] opacity-65">{item.year}</p>
                <p className={`${theme.displayFontClass} text-xs font-semibold truncate mt-0.5`}>
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* 2. CELESTIAL ORBIT: Horizontal Snap Cinema Filmstrip */}
      {layoutVariant === 'celestial-orbit' && (
        <div className="flex gap-3.5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory">
          {memories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group min-w-[235px] snap-center rounded-2xl border overflow-hidden text-left shrink-0 cursor-pointer heirloom-card"
              style={{ background: theme.surfaceCard, borderColor: theme.surfaceBorder }}
            >
              <div className="relative">
                {renderPhotoOrFallback(item, 'h-44')}
                <span className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded-full text-[9.5px] uppercase tracking-widest bg-black/55 text-white backdrop-blur-xs">
                  {item.year}
                </span>
              </div>
              <div className="p-3.5">
                <p className={`${theme.displayFontClass} text-sm font-semibold`}>{item.title}</p>
                {item.caption && (
                  <p className="text-xs opacity-75 mt-1 line-clamp-2">{item.caption}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* 3. ROYAL SANCTUARY, GARDEN ESTATE & DARBAR NIGHT: Interactive 3D Swipeable Photo Deck */}
      {(layoutVariant === 'royal-sanctuary' ||
        layoutVariant === 'garden-estate' ||
        layoutVariant === 'darbar-night') && (
        <div className="flex flex-col items-center">
          <div className="relative w-full max-w-[290px] h-[305px] select-none">
            <AnimatePresence initial={false}>
              {[...orderedStack].reverse().map(({ item, offset }) => {
                const isFront = offset === 0;
                const rotateDeg = offset === 0 ? 0 : offset === 1 ? 3.2 : -3.2;
                const scaleVal = 1 - offset * 0.055;
                const translateY = offset * 10;

                return (
                  <motion.div
                    key={item.id}
                    style={{
                      zIndex: memories.length - offset,
                      background: layoutVariant === 'garden-estate' ? '#fffdf8' : theme.surfaceCard,
                      borderColor: theme.surfaceBorder,
                      color: layoutVariant === 'garden-estate' ? '#292524' : theme.textPrimary,
                    }}
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{
                      scale: scaleVal,
                      rotate: rotateDeg,
                      y: translateY,
                      opacity: offset > 2 ? 0 : 1,
                    }}
                    exit={{ x: 240, opacity: 0, rotate: 12 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    drag={isFront && memories.length > 1 ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.45}
                    onDragEnd={(_, info) => {
                      if (Math.abs(info.offset.x) > 55) {
                        advanceDeck();
                      }
                    }}
                    className={`absolute inset-x-0 top-0 rounded-2xl border p-2.5 pb-3.5 heirloom-card ${
                      isFront ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-xl group">
                      {renderPhotoOrFallback(item, 'h-[212px]')}
                      {isFront && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxItem(item);
                          }}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 text-white flex items-center justify-center backdrop-blur-xs cursor-pointer"
                          title="Zoom Photo"
                        >
                          <Expand className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="pt-2.5 px-1 flex items-center justify-between gap-2">
                      <div className="min-w-0 text-left">
                        <p className="text-[9.5px] uppercase tracking-[0.22em]" style={{ color: theme.accent }}>
                          {item.year}
                        </p>
                        <p className={`${theme.displayFontClass} text-sm font-semibold truncate`}>
                          {item.title}
                        </p>
                      </div>
                      {isFront && memories.length > 1 && (
                        <button
                          type="button"
                          onClick={advanceDeck}
                          className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold border flex items-center gap-0.5 shrink-0 cursor-pointer"
                          style={{ borderColor: theme.surfaceBorder, color: theme.accent }}
                        >
                          <span>Next</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {memories.length > 1 && (
            <div className="flex items-center gap-1.5 mt-3">
              {memories.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setDeckIndex(idx)}
                  className="h-1.5 rounded-full transition-all cursor-pointer"
                  style={{
                    width: idx === deckIndex ? '18px' : '6px',
                    background: idx === deckIndex ? theme.accent : theme.surfaceBorder,
                  }}
                  aria-label={`View memory ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-5"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-sm w-full rounded-2xl overflow-hidden bg-stone-950 border border-white/15 shadow-2xl"
            >
              {renderPhotoOrFallback(lightboxItem, 'h-80')}
              <div className="p-4 text-center text-white">
                <p className="text-[10px] uppercase tracking-[0.26em] text-amber-300">
                  {lightboxItem.year}
                </p>
                <p className={`${theme.displayFontClass} text-lg font-semibold mt-1`}>
                  {lightboxItem.title}
                </p>
                {lightboxItem.caption && (
                  <p className="font-display-serif italic text-xs text-stone-300 mt-1">
                    {lightboxItem.caption}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
