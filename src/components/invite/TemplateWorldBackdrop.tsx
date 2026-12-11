import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TemplateTheme } from '../../types/invitation';

interface TemplateWorldBackdropProps {
  theme: TemplateTheme;
}

export const TemplateWorldBackdrop: React.FC<TemplateWorldBackdropProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Live 60fps Canvas Starfield + Shooting Stars for Midnight Celestial
  useEffect(() => {
    if (theme.id !== 'midnight-celestial') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 390;
    const h = canvas.clientHeight || 780;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const stars = Array.from({ length: 68 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.35 + 0.35,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.008,
    }));

    let shootTimer = 0;
    let shooter: { x: number; y: number; vx: number; vy: number; life: number } | null = null;

    const render = () => {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.phase += s.speed;
        const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(247, 229, 183, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      shootTimer += 1;
      if (!shooter && shootTimer > 190) {
        shootTimer = 0;
        shooter = {
          x: Math.random() * w * 0.7 + w * 0.2,
          y: Math.random() * h * 0.3,
          vx: -4.2,
          vy: 2.3,
          life: 1,
        };
      }

      if (shooter) {
        ctx.strokeStyle = `rgba(255, 242, 200, ${shooter.life})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(shooter.x, shooter.y);
        ctx.lineTo(shooter.x - shooter.vx * 8, shooter.y - shooter.vy * 8);
        ctx.stroke();

        shooter.x += shooter.vx;
        shooter.y += shooter.vy;
        shooter.life -= 0.032;
        if (shooter.life <= 0) shooter = null;
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [theme.id]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Cotton paper grain or velvet damask weave across entire scroll */}
      <div className={`absolute inset-0 ${theme.isDark ? 'velvet-weave' : 'paper-grain'}`} />

      {/* Midnight Celestial Live Starfield Canvas */}
      {theme.id === 'midnight-celestial' && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-90" />
      )}

      {/* Coastal Sunset Gentle Horizon Glow & Animated Waves */}
      {theme.id === 'coastal-sunset' && (
        <>
          <div
            className="absolute inset-x-0 top-0 h-80 opacity-45"
            style={{
              background:
                'radial-gradient(circle at 50% 15%, rgba(229, 147, 115, 0.45), transparent 70%)',
            }}
          />
          <motion.svg
            animate={{ x: [-12, 12, -12] }}
            transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }}
            viewBox="0 0 420 60"
            className="absolute bottom-0 inset-x-0 w-[108%] -left-[4%] h-14 opacity-20"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 30 Q70 10 140 30 T280 30 T420 30 V60 H0 Z"
              fill={theme.accent}
            />
          </motion.svg>
        </>
      )}

      {/* Continuous Double-Hairline Folio Margin Frame (Royal / Darbar / Garden) */}
      {theme.layoutVariant !== 'vogue-editorial' && (
        <div
          className="absolute inset-3 rounded-2xl border opacity-25"
          style={{ borderColor: theme.accent }}
        />
      )}

      {/* Vogue Editorial Oversized Margin Hairlines */}
      {theme.layoutVariant === 'vogue-editorial' && (
        <div
          className="absolute inset-4 border opacity-20"
          style={{ borderColor: theme.textPrimary }}
        />
      )}
    </div>
  );
};
