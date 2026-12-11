import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface RealPhysicsDoorProps {
  doorImageUrl?: string;
  fallbackGradientLeft: string;
  fallbackGradientRight: string;
  borderColor: string;
  isOpening: boolean;
  onTriggerOpen: () => void;
  leftOverlay?: React.ReactNode;
  rightOverlay?: React.ReactNode;
  centerOverlay?: React.ReactNode;
}

function playDoorLatchSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') void ctx.resume();

    const now = ctx.currentTime;

    // Subtle metallic brass latch click
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(920, now);
    clickOsc.frequency.exponentialRampToValueAtTime(240, now + 0.065);
    clickGain.gain.setValueAtTime(0.08, now);
    clickGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.08);
    clickOsc.connect(clickGain);
    clickGain.connect(ctx.destination);
    clickOsc.start(now);
    clickOsc.stop(now + 0.09);

    // Low warm wood resonance thump
    const thumpOsc = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thumpOsc.type = 'sine';
    thumpOsc.frequency.setValueAtTime(115, now + 0.04);
    thumpOsc.frequency.exponentialRampToValueAtTime(48, now + 0.24);
    thumpGain.gain.setValueAtTime(0.09, now + 0.04);
    thumpGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.26);
    thumpOsc.connect(thumpGain);
    thumpGain.connect(ctx.destination);
    thumpOsc.start(now + 0.04);
    thumpOsc.stop(now + 0.28);
  } catch {
    // Ignore audio errors
  }
}

