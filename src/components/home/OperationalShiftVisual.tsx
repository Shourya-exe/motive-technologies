'use client';

import React, { useState, useRef, useCallback } from 'react';
import {
  FileSpreadsheet,
  MailWarning,
  Clock,
  AlertTriangle,
  Bot,
  CalendarCheck2,
  Database,
  MessageSquare,
  CheckCircle2,
  GripVertical,
  ArrowRight,
  Zap,
  XCircle,
} from 'lucide-react';
import {
  ShiftPreset,
  clampSplitPercent,
  getSplitForPreset,
  getPresetFromSplit,
} from './homeVisualLogic';

const PRESET_TABS: { id: ShiftPreset; label: string; shortLabel: string }[] = [
  { id: 'manual', label: 'Manual Chaos', shortLabel: 'Manual' },
  { id: 'split', label: 'Split Compare', shortLabel: 'Compare' },
  { id: 'automated', label: 'Motive Engine', shortLabel: 'Motive AI' },
];

const MOBILE_COMPARE_STAGES = [
  {
    step: '01',
    title: 'Inbound Lead Intake',
    beforeTitle: 'Scattered Leads',
    beforeBadge: '14 overdue',
    beforeItems: [
      { label: 'WhatsApp Chat', value: '6h lag' },
      { label: 'Missed Calls', value: 'No voicemail' },
      { label: 'Website Form', value: '4h 18m lag' },
    ],
    afterTitle: 'Unified Intake',
    afterBadge: '24/7 Live',
    afterItems: [
      { label: 'WhatsApp Cloud API', value: '2.1s' },
      { label: 'AI Voice Concierge', value: '0.3s' },
      { label: 'Web Inquiry Forms', value: '0.4s' },
    ],
  },
  {
    step: '02',
    title: 'Routing & Qualification',
    beforeTitle: 'leads_final_v4.xlsx',
    beforeBadge: 'Desynced',
    beforeSummary: '88% manual copy-paste load · #REF! errors & duplicates',
    beforeTouch: '40+ / day',
    afterTitle: 'Motive AI Core',
    afterBadge: 'Auto-Route',
    afterSummary: '100% grounded in your pricing & SOP docs',
    afterTouch: '0 / day',
  },
  {
    step: '03',
    title: 'CRM & Revenue Outcomes',
    beforeTitle: 'Revenue Leakage',
    beforeBadge: '-35% conv.',
    beforeBullets: [
      'Prospects pick faster rival',
      'Back-and-forth scheduling',
      'Delayed billing & follow-up',
    ],
    afterTitle: 'Synced Stack',
    afterBadge: 'Instant',
    afterBullets: [
      'CRM deal & summary logged',
      'Calendar slot confirmed',
      'Invoice & Slack triggered',
    ],
  },
] as const;

