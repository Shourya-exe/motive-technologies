'use client';

import React, { useState } from 'react';
import { Monitor, Smartphone, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { calculateScoreStrokeOffset } from './homeVisualLogic';

interface DeviceTelemetry {
  label: string;
  scores: { label: string; score: number }[];
  waterfall: { stage: string; motiveMs: number; legacyMs: number; motiveLabel: string; legacyLabel: string }[];
  lcp: string;
  ttfb: string;
}

const TELEMETRY: Record<'desktop' | 'mobile', DeviceTelemetry> = {
  desktop: {
    label: 'Desktop Edge SSR (1440px)',
    lcp: '0.54s',
    ttfb: '14ms',
    scores: [
      { label: 'Performance', score: 99 },
      { label: 'Accessibility', score: 100 },
      { label: 'Best Practices', score: 100 },
      { label: 'SEO', score: 100 },
    ],
    waterfall: [
      { stage: 'Server Response (TTFB)', motiveMs: 8, legacyMs: 64, motiveLabel: '14ms', legacyLabel: '780ms' },
      { stage: 'First Contentful Paint', motiveMs: 18, legacyMs: 78, motiveLabel: '0.24s', legacyLabel: '1.9s' },
      { stage: 'Largest Contentful Paint', motiveMs: 26, legacyMs: 96, motiveLabel: '0.54s', legacyLabel: '4.1s' },
    ],
  },
  mobile: {
    label: 'Mobile 4G Viewport (390px)',
    lcp: '0.78s',
    ttfb: '22ms',
    scores: [
      { label: 'Performance', score: 97 },
      { label: 'Accessibility', score: 100 },
      { label: 'Best Practices', score: 100 },
      { label: 'SEO', score: 100 },
    ],
    waterfall: [
      { stage: 'Server Response (TTFB)', motiveMs: 11, legacyMs: 70, motiveLabel: '22ms', legacyLabel: '920ms' },
      { stage: 'First Contentful Paint', motiveMs: 22, legacyMs: 84, motiveLabel: '0.38s', legacyLabel: '2.6s' },
      { stage: 'Largest Contentful Paint', motiveMs: 32, legacyMs: 98, motiveLabel: '0.78s', legacyLabel: '5.3s' },
    ],
  },
};

export const HomeWebPerformancePreview: React.FC = () => {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const data = TELEMETRY[device];
  const radius = 22;
  const circumference = Number((2 * Math.PI * radius).toFixed(2));

  return (
    <div
      data-testid="home-web-performance-preview"
      className="w-full min-h-[520px] bg-[#0B0D11] text-white rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col justify-between"
    >
      {/* Top Browser Chrome */}
      <div className="px-4 sm:px-5 py-3 bg-[#12151C] border-b border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          </div>
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-md bg-black/50 border border-white/10 font-mono text-[11px] text-zinc-300 truncate">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">https://platform.motive.build</span>
          </div>
        </div>

        {/* Desktop / Mobile Switcher */}
        <div
          role="tablist"
          aria-label="Viewport audit mode"
          className="inline-flex items-center gap-1 p-1 bg-black/50 border border-white/10 rounded-lg shrink-0"
        >
          <button
            role="tab"
            aria-selected={device === 'desktop'}
            type="button"
            onClick={() => setDevice('desktop')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              device === 'desktop'
                ? 'bg-white text-zinc-950 font-semibold'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </button>
          <button
            role="tab"
            aria-selected={device === 'mobile'}
            type="button"
            onClick={() => setDevice('mobile')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              device === 'mobile'
                ? 'bg-white text-zinc-950 font-semibold'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      {/* Main Visual Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        {/* Top Row: Live SVG Lighthouse Gauges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {data.scores.map((item) => {
            const offset = calculateScoreStrokeOffset(item.score, radius);
            return (
              <div
                key={item.label}
                className="rounded-xl bg-[#131720] border border-white/10 p-3 flex flex-col items-center justify-center text-center"
              >
                <div className="relative w-14 h-14 flex items-center justify-center">
                  <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
                    <circle
                      cx="28"
                      cy="28"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="4"
                    />
                    <circle
                      cx="28"
                      cy="28"
                      r={radius}
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <span className="absolute font-mono text-sm font-bold text-emerald-400 tabular-nums">
                    {item.score}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-zinc-300 mt-1.5">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Middle Row: Visual UI Layout Preview + Load Waterfall Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
          {/* Left: Visual App Wireframe */}
          <div className="sm:col-span-5 rounded-xl bg-[#131720] border border-white/10 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mb-3">
              <span>{device === 'desktop' ? 'Responsive Grid' : 'Mobile Frame'}</span>
              <span className="text-emerald-400 font-semibold">CLS 0.00</span>
            </div>

            <div
              className={`mx-auto rounded-lg bg-[#0B0D11] border border-zinc-700/80 p-3 space-y-2.5 transition-all duration-300 ${
                device === 'mobile' ? 'w-[140px]' : 'w-full'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="h-2 w-12 rounded bg-[#E50914]" />
                <div className="flex gap-1">
                  <div className="h-1.5 w-4 rounded bg-zinc-700" />
                  <div className="h-1.5 w-4 rounded bg-zinc-700" />
                </div>
              </div>
              <div className="h-3 w-4/5 rounded bg-white/90" />
              <div className="h-2 w-3/5 rounded bg-zinc-600" />
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <div className="h-10 rounded bg-emerald-500/15 border border-emerald-500/30" />
                <div className="h-10 rounded bg-white/[0.06] border border-white/10" />
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-zinc-400 tabular-nums">
              <span>TTFB {data.ttfb}</span>
              <span className="text-white font-semibold">LCP {data.lcp}</span>
            </div>
          </div>

          {/* Right: Visual Load Waterfall Comparison */}
          <div className="sm:col-span-7 rounded-xl bg-[#131720] border border-white/10 p-4 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-white">Load Speed Waterfall</span>
              <div className="flex items-center gap-3 text-[10px] font-mono">
                <span className="text-emerald-400">Motive</span>
                <span className="text-zinc-500">Typical Site</span>
              </div>
            </div>

            <div className="space-y-3">
              {data.waterfall.map((row) => (
                <div key={row.stage} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-300">{row.stage}</span>
                    <span className="font-mono tabular-nums">
                      <span className="text-emerald-400 font-bold">{row.motiveLabel}</span>
                      <span className="text-zinc-600 mx-1.5">vs</span>
                      <span className="text-zinc-500">{row.legacyLabel}</span>
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-2 w-full rounded-full bg-black/50 overflow-hidden">
                      <div
                        style={{ width: `${row.motiveMs}%` }}
                        className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                      />
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-black/50 overflow-hidden">
                      <div
                        style={{ width: `${row.legacyMs}%` }}
                        className="h-full rounded-full bg-zinc-600/80 transition-all duration-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Telemetry */}
        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{data.label}</span>
          </span>
          <span className="text-zinc-300">Next.js 15 &middot; React Server Components</span>
        </div>
      </div>
    </div>
  );
};
