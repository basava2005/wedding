import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { TemplateTheme } from '../../types/invitation';

interface ScratchDateCardProps {
  dateDisplay: string;
  cityDisplay: string;
  prompt: string;
  theme: TemplateTheme;
}

export const ScratchDateCard: React.FC<ScratchDateCardProps> = ({
  dateDisplay,
  cityDisplay,
  prompt,
  theme,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const initFoil = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth || 300;
    const height = container.clientHeight || 136;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(dpr, dpr);

    // Brushed champagne-gold foil texture
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, theme.foilColor);
    grad.addColorStop(0.45, theme.foilAccent);
    grad.addColorStop(1, theme.foilColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Fine brushed metal horizontal micro-lines
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 0.7;
    for (let y = 4; y < height; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Refined inner hairline border
    ctx.strokeStyle = 'rgba(60, 35, 10, 0.25)';
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, width - 16, height - 16);

    ctx.fillStyle = 'rgba(42, 24, 8, 0.82)';
    ctx.font = '600 10.5px "Cinzel", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH FOIL TO REVEAL DATE', width / 2, height / 2);

    strokeCountRef.current = 0;
    setRevealed(false);
  };

  useEffect(() => {
    initFoil();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme.id]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 8 === 0) {
      const sample = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const step = 32;
      let total = 0;
      for (let i = 3; i < sample.length; i += 4 * step) {
        total += 1;
        if (sample[i] < 40) cleared += 1;
      }
      if (total > 0 && cleared / total > 0.42) {
        setRevealed(true);
      }
    }
  };

  return (
    <div className="my-5">
      <div className="flex items-center justify-between mb-2 px-1">
        <p className="text-[11px] tracking-wide opacity-75">{prompt}</p>
        {revealed && (
          <button
            type="button"
            onClick={initFoil}
            className="text-[11px] flex items-center gap-1 opacity-65 hover:opacity-100 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      <div
        ref={containerRef}
        className="relative w-full h-[136px] rounded-2xl overflow-hidden border heirloom-card flex flex-col items-center justify-center text-center px-4"
        style={{
          background: theme.surfaceCard,
          borderColor: theme.surfaceBorder,
          outline: `1px solid ${theme.surfaceBorder}`,
          outlineOffset: '-6px',
        }}
      >
        <span className="text-[9.5px] uppercase tracking-[0.28em] opacity-70">
          Save The Date
        </span>
        <p
          className={`${theme.displayFontClass} text-xl sm:text-2xl font-semibold mt-1.5`}
          style={{ color: theme.accent }}
        >
          {dateDisplay}
        </p>
        <p className="text-xs opacity-80 mt-1 tracking-wide">{cityDisplay}</p>

        {!revealed && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
            onPointerDown={(e) => {
              isDrawingRef.current = true;
              (e.target as HTMLElement).setPointerCapture(e.pointerId);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!isDrawingRef.current) return;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
            }}
            onPointerCancel={() => {
              isDrawingRef.current = false;
            }}
          />
        )}
      </div>

      {!revealed && (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="mt-2 w-full text-center text-[10.5px] uppercase tracking-[0.2em] opacity-60 hover:opacity-100 cursor-pointer"
        >
          Tap to reveal
        </button>
      )}
    </div>
  );
};
