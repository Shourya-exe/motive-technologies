'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export const BrandIntroLoader: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [animatingOut, setAnimatingOut] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setMounted(true);

    // Hold the splash animation for ~1.4 seconds, then trigger smooth fade-out
    const fadeTimer = setTimeout(() => {
      setAnimatingOut(true);
    }, 1400);

    // Completely remove from DOM once the 700ms fade transition finishes
    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 2100);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  // Allow clicking anywhere to skip immediately if preferred
  const handleDismiss = () => {
    setAnimatingOut(true);
    setTimeout(() => setVisible(false), 400);
  };

  if (!mounted || !visible) return null;

  return (
    <div
      onClick={handleDismiss}
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070709] cursor-pointer select-none transition-all duration-700 ease-out ${
        animatingOut
          ? 'opacity-0 scale-[1.03] pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
    >
      {/* Ambient Pulsing Red Glow Core */}
      <div className="absolute w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#E50914]/15 blur-[120px] pointer-events-none animate-pulse" />

      {/* Center Branded Presentation */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center">
        
        {/* Motive Technologies 3D Emblem with Glowing Ring */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 mb-5 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[#E50914]/20 blur-xl animate-ping opacity-60" />
          <Image
            src="/images/motive-logo.png"
            alt="Motive Technologies"
            width={112}
            height={62}
            className="w-auto h-auto max-w-full max-h-full object-contain drop-shadow-[0_0_30px_rgba(229,9,20,0.6)] animate-in fade-in zoom-in-95 duration-500"
            priority
          />
        </div>

        {/* Eyebrow Status */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-3 animate-in fade-in slide-in-from-bottom-2 duration-700">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] shadow-[0_0_8px_#E50914]" />
          <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-300 font-semibold">
            INTELLIGENT SYSTEMS
          </span>
        </div>

        {/* Brand Typographic Title */}
        <div className="flex items-center gap-2 sm:gap-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight animate-in fade-in slide-in-from-bottom-3 duration-700">
          <span className="text-white drop-shadow-sm">MOTIVE</span>
          <span className="text-zinc-400 font-bold">TECHNOLOGIES</span>
        </div>

        {/* Subline Tagline */}
        <p className="text-[11px] sm:text-xs font-medium tracking-widest text-zinc-400 uppercase mt-2 animate-in fade-in slide-in-from-bottom-4 duration-700">
          INNOVATE &bull; AUTOMATE &bull; TRANSFORM
        </p>

        {/* Sleek Laser Energy Progress Bar */}
        <div className="w-44 sm:w-52 h-[2px] bg-zinc-800/80 rounded-full mt-6 overflow-hidden relative">
          <div className="h-full w-full bg-gradient-to-r from-transparent via-[#E50914] to-white rounded-full animate-progress-line shadow-[0_0_8px_#E50914]" />
        </div>
      </div>

      <style jsx>{`
        @keyframes progressLine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-progress-line {
          animation: progressLine 1.3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
};
