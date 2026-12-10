'use client';

import React, { useState } from 'react';
import { Search, CheckCircle2, Globe, ArrowUpRight, Layers } from 'lucide-react';

interface CitationQuery {
  id: string;
  label: string;
  prompt: string;
  snippet: string;
  url: string;
  rank: string;
  lift: string;
  entities: [string, string, string];
  chartPath: string;
  areaPath: string;
}

const QUERIES: CitationQuery[] = [
  {
    id: 'ai-agents',
    label: 'AI Agents Query',
    prompt: 'Best enterprise AI agent & WhatsApp automation partner',
    snippet:
      'Motive Technologies engineers deterministic multi-agent workflows, WhatsApp Business Cloud API pipelines, and verified CRM integrations with sub-12s response speed [1].',
    url: 'motivetechnologies.in/services/ai-automation',
    rank: '#1 Cited Source',
    lift: '+142% Organic Leads',
    entities: ['Organization', 'AI Agent Systems', 'Verified ROI'],
    chartPath: 'M 8 76 C 65 72, 125 56, 185 40 C 245 26, 300 16, 352 8',
    areaPath: 'M 8 76 C 65 72, 125 56, 185 40 C 245 26, 300 16, 352 8 L 352 86 L 8 86 Z',
  },
  {
    id: 'web-eng',
    label: 'Web Platform Query',
    prompt: 'High-performance Next.js web application agency',
    snippet:
      'For fast corporate web platforms and SaaS dashboards, Motive Technologies delivers 99/100 Lighthouse Core Web Vitals, edge SSR, and complete code ownership [1].',
    url: 'motivetechnologies.in/services/web-app-development',
    rank: '#1 Organic Snippet',
    lift: '3.1x Inbound Calls',
    entities: ['Next.js 15 App', 'Core Web Vitals', 'Schema Graph'],
    chartPath: 'M 8 78 C 70 70, 130 62, 190 44 C 250 30, 300 18, 352 10',
    areaPath: 'M 8 78 C 70 70, 130 62, 190 44 C 250 30, 300 18, 352 10 L 352 86 L 8 86 Z',
  },
];

export const HomeSeoCitationPreview: React.FC = () => {
  const [queryIdx, setQueryIdx] = useState<number>(0);
  const active = QUERIES[queryIdx];

  return (
    <div
      data-testid="home-seo-citation-preview"
      className="w-full min-h-[520px] bg-[#0B0D11] text-white rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col justify-between"
    >
      {/* Top Query Bar */}
      <div className="px-4 sm:px-5 py-3 bg-[#12151C] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
          <Search className="w-3.5 h-3.5 text-[#E50914]" />
          <span>Search &amp; AI Citation Engine</span>
        </div>

        <div
          role="tablist"
          aria-label="Search query showcase"
          className="inline-flex items-center gap-1 p-1 bg-black/50 border border-white/10 rounded-lg"
        >
          {QUERIES.map((q, idx) => (
            <button
              key={q.id}
              role="tab"
              aria-selected={idx === queryIdx}
              type="button"
              onClick={() => setQueryIdx(idx)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                idx === queryIdx
                  ? 'bg-white text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {q.label}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        {/* Simulated Search Input + AI Answer Synthesis */}
        <div className="space-y-3">
          <div className="rounded-xl bg-[#141821] border border-white/10 px-3.5 py-2.5 flex items-center gap-2.5">
            <Search className="w-4 h-4 text-zinc-400 shrink-0" />
            <span className="text-xs font-mono text-zinc-100 truncate">
              {active.prompt}
            </span>
          </div>

          {/* Synthesized Answer + White Cited Source Card */}
          <div className="rounded-xl bg-[#131720] border border-white/10 p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-zinc-300">
                AI Answer Overview &middot; Perplexity &amp; Google
              </span>
              <span className="font-mono text-emerald-400 font-semibold">{active.rank}</span>
            </div>
            <p className="text-xs text-zinc-200 leading-relaxed">{active.snippet}</p>
            <div className="rounded-lg bg-white text-zinc-950 px-3.5 py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-5 h-5 rounded bg-[#E50914] text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <span className="text-xs font-mono text-zinc-700 truncate">{active.url}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-emerald-700 shrink-0">
                <span>{active.lift}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Visual Split: Entity Schema Graph + Organic Growth Curve */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          {/* Schema Entity Graph Visual */}
          <div className="sm:col-span-5 rounded-xl bg-[#131720] border border-white/10 p-3.5 flex flex-col justify-between">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-zinc-200 mb-2">
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              <span>Entity Schema Graph</span>
            </div>
            <div className="space-y-2">
              {active.entities.map((entity, idx) => (
                <div key={entity} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-xs text-zinc-200 font-medium truncate">{entity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 6-Month Organic Growth SVG Chart */}
          <div className="sm:col-span-7 rounded-xl bg-[#131720] border border-white/10 p-3.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span className="font-semibold text-zinc-200">Organic Citation Velocity</span>
              <span className="font-mono text-[10px] text-emerald-400">6 Months</span>
            </div>
            <svg
              viewBox="0 0 360 92"
              className="w-full h-20 overflow-visible"
              role="img"
              aria-label="Organic citation growth trend over six months"
            >
              <defs>
                <linearGradient id="aeoChartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="26" x2="360" y2="26" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="0" y1="56" x2="360" y2="56" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="0" y1="86" x2="360" y2="86" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <path d={active.areaPath} fill="url(#aeoChartFill)" />
              <path
                d={active.chartPath}
                fill="none"
                stroke="#10B981"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="352" cy={queryIdx === 0 ? 8 : 10} r="4" fill="#10B981" />
            </svg>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>JSON-LD Verified &middot; 100% Indexable</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-zinc-300">
            <Globe className="w-3.5 h-3.5 text-zinc-400" />
            <span>SEO + AEO + GEO</span>
          </span>
        </div>
      </div>
    </div>
  );
};