export const RealPhysicsDoor: React.FC<RealPhysicsDoorProps> = ({
  doorImageUrl,
  fallbackGradientLeft,
  fallbackGradientRight,
  borderColor,
  isOpening,
  onTriggerOpen,
  leftOverlay,
  rightOverlay,
  centerOverlay,
}) => {
  // Real second-order spring-damper physics state (angle in degrees: 0 = closed, 108 = fully swung open)
  const [angle, setAngle] = useState(0);
  const [dragging, setDragging] = useState(false);

  const angleRef = useRef(0);
  const velRef = useRef(0);
  const targetRef = useRef(0);
  const dragStartXRef = useRef<number | null>(null);
  const didSoundRef = useRef(false);

  useEffect(() => {
    if (isOpening) {
      if (!didSoundRef.current) {
        didSoundRef.current = true;
        playDoorLatchSound();
      }
      // Subtle latch recoil nudge then full heavy swing to 108 deg
      angleRef.current = Math.max(angleRef.current, 1.5);
      velRef.current = Math.max(velRef.current, 45);
      targetRef.current = 108;
    } else {
      didSoundRef.current = false;
      angleRef.current = 0;
      velRef.current = 0;
      targetRef.current = 0;
      setAngle(0);
    }
  }, [isOpening]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;

      if (!dragging) {
        // Heavy oak/palace door spring-damper parameters
        // Lower stiffness + tuned damping gives real physical mass, acceleration & gentle wall-stop bounce
        const stiffness = targetRef.current > 0 ? 14.5 : 28;
        const damping = targetRef.current > 0 ? 4.8 : 7.2;

        const displacement = targetRef.current - angleRef.current;
        const accel = displacement * stiffness - velRef.current * damping;

        velRef.current += accel * dt;
        angleRef.current += velRef.current * dt;

        // Soft physical cushion at 0° frame stop and 112° stone wall stop
        if (angleRef.current < 0) {
          angleRef.current = 0;
          velRef.current = -velRef.current * 0.25;
        }
        if (angleRef.current > 112) {
          angleRef.current = 112;
          velRef.current = -velRef.current * 0.32;
        }

        setAngle(angleRef.current);
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [dragging]);

  // Pointer drag-to-push physics on either door!
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isOpening) return;
    setDragging(true);
    dragStartXRef.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || dragStartXRef.current === null || isOpening) return;
    const delta = Math.abs(e.clientX - dragStartXRef.current);
    const nextAngle = Math.min(92, (delta / 135) * 90);
    angleRef.current = nextAngle;
    setAngle(nextAngle);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    const startX = dragStartXRef.current;
    dragStartXRef.current = null;

    const moved = startX !== null ? Math.abs(e.clientX - startX) : 0;
    // Tap (<8px) OR pushed past 16° -> swing fully open with momentum!
    if (moved < 8 || angleRef.current >= 16) {
      if (!didSoundRef.current) {
        didSoundRef.current = true;
        playDoorLatchSound();
      }
      velRef.current = Math.max(velRef.current, 80);
      targetRef.current = 108;
      onTriggerOpen();
    } else {
      // Gently spring shut if barely nudged
      targetRef.current = 0;
    }
  };

  // Lambertian lighting: door face darkens slightly as it swings inward away from front light
  const rad = (angle * Math.PI) / 180;
  const faceBrightness = Math.max(0.58, 0.68 + 0.32 * Math.cos(rad));
  const openRatio = Math.min(1, angle / 100);

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative w-full h-full flex items-center justify-center overflow-hidden touch-none select-none cursor-pointer"
      style={{ perspective: '920px', transformStyle: 'preserve-3d' }}
    >
      {/* Interior Ambient Shadow Clearing as Angle Opens */}
      <div
        className="pointer-events-none absolute inset-0 bg-stone-950 z-0 transition-opacity duration-150"
        style={{ opacity: Math.max(0, 0.7 * (1 - openRatio * 1.15)) }}
      />

      {/* Warm Sanctuary Light Spilling Through Widening Door Gap */}
      <div
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-10"
        style={{
          width: `${Math.max(4, openRatio * 280)}px`,
          opacity: openRatio > 0.02 ? Math.max(0, 0.85 * (1 - openRatio * 0.75)) : 0,
          background:
            'radial-gradient(ellipse at center, rgba(255, 240, 200, 0.85) 0%, transparent 72%)',
          filter: 'blur(10px)',
        }}
      />

      {/* LEFT 3D HINGED DOOR LEAF (Pinned strictly to Left Jamb 0% 50%) */}
      <div
        style={{
          transform: `rotateY(${angle}deg)`,
          transformOrigin: '0% 50%',
          transformStyle: 'preserve-3d',
          backgroundImage: doorImageUrl ? `url(${doorImageUrl})` : fallbackGradientLeft,
          backgroundSize: '200% 100%',
          backgroundPosition: 'left center',
          filter: `brightness(${faceBrightness.toFixed(3)})`,
          borderRight: `2px solid ${borderColor}`,
          boxShadow:
            angle > 2
              ? `${Math.round(14 + openRatio * 24)}px 0 ${Math.round(28 + openRatio * 28)}px rgba(0,0,0,0.68)`
              : 'inset -6px 0 18px rgba(0,0,0,0.35)',
        }}
        className="w-1/2 h-full relative z-20 flex flex-col items-end justify-center will-change-transform"
      >
        {/* Solid 16px Wooden/Brass Door Slab Thickness Edge */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 right-0 w-4"
          style={{
            transform: 'rotateY(-90deg)',
            transformOrigin: 'right center',
            background: 'linear-gradient(180deg, #5e3814 0%, #8f6224 45%, #3d2109 100%)',
            borderLeft: '1px solid rgba(255, 224, 150, 0.35)',
          }}
        />
        {leftOverlay}
      </div>

      {/* RIGHT 3D HINGED DOOR LEAF (Pinned strictly to Right Jamb 100% 50%) */}
      <div
        style={{
          transform: `rotateY(${-angle}deg)`,
          transformOrigin: '100% 50%',
          transformStyle: 'preserve-3d',
          backgroundImage: doorImageUrl ? `url(${doorImageUrl})` : fallbackGradientRight,
          backgroundSize: '200% 100%',
          backgroundPosition: 'right center',
          filter: `brightness(${faceBrightness.toFixed(3)})`,
          borderLeft: `2px solid ${borderColor}`,
          boxShadow:
            angle > 2
              ? `-${Math.round(14 + openRatio * 24)}px 0 ${Math.round(28 + openRatio * 28)}px rgba(0,0,0,0.68)`
              : 'inset 6px 0 18px rgba(0,0,0,0.35)',
        }}
        className="w-1/2 h-full relative z-20 flex flex-col items-start justify-center will-change-transform"
      >
        {/* Solid 16px Wooden/Brass Door Slab Thickness Edge */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 left-0 w-4"
          style={{
            transform: 'rotateY(90deg)',
            transformOrigin: 'left center',
            background: 'linear-gradient(180deg, #5e3814 0%, #8f6224 45%, #3d2109 100%)',
            borderRight: '1px solid rgba(255, 224, 150, 0.35)',
          }}
        />
        {rightOverlay}
      </div>

      {/* Center Overlay (e.g. Guest Pill / Threshold Seal) */}
      {centerOverlay && (
        <motion.div
          animate={{ opacity: isOpening || angle > 10 ? 0 : 1, scale: angle > 10 ? 1.08 : 1 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-0 z-30"
        >
          {centerOverlay}
        </motion.div>
      )}
    </div>
  );
};
