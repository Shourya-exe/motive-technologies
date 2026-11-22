'use client';

import React from 'react';
import { Gauge, CheckCircle2, ShieldCheck, Zap, Sparkles, Smartphone } from 'lucide-react';

export const WebsiteSpeedVisual: React.FC = () => {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-7 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-zinc-800/80">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold">
            GOOGLE LIGHTHOUSE // CORE WEB VITALS TELEMETRY
          </span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-emerald-400">
          Mobile &bull; 100/100
        </span>
      </div>

      {/* Lighthouse Circular Score Row */}
      <div className="relative z-10 grid grid-cols-4 gap-2 mb-5">
        {[
          { label: 'Performance', score: '100', color: 'text-emerald-400 border-emerald-500' },
          { label: 'Accessibility', score: '100', color: 'text-emerald-400 border-emerald-500' },
          { label: 'Best Practices', score: '100', color: 'text-emerald-400 border-emerald-500' },
          { label: 'SEO & Schema', score: '100', color: 'text-emerald-400 border-emerald-500' },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl">
            <div className={`w-12 h-12 rounded-full border-2 ${item.color} flex items-center justify-center font-mono font-extrabold text-lg mb-1 shadow-md shadow-emerald-500/10`}>
              {item.score}
            </div>
            <span className="text-[10px] font-mono text-zinc-400 text-center">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Core Web Vitals Real Metrics */}
      <div className="relative z-10 bg-black/70 border border-zinc-800 rounded-xl p-4 space-y-2.5 font-mono text-xs mb-4">
        <div className="flex items-center justify-between text-zinc-400 pb-1.5 border-b border-zinc-800 text-[10px]">
          <span>CORE WEB VITALS BENCHMARKS</span>
          <span className="text-emerald-400">&bull; All Metrics Good</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-center">
          <div className="p-2 rounded bg-zinc-900/50 border border-zinc-800">
            <span className="text-[10px] text-zinc-500 block">LCP (Largest Contentful)</span>
            <span className="text-emerald-400 font-bold text-sm">0.72s</span>
            <span className="text-[9px] text-zinc-500 block mt-0.5">Target: &lt; 2.5s</span>
          </div>
          <div className="p-2 rounded bg-zinc-900/50 border border-zinc-800">
            <span className="text-[10px] text-zinc-500 block">INP (Interaction Speed)</span>
            <span className="text-emerald-400 font-bold text-sm">28ms</span>
            <span className="text-[9px] text-zinc-500 block mt-0.5">Target: &lt; 200ms</span>
          </div>
          <div className="p-2 rounded bg-zinc-900/50 border border-zinc-800">
            <span className="text-[10px] text-zinc-500 block">CLS (Layout Shift)</span>
            <span className="text-emerald-400 font-bold text-sm">0.000</span>
            <span className="text-[9px] text-zinc-500 block mt-0.5">Zero Visual Shift</span>
          </div>
          <div className="p-2 rounded bg-zinc-900/50 border border-zinc-800">
            <span className="text-[10px] text-zinc-500 block">TTFB (Server Response)</span>
            <span className="text-emerald-400 font-bold text-sm">118ms</span>
            <span className="text-[9px] text-zinc-500 block mt-0.5">Vercel Edge</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5 text-zinc-400">
          <Zap className="w-3.5 h-3.5 text-emerald-400" />
          Next.js 15 &bull; React Server Components &bull; Tailwind CSS
        </span>
        <span className="text-emerald-400">100% Mobile Optimized</span>
      </div>
    </div>
  );
};
