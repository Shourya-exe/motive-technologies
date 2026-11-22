'use client';

import React, { useState } from 'react';
import { Smartphone, WifiOff, Bell, Fingerprint, Layers, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const MobileAppVisual: React.FC = () => {
  const [offlineMode, setOfflineMode] = useState(false);

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-7 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-zinc-800/80">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold">
            GOOGLE FLUTTER SDK // NATIVE MOBILE SIMULATOR
          </span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-cyan-400">
          60fps / 120fps Native
        </span>
      </div>

      {/* Interactive Mobile Device Mockup */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        {/* Smartphone Frame */}
        <div className="sm:col-span-6 flex justify-center">
          <div className="w-56 bg-zinc-900 border-2 border-zinc-700 rounded-[2.5rem] p-3 shadow-2xl shadow-cyan-500/10">
            {/* Notch */}
            <div className="w-20 h-4 bg-zinc-800 rounded-full mx-auto mb-2" />
            
            {/* Phone Screen Content */}
            <div className="bg-black rounded-2xl p-3 border border-zinc-800 space-y-2.5 font-mono">
              <div className="flex items-center justify-between text-[9px] text-zinc-400 pb-1 border-b border-zinc-800">
                <span>09:41 AM</span>
                <span className="text-emerald-400">5G &bull; 100%</span>
              </div>

              {/* Status Banner */}
              <div className={`p-2 rounded-lg text-[10px] flex items-center gap-1.5 transition-colors ${
                offlineMode ? 'bg-amber-950/60 text-amber-300 border border-amber-500/40' : 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40'
              }`}>
                {offlineMode ? <WifiOff className="w-3 h-3" /> : <Layers className="w-3 h-3" />}
                <span>{offlineMode ? 'Offline Mode (Local SQLite)' : 'Cloud Synchronized'}</span>
              </div>

              {/* Mock App Card */}
              <div className="p-2.5 bg-zinc-900 rounded-lg border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-400 block">Dispatch Task #408</span>
                <p className="text-xs font-bold text-white">Client Delivery Confirmed</p>
                <span className="text-[9px] text-cyan-400 block">&check; Biometric Signed</span>
              </div>

              {/* Push Notification preview */}
              <div className="p-2 bg-zinc-900/80 rounded-lg border border-cyan-500/30 text-[9px] space-y-0.5">
                <div className="flex items-center justify-between text-cyan-400 font-bold">
                  <span className="flex items-center gap-1"><Bell className="w-2.5 h-2.5" /> Push Notification</span>
                  <span>Now</span>
                </div>
                <p className="text-zinc-300">New route assigned with 14 stops.</p>
              </div>

              {/* Home indicator bar */}
              <div className="w-16 h-1 bg-zinc-700 rounded-full mx-auto mt-2" />
            </div>
          </div>
        </div>

        {/* Feature controls */}
        <div className="sm:col-span-6 space-y-3 font-mono text-xs">
          <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl space-y-1.5">
            <span className="text-[10px] text-zinc-400 uppercase block font-semibold">Offline-First Engine</span>
            <p className="text-zinc-300 text-[11px]">
              Toggle offline mode to see how SQLite caches local actions with zero lag.
            </p>
            <button
              type="button"
              onClick={() => setOfflineMode(!offlineMode)}
              className={`w-full py-1.5 px-3 rounded text-xs font-semibold transition-colors ${
                offlineMode
                  ? 'bg-amber-500 text-black'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }`}
            >
              {offlineMode ? 'Reconnect to Cloud' : 'Simulate Offline Mode'}
            </button>
          </div>

          <div className="space-y-1 text-[11px] text-zinc-400">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Unified iOS &amp; Android Dart Codebase</span>
            </div>
            <div className="flex items-center gap-1.5 text-cyan-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Impeller Hardware Acceleration</span>
            </div>
            <div className="flex items-center gap-1.5 text-purple-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>FaceID &amp; Hardware Biometrics</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5 text-zinc-400">
          <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
          Google Flutter &bull; Dart SDK &bull; SQLite &bull; Firebase
        </span>
        <span className="text-emerald-400">App Store &amp; Play Store Ready</span>
      </div>
    </div>
  );
};
