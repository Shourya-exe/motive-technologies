'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {
  DEFAULT_INTRO_TIMELINE,
  IntroPhase,
  shouldSkipIntro,
} from './introTimeline';

export const BrandIntroLoader: React.FC = () => {
  const [phase, setPhase] = useState<IntroPhase>('badge');

  const dismissNow = useCallback(() => {
    setPhase((prev) => (prev === 'done' ? 'done' : 'exit'));
    window.setTimeout(() => setPhase('done'), 320);
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      shouldSkipIntro({
        prefersReducedMotion,
        search: typeof window !== 'undefined' ? window.location.search : '',
      })
    ) {
      setPhase('done');
      return;
    }

    const tReveal = window.setTimeout(
      () => setPhase('reveal'),
      DEFAULT_INTRO_TIMELINE.revealAtMs
    );
    const tLift = window.setTimeout(
      () => setPhase('lift'),
      DEFAULT_INTRO_TIMELINE.liftAtMs
    );
    const tExit = window.setTimeout(
      () => setPhase('exit'),
      DEFAULT_INTRO_TIMELINE.exitAtMs
    );
    const tDone = window.setTimeout(
      () => setPhase('done'),
      DEFAULT_INTRO_TIMELINE.doneAtMs
    );

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissNow();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(tReveal);
      window.clearTimeout(tLift);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dismissNow]);

  if (phase === 'done') return null;

  const isBadge = phase === 'badge';
  const isReveal = phase === 'reveal';
  const isLift = phase === 'lift';
  const isExit = phase === 'exit';

  return (
    <div
      data-testid="brand-intro-loader"
      data-phase={phase}
      onClick={dismissNow}
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black cursor-pointer select-none overflow-hidden transition-opacity duration-500 ease-out will-change-[opacity] ${
        isExit ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Center Choreographed Stage */}
      <div className="relative flex flex-col items-center justify-center w-full max-w-md px-6">
        {/* Emblem & Circular Orbital Disc Stack */}
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
          {/* Stage 1: Crisp White Rounded Square Brand Tile (mirrors UC opening frame) */}
          <div
            className={`absolute w-[76px] h-[76px] sm:w-[86px] sm:h-[86px] rounded-[20px] bg-white shadow-[0_14px_45px_rgba(255,255,255,0.14)] flex items-center justify-center p-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
              isBadge
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-50 pointer-events-none'
            }`}
          >
            <Image
              src="/images/motive-logo.png"
              alt="Motive Technologies"
              width={64}
              height={36}
              priority
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Stage 2 -> 3: Circular Architectural Grid Disc (monochrome orbital surface beneath logo) */}
          <div
            className={`absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-white/15 bg-[#0C0D10] shadow-[0_0_40px_rgba(255,255,255,0.06)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
              isReveal
                ? 'opacity-100 scale-100 translate-y-2'
                : isLift || isExit
                ? 'opacity-0 scale-75 translate-y-3'
                : 'opacity-0 scale-50 translate-y-2'
            }`}
          >
            {/* Subtle architectural network lines inside the circular disc */}
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full opacity-55"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="60" cy="60" r="52" stroke="#3F3F46" strokeWidth="0.75" strokeDasharray="3 4" />
              <circle cx="60" cy="60" r="34" stroke="#52525B" strokeWidth="0.75" />
              <circle cx="60" cy="60" r="16" stroke="#E50914" strokeOpacity="0.55" strokeWidth="1" />
              <line x1="8" y1="60" x2="112" y2="60" stroke="#27272A" strokeWidth="1" />
              <line x1="60" y1="8" x2="60" y2="112" stroke="#27272A" strokeWidth="1" />
              <line x1="20" y1="26" x2="100" y2="94" stroke="#3F3F46" strokeOpacity="0.6" strokeWidth="0.85" />
              <line x1="22" y1="96" x2="98" y2="24" stroke="#3F3F46" strokeOpacity="0.45" strokeWidth="0.85" />
              <circle cx="60" cy="60" r="3" fill="#E50914" />
            </svg>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_42%,rgba(0,0,0,0.85)_100%)]" />
          </div>

          {/* Stage 2 -> 3: Floating Motive Emblem that settles over the disc, then glides up-left toward navbar */}
          <div
            className={`relative z-10 w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl bg-[#111216] border border-white/20 shadow-[0_14px_34px_rgba(0,0,0,0.85)] flex items-center justify-center p-2.5 transition-all will-change-transform ${
              isBadge
                ? 'opacity-0 scale-75 translate-y-2 duration-300'
                : isReveal
                ? 'opacity-100 scale-100 -translate-y-2 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                : 'opacity-0 scale-50 -translate-x-[28vw] -translate-y-[34vh] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
            }`}
          >
            <Image
              src="/images/motive-logo.png"
              alt="Motive Technologies Emblem"
              width={56}
              height={32}
              priority
              className="w-full h-auto object-contain drop-shadow-[0_2px_10px_rgba(229,9,20,0.35)]"
            />
          </div>
        </div>

        {/* Stage 2 -> 3 -> 4: Crisp Centered Brand Lockup (stays centered cleanly during lift beat) */}
        <div
          className={`mt-4 flex flex-col items-center text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            isBadge
              ? 'opacity-0 translate-y-3'
              : isExit
              ? 'opacity-0 -translate-y-2'
              : 'opacity-100 translate-y-0'
          }`}
        >
          <span className="text-[11px] sm:text-xs font-medium text-zinc-400 tracking-wide">
            Welcome to
          </span>
          <h2 className="mt-1 text-lg sm:text-2xl font-extrabold tracking-tight text-white">
            Motive Technologies
          </h2>
          <p className="mt-1 text-[11px] sm:text-xs font-medium text-zinc-400 tracking-[0.14em] uppercase">
            Innovate &middot; Automate &middot; Transform
          </p>
        </div>
      </div>
    </div>
  );
};
