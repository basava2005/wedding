import React, { useEffect, useState } from 'react';
import { InviteLabels } from '../../data/translations';
import { LayoutVariant, TemplateTheme } from '../../types/invitation';

interface CountdownTimerProps {
  targetISO: string;
  theme: TemplateTheme;
  layoutVariant?: LayoutVariant;
  labels?: Pick<InviteLabels, 'days' | 'hours' | 'mins' | 'secs'>;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  targetISO,
  theme,
  layoutVariant = 'royal-sanctuary',
  labels = { days: 'Days', hours: 'Hours', mins: 'Mins', secs: 'Secs' },
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(targetISO));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetISO));
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetISO]);

  const blocks = [
    { label: labels.days, value: timeLeft.days, max: 365 },
    { label: labels.hours, value: timeLeft.hours, max: 24 },
    { label: labels.mins, value: timeLeft.minutes, max: 60 },
    { label: labels.secs, value: timeLeft.seconds, max: 60 },
  ];

  if (layoutVariant === 'celestial-orbit' || layoutVariant === 'darbar-night') {
    const r = 27;
    const circ = 2 * Math.PI * r;
    return (
      <div className="grid grid-cols-4 gap-2 my-5">
        {blocks.map((item) => {
          const pct = Math.min(1, item.value / item.max);
          return (
            <div key={item.label} className="relative flex flex-col items-center justify-center">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r={r} fill="none" stroke={theme.surfaceBorder} strokeWidth="2" />
                  <circle
                    cx="32"
                    cy="32"
                    r={r}
                    fill="none"
                    stroke={theme.accent}
                    strokeWidth="2.2"
                    strokeDasharray={circ}
                    strokeDashoffset={circ * (1 - pct)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className={`${theme.displayFontClass} absolute text-base font-semibold`}>
                  {String(item.value).padStart(2, '0')}
                </span>
              </div>
              <span className="text-[9px] uppercase tracking-[0.2em] opacity-70 mt-1">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  if (layoutVariant === 'vogue-editorial') {
    return (
      <div className="my-5 py-4 border-y grid grid-cols-4 divide-x" style={{ borderColor: theme.surfaceBorder }}>
        {blocks.map((item) => (
          <div key={item.label} className="text-center px-1" style={{ borderColor: theme.surfaceBorder }}>
            <div className="font-display-editorial text-3xl font-normal leading-none">
              {String(item.value).padStart(2, '0')}
            </div>
            <div className="text-[9px] uppercase tracking-[0.24em] opacity-60 mt-2">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="my-5 rounded-2xl border py-4 px-2 heirloom-card grid grid-cols-4 divide-x"
      style={{
        background: theme.surfaceCard,
        borderColor: theme.surfaceBorder,
      }}
    >
      {blocks.map((item) => (
        <div key={item.label} className="text-center px-1" style={{ borderColor: theme.surfaceBorder }}>
          <div className={`${theme.displayFontClass} text-xl sm:text-2xl font-semibold leading-none`} style={{ color: theme.accent }}>
            {String(item.value).padStart(2, '0')}
          </div>
          <div className="text-[9px] uppercase tracking-[0.22em] opacity-70 mt-2">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
};
