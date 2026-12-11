import React from 'react';
import { motion } from 'framer-motion';

interface CinemaAtmosphereProps {
  accent: string;
}

const MOTES = [
  { left: '16%', top: '22%', size: 2.5, delay: 0.2, duration: 7.5 },
  { left: '80%', top: '28%', size: 3, delay: 1.4, duration: 8.2 },
  { left: '30%', top: '58%', size: 2, delay: 0.8, duration: 6.8 },
  { left: '70%', top: '68%', size: 2.5, delay: 2.1, duration: 7.9 },
  { left: '50%', top: '40%', size: 2, delay: 2.8, duration: 8.6 },
];

export const CinemaAtmosphere: React.FC<CinemaAtmosphereProps> = ({ accent }) => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden="true">
      {/* Subtle Heirloom Vignette */}
      <div
        className="absolute inset-0"
        style={{
          boxShadow: 'inset 0 0 60px rgba(32, 16, 6, 0.14)',
        }}
      />

      {/* Restrained Golden Dust Motes */}
      {MOTES.map((m, i) => (
        <motion.span
          key={i}
          animate={{
            y: [0, -18, 0],
            opacity: [0.12, 0.52, 0.12],
          }}
          transition={{
            repeat: Infinity,
            duration: m.duration,
            delay: m.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
            background: '#f7df9c',
            boxShadow: `0 0 6px ${accent}80`,
          }}
        />
      ))}
    </div>
  );
};