export const OperationalShiftVisual: React.FC = () => {
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activePreset: ShiftPreset = getPresetFromSplit(splitPercent);

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(clampSplitPercent(rawPercent));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handlePresetClick = (preset: ShiftPreset) => {
    setSplitPercent(getSplitForPreset(preset));
  };

  return (
    <div className="my-8 sm:my-12 rounded-2xl border border-zinc-200 bg-[#0B0C0F] text-white shadow-xl overflow-hidden">
      {/* Top Interactive Control Header */}
      <div className="px-4 sm:px-6 lg:px-7 py-3.5 sm:py-4 bg-[#111318] border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs min-w-0">
          <span className="font-semibold text-white tracking-tight">
            Before &amp; After Operations Architecture
          </span>
          <span className="text-zinc-600 hidden sm:inline" aria-hidden="true">&middot;</span>
          <span className="text-zinc-400 hidden lg:inline">
            Drag the divider or switch views to inspect the transformation
          </span>
          <span className="text-zinc-400 lg:hidden">
            Switch views to compare manual vs. automated workflows
          </span>
        </div>

        {/* Interactive Mode Switcher */}
        <div
          role="group"
          aria-label="Comparison view mode"
          className="grid grid-cols-3 lg:inline-flex items-center gap-1 p-1 bg-black/50 border border-white/10 rounded-lg w-full sm:w-auto self-start lg:self-auto"
        >
          {PRESET_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handlePresetClick(tab.id)}
              aria-pressed={activePreset === tab.id}
              className={`px-2.5 sm:px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-[34px] rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer text-center ${
                activePreset === tab.id
                  ? 'bg-white text-zinc-950 font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span className="sm:hidden">{tab.shortLabel}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* MOBILE & TABLET RESPONSIVE VIEW (< lg / < 1024px): Zero clipping, zero sliced text */}
      <div
        data-testid="operational-shift-responsive"
        data-mode={activePreset}
        className="lg:hidden relative overflow-hidden"
      >
        {activePreset === 'manual' && (
          <div className="relative bg-[#150D0F] p-4 sm:p-6 space-y-5">
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(229, 9, 20, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(229, 9, 20, 0.16) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
            <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-mono font-semibold text-red-400 tracking-wide">
                  Traditional Manual Friction
                </p>
                <p className="text-[11px] text-zinc-400 mt-0.5 tabular-nums">
                  4.2h reply lag &middot; Spreadsheet errors &middot; 35% drop-off
                </p>
              </div>
              <span className="text-[11px] font-mono text-red-400/75">Disconnected Stack</span>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Mobile Manual Card 1 */}
              <div className="rounded-xl bg-[#1E1417] border border-red-500/30 p-4 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-red-400 min-w-0">
                    <MailWarning className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">01. Scattered Leads</span>
                  </div>
                  <span className="text-[10px] font-mono text-red-400 shrink-0">14 overdue</span>
                </div>
                <div className="space-y-1.5 text-[11px] text-zinc-300">
                  <div className="flex items-center justify-between bg-black/45 rounded-md px-2.5 py-1.5 gap-2">
                    <span className="truncate">WhatsApp Chat</span>
                    <span className="font-mono text-red-400 tabular-nums shrink-0">6h lag</span>
                  </div>
                  <div className="flex items-center justify-between bg-black/45 rounded-md px-2.5 py-1.5 gap-2">
                    <span className="truncate">Missed Calls</span>
                    <span className="font-mono text-red-400 tabular-nums shrink-0">No voicemail</span>
                  </div>
                  <div className="flex items-center justify-between bg-black/45 rounded-md px-2.5 py-1.5 gap-2">
                    <span className="truncate">Website Form</span>
                    <span className="font-mono text-amber-400 tabular-nums shrink-0">4h 18m lag</span>
                  </div>
                </div>
              </div>

              {/* Mobile Manual Card 2 */}
              <div className="rounded-xl bg-[#221417] border border-red-500/45 p-4 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-red-400 min-w-0">
                    <FileSpreadsheet className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">02. leads_final_v4.xlsx</span>
                  </div>
                  <span className="text-[10px] font-mono text-red-400 shrink-0">Desynced</span>
                </div>
                <div className="rounded-lg bg-black/45 border border-red-500/20 p-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] gap-2">
                    <span className="text-zinc-300 truncate">Manual Copy-Paste Load</span>
                    <span className="font-mono text-red-400 font-bold tabular-nums shrink-0">88%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-[88%] rounded-full bg-[#E50914]" />
                  </div>
                  <p className="text-[10px] font-mono text-red-300/80">
                    #REF! errors &middot; Duplicate CRM records
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-red-300">
                  <span>Manual touches</span>
                  <span className="font-bold tabular-nums">40+ / day</span>
                </div>
              </div>

              {/* Mobile Manual Card 3 */}
              <div className="md:col-span-2 rounded-xl bg-[#1E1417] border border-red-500/30 p-4 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-red-400 min-w-0">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">03. Revenue Leakage</span>
                  </div>
                  <span className="text-[10px] font-mono text-red-400 shrink-0">-35% conv.</span>
                </div>
                <div className="space-y-1.5 text-[11px] text-zinc-300">
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span className="truncate">Prospects Pick Faster Rival</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">Back-and-Forth Scheduling</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span className="truncate">Delayed Billing &amp; Follow-up</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-4 pt-3 border-t border-white/10">
              <div>
                <p className="text-[10px] font-mono text-zinc-400">First Response</p>
                <p className="text-sm font-bold text-red-400 font-mono tabular-nums">4.2 hrs</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-mono text-zinc-400">Copy-Paste</p>
                <p className="text-sm font-bold text-zinc-100 font-mono tabular-nums">18 hrs/wk</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-mono text-zinc-400">Missed Leads</p>
                <p className="text-sm font-bold text-red-400 font-mono tabular-nums">35% lost</p>
              </div>
            </div>
          </div>
        )}

        {activePreset === 'automated' && (
          <div className="relative bg-[#0A0F12] p-4 sm:p-6 space-y-5">
            <div
              className="absolute inset-0 opacity-25 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(16, 185, 129, 0.28) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
            <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-mono font-semibold text-emerald-400 tracking-wide">
                  Motive Autonomous Engine
                </p>
                <p className="text-[11px] text-zinc-400 mt-0.5 tabular-nums">
                  &lt; 12s response &middot; 100% synced &middot; 24/7 active
                </p>
              </div>
              <span className="text-[11px] font-mono text-emerald-400/75">Autonomous Pipeline</span>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Mobile Automated Card 1 */}
              <div className="rounded-xl bg-[#10181C] border border-emerald-500/30 p-4 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-400 min-w-0">
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">01. Unified Intake</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 shrink-0">24/7 Live</span>
                </div>
                <div className="space-y-1.5 text-[11px] text-zinc-200">
                  <div className="flex items-center justify-between bg-black/45 rounded-md px-2.5 py-1.5 gap-2">
                    <span className="truncate">WhatsApp Cloud API</span>
                    <span className="font-mono text-emerald-400 tabular-nums shrink-0">2.1s</span>
                  </div>
                  <div className="flex items-center justify-between bg-black/45 rounded-md px-2.5 py-1.5 gap-2">
                    <span className="truncate">AI Voice Concierge</span>
                    <span className="font-mono text-emerald-400 tabular-nums shrink-0">0.3s</span>
                  </div>
                  <div className="flex items-center justify-between bg-black/45 rounded-md px-2.5 py-1.5 gap-2">
                    <span className="truncate">Web Inquiry Forms</span>
                    <span className="font-mono text-emerald-400 tabular-nums shrink-0">0.4s</span>
                  </div>
                </div>
              </div>

              {/* Mobile Automated Card 2 */}
              <div className="rounded-xl bg-gradient-to-b from-emerald-950/60 to-[#0F171A] border border-emerald-400/55 p-4 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-300 min-w-0">
                    <Bot className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">02. Motive AI Core</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-300 shrink-0">Auto-Route</span>
                </div>
                <div className="rounded-lg bg-black/45 border border-emerald-500/20 p-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] gap-2">
                    <span className="text-zinc-300 truncate">Qualification &amp; Grounding</span>
                    <span className="font-mono text-emerald-400 font-bold tabular-nums shrink-0">100%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-emerald-400" />
                  </div>
                  <p className="text-[10px] font-mono text-zinc-400">
                    Verified against your pricing &amp; SOP docs
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-emerald-300">
                  <span>Manual touches</span>
                  <span className="font-bold tabular-nums">0 / day</span>
                </div>
              </div>

              {/* Mobile Automated Card 3 */}
              <div className="md:col-span-2 rounded-xl bg-[#10181C] border border-emerald-500/30 p-4 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-400 min-w-0">
                    <Database className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">03. Synced Stack</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 shrink-0">Instant</span>
                </div>
                <div className="space-y-1.5 text-[11px] text-zinc-200">
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">CRM Deal &amp; Summary Logged</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <CalendarCheck2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Calendar Slot Confirmed</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Invoice &amp; Slack Triggered</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-4 pt-3 border-t border-white/10">
              <div>
                <p className="text-[10px] font-mono text-zinc-400">First Response</p>
                <p className="text-sm font-bold text-emerald-400 font-mono tabular-nums">8.4 sec</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-mono text-zinc-400">Copy-Paste</p>
                <p className="text-sm font-bold text-white font-mono tabular-nums">0 hrs/wk</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-mono text-zinc-400">Lead Capture</p>
                <p className="text-sm font-bold text-emerald-400 font-mono tabular-nums">100% 24/7</p>
              </div>
            </div>
          </div>
        )}

        {activePreset === 'split' && (
          <div className="relative bg-gradient-to-b from-[#130D10] via-[#0D1014] to-[#0A0F12] p-4 sm:p-6 space-y-4">
            {/* Compact Legend */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <span className="text-red-400 font-semibold">Before: Manual Friction</span>
              <span className="text-emerald-400 font-semibold">After: Motive Engine</span>
            </div>

            {/* Paired Stage-by-Stage Comparison Rows (Stacked on mobile, spacious side-by-side Before/After on tablet) */}
            <div className="space-y-3.5">
              {/* Stage 01 */}
              <div className="rounded-xl border border-white/10 bg-black/35 overflow-hidden">
                <div className="px-4 py-2.5 bg-white/[0.03] border-b border-white/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">01. Lead Intake</span>
                  <span className="text-[10px] font-mono text-zinc-400">Before &rarr; After</span>
                </div>
                <div className="p-3.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-lg bg-[#1E1417] border border-red-500/30 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-red-300 flex items-center gap-1.5 min-w-0">
                        <MailWarning className="w-3.5 h-3.5 text-red-400 shrink-0" />
                        <span className="truncate">{MOBILE_COMPARE_STAGES[0].beforeTitle}</span>
                      </span>
                      <span className="font-mono text-[10px] text-red-400 shrink-0">{MOBILE_COMPARE_STAGES[0].beforeBadge}</span>
                    </div>
                    <div className="space-y-1.5">
                      {MOBILE_COMPARE_STAGES[0].beforeItems.map((item) => (
                        <div key={item.label} className="flex items-center justify-between gap-2 text-[11px] text-zinc-300">
                          <span className="truncate">{item.label}</span>
                          <span className="font-mono text-red-400 tabular-nums shrink-0">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#10181C] border border-emerald-500/35 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-emerald-300 flex items-center gap-1.5 min-w-0">
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{MOBILE_COMPARE_STAGES[0].afterTitle}</span>
                      </span>
                      <span className="font-mono text-[10px] text-emerald-400 shrink-0">{MOBILE_COMPARE_STAGES[0].afterBadge}</span>
                    </div>
                    <div className="space-y-1.5">
                      {MOBILE_COMPARE_STAGES[0].afterItems.map((item) => (
                        <div key={item.label} className="flex items-center justify-between gap-2 text-[11px] text-zinc-200">
                          <span className="truncate">{item.label}</span>
                          <span className="font-mono text-emerald-400 tabular-nums shrink-0">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 02 */}
              <div className="rounded-xl border border-white/10 bg-black/35 overflow-hidden">
                <div className="px-4 py-2.5 bg-white/[0.03] border-b border-white/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">02. Core Routing</span>
                  <span className="text-[10px] font-mono text-zinc-400">Before &rarr; After</span>
                </div>
                <div className="p-3.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-lg bg-[#221417] border border-red-500/35 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-red-300 flex items-center gap-1.5 min-w-0">
                        <FileSpreadsheet className="w-3.5 h-3.5 text-red-400 shrink-0" />
                        <span className="truncate">{MOBILE_COMPARE_STAGES[1].beforeTitle}</span>
                      </span>
                      <span className="font-mono text-[10px] text-red-400 shrink-0">{MOBILE_COMPARE_STAGES[1].beforeBadge}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                      <div className="h-full w-[88%] rounded-full bg-[#E50914]" />
                    </div>
                    <p className="text-[11px] font-mono text-red-300/85 leading-relaxed">
                      {MOBILE_COMPARE_STAGES[1].beforeSummary}
                    </p>
                    <div className="flex items-center justify-between text-[11px] font-mono text-red-300 pt-0.5">
                      <span>Manual touches</span>
                      <span className="font-bold tabular-nums">{MOBILE_COMPARE_STAGES[1].beforeTouch}</span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-gradient-to-b from-emerald-950/60 to-[#0F171A] border border-emerald-400/50 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-emerald-300 flex items-center gap-1.5 min-w-0">
                        <Bot className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{MOBILE_COMPARE_STAGES[1].afterTitle}</span>
                      </span>
                      <span className="font-mono text-[10px] text-emerald-300 shrink-0">{MOBILE_COMPARE_STAGES[1].afterBadge}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                      <div className="h-full w-full rounded-full bg-emerald-400" />
                    </div>
                    <p className="text-[11px] font-mono text-zinc-300 leading-relaxed">
                      {MOBILE_COMPARE_STAGES[1].afterSummary}
                    </p>
                    <div className="flex items-center justify-between text-[11px] font-mono text-emerald-300 pt-0.5">
                      <span>Manual touches</span>
                      <span className="font-bold tabular-nums">{MOBILE_COMPARE_STAGES[1].afterTouch}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 03 */}
              <div className="rounded-xl border border-white/10 bg-black/35 overflow-hidden">
                <div className="px-4 py-2.5 bg-white/[0.03] border-b border-white/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">03. CRM &amp; Outcomes</span>
                  <span className="text-[10px] font-mono text-zinc-400">Before &rarr; After</span>
                </div>
                <div className="p-3.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-lg bg-[#1E1417] border border-red-500/30 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-red-300 flex items-center gap-1.5 min-w-0">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                        <span className="truncate">{MOBILE_COMPARE_STAGES[2].beforeTitle}</span>
                      </span>
                      <span className="font-mono text-[10px] text-red-400 shrink-0">{MOBILE_COMPARE_STAGES[2].beforeBadge}</span>
                    </div>
                    <div className="space-y-1.5">
                      {MOBILE_COMPARE_STAGES[2].beforeBullets.map((line) => (
                        <div key={line} className="flex items-center gap-2 text-[11px] text-zinc-300">
                          <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                          <span className="truncate">{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#10181C] border border-emerald-500/35 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-emerald-300 flex items-center gap-1.5 min-w-0">
                        <Database className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{MOBILE_COMPARE_STAGES[2].afterTitle}</span>
                      </span>
                      <span className="font-mono text-[10px] text-emerald-400 shrink-0">{MOBILE_COMPARE_STAGES[2].afterBadge}</span>
                    </div>
                    <div className="space-y-1.5">
                      {MOBILE_COMPARE_STAGES[2].afterBullets.map((line) => (
                        <div key={line} className="flex items-center gap-2 text-[11px] text-zinc-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="truncate">{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Paired KPI Delta Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-white/10">
              <div className="rounded-lg bg-white/[0.03] border border-white/10 px-3 py-2 flex items-center justify-between sm:flex-col sm:items-start gap-1">
                <span className="text-[10px] font-mono text-zinc-400">First Response</span>
                <span className="text-xs font-mono font-bold tabular-nums">
                  <span className="text-red-400">4.2 hrs</span>
                  <span className="text-zinc-500 mx-1.5">&rarr;</span>
                  <span className="text-emerald-400">8.4 sec</span>
                </span>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/10 px-3 py-2 flex items-center justify-between sm:flex-col sm:items-start gap-1">
                <span className="text-[10px] font-mono text-zinc-400">Weekly Copy-Paste</span>
                <span className="text-xs font-mono font-bold tabular-nums">
                  <span className="text-zinc-300">18 hrs/wk</span>
                  <span className="text-zinc-500 mx-1.5">&rarr;</span>
                  <span className="text-white">0 hrs/wk</span>
                </span>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/10 px-3 py-2 flex items-center justify-between sm:flex-col sm:items-start gap-1">
                <span className="text-[10px] font-mono text-zinc-400">Lead Capture</span>
                <span className="text-xs font-mono font-bold tabular-nums">
                  <span className="text-red-400">35% lost</span>
                  <span className="text-zinc-500 mx-1.5">&rarr;</span>
                  <span className="text-emerald-400">100% 24/7</span>
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DESKTOP INTERACTIVE SPLIT-SCREEN CANVAS (>= lg / >= 1024px): Intrinsic height, 1:1 pixel-aligned */}
      <div
        ref={containerRef}
        data-testid="operational-shift-canvas"
        data-split={splitPercent}
        className="hidden lg:block relative w-full min-h-[450px] select-none overflow-hidden"
      >
        {/* LAYER 1 (IN-FLOW BASE): AFTER — MOTIVE AUTONOMOUS ENGINE */}
        <div className="relative z-10 isolate bg-[#0A0F12] min-h-[450px] flex flex-col justify-between p-8 xl:p-10">
          {/* Subtle architectural dot grid */}
          <div
            className="absolute inset-0 opacity-25 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(rgba(16, 185, 129, 0.28) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="pointer-events-none" aria-hidden="true">
              <span className="text-xs font-mono font-semibold text-emerald-400/70">
                Autonomous Pipeline Active
              </span>
            </div>
            <div className="text-right ml-auto">
              <span className="text-xs font-mono font-semibold text-emerald-400 tracking-wide">
                Motive Autonomous Engine
              </span>
              <p className="text-[11px] text-zinc-400 mt-0.5 tabular-nums">
                &lt; 12s response &middot; 100% synced &middot; 24/7 active
              </p>
            </div>
          </div>

          {/* Synchronized 3-Column Full-Width Architecture Diagram */}
          <div className="relative z-10 my-auto py-5">
            <svg
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-6 pointer-events-none z-0"
              viewBox="0 0 1000 24"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="160"
                y1="12"
                x2="840"
                y2="12"
                stroke="#10B981"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-3 gap-5 xl:gap-6 items-stretch">
              {/* Slot 1: Inbound Signal */}
              <div className="rounded-xl bg-[#10181C] border border-emerald-500/30 p-5 flex flex-col justify-between space-y-3 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-400 min-w-0">
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">01. Unified Intake</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 whitespace-nowrap shrink-0">24/7 Live</span>
                </div>
                <div className="space-y-1.5 text-[11px] text-zinc-200">
                  <div className="flex items-center justify-between gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <span className="truncate">WhatsApp Cloud API</span>
                    <span className="font-mono text-emerald-400 tabular-nums shrink-0">2.1s</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <span className="truncate">AI Voice Concierge</span>
                    <span className="font-mono text-emerald-400 tabular-nums shrink-0">0.3s</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <span className="truncate">Web Inquiry Forms</span>
                    <span className="font-mono text-emerald-400 tabular-nums shrink-0">0.4s</span>
                  </div>
                </div>
              </div>

              {/* Slot 2: Central AI Orchestrator */}
              <div className="rounded-xl bg-gradient-to-b from-emerald-950/60 to-[#0F171A] border border-emerald-400/55 p-5 shadow-[0_0_32px_rgba(16,185,129,0.12)] flex flex-col justify-between space-y-3 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-300 min-w-0">
                    <Bot className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">02. Motive AI Core</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-300 whitespace-nowrap shrink-0">Auto-Route</span>
                </div>

                <div className="rounded-lg bg-black/45 border border-emerald-500/20 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-zinc-300 truncate">Qualification &amp; Grounding</span>
                    <span className="font-mono text-emerald-400 font-bold tabular-nums shrink-0">100%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-emerald-400" />
                  </div>
                  <p className="text-[10px] font-mono text-zinc-400 truncate">
                    Verified against your pricing &amp; SOP docs
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-emerald-300 pt-1">
                  <span>Manual touches</span>
                  <span className="font-bold tabular-nums">0 / day</span>
                </div>
              </div>

              {/* Slot 3: Verified Outcomes */}
              <div className="rounded-xl bg-[#10181C] border border-emerald-500/30 p-5 flex flex-col justify-between space-y-3 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-400 min-w-0">
                    <Database className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">03. Synced Stack</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 whitespace-nowrap shrink-0">Instant</span>
                </div>
                <div className="space-y-1.5 text-[11px] text-zinc-200">
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">CRM Deal &amp; Summary Logged</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <CalendarCheck2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Calendar Slot Confirmed</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Invoice &amp; Slack Triggered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Synchronized Bottom KPI Strip */}
          <div className="relative z-10 grid grid-cols-3 gap-5 pt-2 border-t border-white/10">
            <div>
              <p className="text-[10px] font-mono text-zinc-400">First Response</p>
              <p className="text-base font-bold text-emerald-400 font-mono tabular-nums">
                8.4 sec
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono text-zinc-400">Weekly Copy-Paste</p>
              <p className="text-base font-bold text-white font-mono tabular-nums">
                0 hrs/wk
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-mono text-zinc-400">Lead Capture</p>
              <p className="text-base font-bold text-emerald-400 font-mono tabular-nums">
                100% 24/7
              </p>
            </div>
          </div>
        </div>

        {/* LAYER 2 (CLIPPED OVERLAY): BEFORE — TRADITIONAL MANUAL FRICTION */}
        <div
          className="absolute inset-0 z-20 isolate bg-[#150D0F] flex flex-col justify-between p-8 xl:p-10 transition-[clip-path] duration-75 ease-out will-change-[clip-path]"
          style={{
            clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
          }}
        >
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(229, 9, 20, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(229, 9, 20, 0.16) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-semibold text-red-400 tracking-wide">
                Traditional Manual Friction
              </span>
              <p className="text-[11px] text-zinc-400 mt-0.5 tabular-nums">
                4.2h reply lag &middot; Spreadsheet errors &middot; 35% drop-off
              </p>
            </div>
            <div className="text-right opacity-50 pointer-events-none" aria-hidden="true">
              <span className="text-xs font-mono text-red-400">Disconnected Legacy Stack</span>
            </div>
          </div>

          {/* Synchronized 3-Column Full-Width Manual Chaos Diagram */}
          <div className="relative z-10 my-auto py-5">
            <svg
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-6 pointer-events-none z-0"
              viewBox="0 0 1000 24"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="160"
                y1="12"
                x2="460"
                y2="12"
                stroke="#EF4444"
                strokeOpacity="0.4"
                strokeWidth="2"
                strokeDasharray="4 8"
              />
              <line
                x1="540"
                y1="12"
                x2="840"
                y2="12"
                stroke="#EF4444"
                strokeOpacity="0.4"
                strokeWidth="2"
                strokeDasharray="4 8"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-3 gap-5 xl:gap-6 items-stretch">
              {/* Slot 1: Fractured Inbox */}
              <div className="rounded-xl bg-[#1E1417] border border-red-500/30 p-5 flex flex-col justify-between space-y-3 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-red-400 min-w-0">
                    <MailWarning className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">01. Scattered Leads</span>
                  </div>
                  <span className="text-[10px] font-mono text-red-400 whitespace-nowrap shrink-0">14 overdue</span>
                </div>
                <div className="space-y-1.5 text-[11px] text-zinc-300">
                  <div className="flex items-center justify-between gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <span className="truncate">WhatsApp Chat</span>
                    <span className="font-mono text-red-400 tabular-nums shrink-0">6h lag</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <span className="truncate">Missed Calls</span>
                    <span className="font-mono text-red-400 tabular-nums shrink-0">No voicemail</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <span className="truncate">Website Form</span>
                    <span className="font-mono text-amber-400 tabular-nums shrink-0">4h 18m lag</span>
                  </div>
                </div>
              </div>

              {/* Slot 2: Manual Spreadsheet Bottleneck */}
              <div className="rounded-xl bg-[#221417] border border-red-500/45 p-5 flex flex-col justify-between space-y-3 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-red-400 min-w-0">
                    <FileSpreadsheet className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">02. leads_final_v4.xlsx</span>
                  </div>
                  <span className="text-[10px] font-mono text-red-400 whitespace-nowrap shrink-0">Desynced</span>
                </div>

                <div className="rounded-lg bg-black/45 border border-red-500/20 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-zinc-300 truncate">Manual Copy-Paste Load</span>
                    <span className="font-mono text-red-400 font-bold tabular-nums shrink-0">88%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-[88%] rounded-full bg-[#E50914]" />
                  </div>
                  <p className="text-[10px] font-mono text-red-300/80 truncate">
                    #REF! errors &middot; Duplicate CRM records
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-red-300 pt-1">
                  <span>Manual touches</span>
                  <span className="font-bold tabular-nums">40+ / day</span>
                </div>
              </div>

              {/* Slot 3: Lost Pipeline */}
              <div className="rounded-xl bg-[#1E1417] border border-red-500/30 p-5 flex flex-col justify-between space-y-3 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-red-400 min-w-0">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold text-white truncate">03. Revenue Leakage</span>
                  </div>
                  <span className="text-[10px] font-mono text-red-400 whitespace-nowrap shrink-0">-35% conv.</span>
                </div>
                <div className="space-y-1.5 text-[11px] text-zinc-300">
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span className="truncate">Prospects Pick Faster Rival</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">Back-and-Forth Scheduling</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/45 rounded-md px-2.5 py-1.5">
                    <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span className="truncate">Delayed Billing &amp; Follow-up</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Synchronized Bottom KPI Strip */}
          <div className="relative z-10 grid grid-cols-3 gap-5 pt-2 border-t border-white/10">
            <div>
              <p className="text-[10px] font-mono text-zinc-400">First Response</p>
              <p className="text-base font-bold text-red-400 font-mono tabular-nums">
                4.2 hrs
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono text-zinc-400">Weekly Copy-Paste</p>
              <p className="text-base font-bold text-zinc-100 font-mono tabular-nums">
                18 hrs/wk
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-mono text-zinc-400">Missed Inquiries</p>
              <p className="text-base font-bold text-red-400 font-mono tabular-nums">
                35% lost
              </p>
            </div>
          </div>
        </div>

        {/* DRAGGABLE VERTICAL SPLIT HANDLE */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare manual operations with Motive autonomous engine"
          aria-valuemin={12}
          aria-valuemax={88}
          aria-valuenow={splitPercent}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSplitPercent((p) => clampSplitPercent(p - 6));
            if (e.key === 'ArrowRight') setSplitPercent((p) => clampSplitPercent(p + 6));
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ left: `${splitPercent}%` }}
          className="absolute top-0 bottom-0 z-30 -translate-x-1/2 w-10 flex items-center justify-center cursor-ew-resize touch-none group focus:outline-none"
        >
          <div className="w-0.5 h-full bg-white/85 shadow-[0_0_16px_rgba(255,255,255,0.45)]" />
          <div className="absolute w-9 h-9 rounded-full bg-white text-zinc-950 shadow-xl border-2 border-zinc-900 flex items-center justify-center group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-[#E50914] transition-transform">
            <GripVertical className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Bottom Comparison Strip */}
      <div className="px-4 sm:px-6 lg:px-7 py-3 sm:py-3.5 bg-[#111318] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-zinc-400">
          <span className="text-red-400 font-medium">Before: Manual Spreadsheets &amp; 4h Delays</span>
          <ArrowRight className="w-3.5 h-3.5 text-zinc-500 hidden sm:inline" />
          <span className="text-emerald-400 font-medium">After: Automated Pipelines &amp; Sub-12s AI Response</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-400 tabular-nums shrink-0">
          10x operational throughput
        </span>
      </div>
    </div>
  );
};
