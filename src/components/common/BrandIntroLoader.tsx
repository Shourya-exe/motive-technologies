'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import {
  DEFAULT_INTRO_TIMELINE,
  IntroPhase,
  shouldSkipIntro,
} from './introTimeline';

export const BrandIntroLoader: React.FC = () => {
  const [phase, setPhase] = useState<IntroPhase>('badge');
  const dismissTimerRef = useRef<number | null>(null);

  const dismissNow = useCallback(() => {
    setPhase((prev) => (prev === 'done' ? 'done' : 'exit'));
    if (dismissTimerRef.current !== null) {
      window.clearTimeout(dismissTimerRef.current);
    }
    dismissTimerRef.current = window.setTimeout(() => setPhase('done'), 320);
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

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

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
    const tDone = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      setPhase('done');
    }, DEFAULT_INTRO_TIMELINE.doneAtMs);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        document.body.style.overflow = previousOverflow;
        dismissNow();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(tReveal);
      window.clearTimeout(tLift);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
      if (dismissTimerRef.current !== null) {
        window.clearTimeout(dismissTimerRef.current);
      }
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
          {/* Stage 1: Crisp White Rounded Square Brand Tile */}
          <div
            className={`absolute w-[78px] h-[78px] sm:w-[88px] sm:h-[88px] rounded-[20px] bg-white shadow-[0_14px_45px_rgba(255,255,255,0.16)] flex items-center justify-center p-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
              isBadge
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-50 pointer-events-none'
            }`}
          >
            <Image
              src="/images/motive-logo.png"
              alt="Motive Technologies"
              width={56}
              height={32}
              priority
              className="w-auto h-auto max-w-full object-contain"
            />
          </div>

          {/* Stage 2 -> 3: Crisp Monochrome Circular Architectural Disc */}
          <div
            className={`absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border border-white/20 bg-[#141519] shadow-[0_0_50px_rgba(255,255,255,0.08)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
              isReveal
                ? 'opacity-100 scale-100 translate-y-2'
                : isLift || isExit
                ? 'opacity-0 scale-75 translate-y-3'
                : 'opacity-0 scale-50 translate-y-2'
            }`}
          >
            {/* High-contrast monochrome architectural & orbital network grid */}
            <svg
              viewBox="0 0 128 128"
              className="w-full h-full opacity-80"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="64" cy="64" r="56" stroke="#52525B" strokeWidth="0.9" strokeDasharray="3 4" />
              <circle cx="64" cy="64" r="40" stroke="#71717A" strokeOpacity="0.65" strokeWidth="0.9" />
              <circle cx="64" cy="64" r="22" stroke="#A1A1AA" strokeOpacity="0.55" strokeWidth="1" />
              <line x1="6" y1="64" x2="122" y2="64" stroke="#3F3F46" strokeWidth="1" />
              <line x1="64" y1="6" x2="64" y2="122" stroke="#3F3F46" strokeWidth="1" />
              <line x1="16" y1="30" x2="112" y2="98" stroke="#71717A" strokeOpacity="0.55" strokeWidth="1" />
              <line x1="20" y1="102" x2="108" y2="24" stroke="#52525B" strokeOpacity="0.6" strokeWidth="1" />
              <line x1="36" y1="12" x2="92" y2="116" stroke="#3F3F46" strokeOpacity="0.55" strokeWidth="0.85" />
              <circle cx="64" cy="64" r="4" fill="#E50914" fillOpacity="0.85" />
            </svg>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_36%,rgba(0,0,0,0.88)_100%)]" />
          </div>

          {/* Stage 2 -> 3: Floating High-Contrast Motive Emblem gliding up-left on lift */}
          <div
            className={`relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] bg-white border border-white/80 shadow-[0_12px_32px_rgba(0,0,0,0.9),0_0_24px_rgba(255,255,255,0.18)] flex items-center justify-center p-2.5 transition-all will-change-transform ${
              isBadge
                ? 'opacity-0 scale-75 translate-y-2 duration-300'
                : isReveal
                ? 'opacity-100 scale-100 -translate-y-3 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                : 'opacity-0 scale-[0.55] -translate-x-[26vw] -translate-y-[34vh] duration-[780ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
            }`}
          >
            <Image
              src="/images/motive-logo.png"
              alt="Motive Technologies Emblem"
              width={44}
              height={25}
              priority
              className="w-auto h-auto max-w-full object-contain"
            />
          </div>
        </div>

        {/* Stage 2 -> 3 -> 4: Crisp Centered Brand Lockup (holds cleanly alone during lift beat) */}
        <div
          className={`mt-3 flex flex-col items-center text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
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
          <h2 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            Motive Technologies
          </h2>
          <p className="mt-1 text-[10px] sm:text-xs font-medium text-zinc-400 tracking-[0.16em] uppercase">
            Innovate &middot; Automate &middot; Transform
          </p>
        </div>
      </div>
    </div>
  );
};
