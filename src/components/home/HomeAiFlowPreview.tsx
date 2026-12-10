'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  PhoneCall,
  MessageSquare,
  RotateCcw,
  Pause,
  Play,
  Check,
  CheckCheck,
  CalendarCheck2,
  Database,
  UserCheck,
  Bell,
  Sparkles,
  Mic,
} from 'lucide-react';
import { getPipelineStateForTurn, getNextTurn } from './homeVisualLogic';

interface DialogueTurn {
  id: string;
  role: 'client' | 'ai';
  speaker: string;
  time: string;
  text: string;
  systemEvent: string;
}

interface DemoMode {
  id: 'voice' | 'whatsapp';
  label: string;
  contactName: string;
  contactMeta: string;
  latencyLabel: string;
  crmLabel: string;
  slotLabel: string;
  dealValue: string;
  leadScore: number;
  turns: DialogueTurn[];
}

const DEMO_MODES: DemoMode[] = [
  {
    id: 'voice',
    label: 'AI Voice Call',
    contactName: 'Rajiv Mehta',
    contactMeta: 'Inbound Call · +91 98301 44120 · 11:42 PM',
    latencyLabel: '340ms voice latency',
    crmLabel: 'HubSpot Deal #482 Created',
    slotLabel: 'Thu, 3:30 PM IST',
    dealValue: '$24,000 est.',
    leadScore: 94,
    turns: [
      {
        id: 'v1',
        role: 'client',
        speaker: 'Rajiv',
        time: '11:42:03',
        text: 'Hi, we handle around 180 inbound leads a week and need WhatsApp plus CRM automation. Are you open Thursday?',
        systemEvent: 'Speech transcribed · High intent detected',
      },
      {
        id: 'v2',
        role: 'ai',
        speaker: 'Motive AI',
        time: '11:42:04',
        text: 'Yes, we build end-to-end WhatsApp and HubSpot pipelines. We have 11:00 AM or 3:30 PM IST open this Thursday—which fits best?',
        systemEvent: 'Live Google Calendar availability checked',
      },
      {
        id: 'v3',
        role: 'client',
        speaker: 'Rajiv',
        time: '11:42:11',
        text: 'Let’s lock in Thursday at 3:30 PM. Please include our operations head on the invite.',
        systemEvent: 'Slot reserved · Guest email captured',
      },
      {
        id: 'v4',
        role: 'ai',
        speaker: 'Motive AI',
        time: '11:42:12',
        text: 'Confirmed for Thursday at 3:30 PM IST. Calendar invites are out and your project summary is ready for our engineering lead.',
        systemEvent: 'Calendar invite sent · CRM & audio log synced',
      },
    ],
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Inbound',
    contactName: 'Ananya Roy',
    contactMeta: 'WhatsApp Business · Verified Cloud API',
    latencyLabel: '7.8s reply time',
    crmLabel: 'Zoho CRM · Priority Tag',
    slotLabel: 'Fri, 11:00 AM IST',
    dealValue: '$18,500 est.',
    leadScore: 91,
    turns: [
      {
        id: 'w1',
        role: 'client',
        speaker: 'Ananya',
        time: '22:15',
        text: 'Hello! Our e-commerce team misses evening customer messages. Can you automate order status & sales replies on WhatsApp?',
        systemEvent: 'Webhook received · Intent classified',
      },
      {
        id: 'w2',
        role: 'ai',
        speaker: 'Motive AI',
        time: '22:15',
        text: 'Absolutely. We integrate official WhatsApp Cloud API directly with your store & CRM. Roughly how many daily chats do you receive?',
        systemEvent: 'Knowledge base matched · Qualification started',
      },
      {
        id: 'w3',
        role: 'client',
        speaker: 'Ananya',
        time: '22:16',
        text: 'Around 300 messages daily. Budget is approved—can we review scope Friday morning at 11?',
        systemEvent: 'Volume & budget verified · Slot checked',
      },
      {
        id: 'w4',
        role: 'ai',
        speaker: 'Motive AI',
        time: '22:16',
        text: 'Booked for Friday at 11:00 AM IST. I’ve shared the scope checklist here and alerted our lead architect on Slack.',
        systemEvent: 'Deal created · Slack alert dispatched',
      },
    ],
  },
];

const WAVEFORM_BARS = [24, 48, 32, 76, 92, 58, 40, 84, 66, 36, 72, 95, 50, 34, 62, 42, 28, 54];

export const HomeAiFlowPreview: React.FC = () => {
  const [modeIdx, setModeIdx] = useState<number>(0);
  const [visibleTurns, setVisibleTurns] = useState<number>(2);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isInView, setIsInView] = useState<boolean>(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const mode = DEMO_MODES[modeIdx];
  const pipeline = getPipelineStateForTurn(visibleTurns, mode.turns.length);
  const latestTurn = mode.turns[Math.max(0, visibleTurns - 1)];

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || !isInView) return;
    const delay = visibleTurns >= mode.turns.length ? 4200 : 2400;
    const timer = setTimeout(() => {
      setVisibleTurns((prev) => getNextTurn(prev, mode.turns.length));
    }, delay);
    return () => clearTimeout(timer);
  }, [visibleTurns, isPlaying, isInView, mode.turns.length]);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [visibleTurns, modeIdx]);

  const handleModeSwitch = (index: number) => {
    setModeIdx(index);
    setVisibleTurns(2);
  };

  return (
    <div
      ref={rootRef}
      data-testid="home-ai-flow-preview"
      className="w-full min-h-[520px] bg-[#0B0D11] text-white rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col"
    >
      {/* Top Workbench Toolbar */}
      <div className="px-4 sm:px-5 py-3 bg-[#12151C] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div
          role="tablist"
          aria-label="AI channel preview"
          className="inline-flex items-center gap-1 p-1 bg-black/50 border border-white/10 rounded-lg"
        >
          {DEMO_MODES.map((item, idx) => {
            const Icon = item.id === 'voice' ? PhoneCall : MessageSquare;
            const active = idx === modeIdx;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => handleModeSwitch(idx)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-zinc-950 font-semibold shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setVisibleTurns(1)}
            aria-label="Replay AI conversation"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 text-[#E50914]" />
            <span>Replay</span>
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3 h-3 text-emerald-400" />
                <span>Auto</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-amber-400" />
                <span>Paused</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Split-Pane Product Interface */}
      <div className="grid grid-cols-1 md:grid-cols-12 flex-1 min-h-0">
        {/* LEFT PANE (7 cols): Authentic Call / WhatsApp Product UI */}
        <div className="md:col-span-7 flex flex-col border-b md:border-b-0 md:border-r border-white/10 bg-[#0E1117]">
          {/* Active Contact Header + Voice Waveform Visualizer */}
          <div className="px-4 py-3.5 bg-[#141821] border-b border-white/10 space-y-3 shrink-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    mode.id === 'voice'
                      ? 'bg-[#E50914]/20 text-[#FF5C64] border border-[#E50914]/40'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  }`}
                >
                  {mode.contactName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">{mode.contactName}</p>
                  <p className="text-[11px] text-zinc-400 truncate">{mode.contactMeta}</p>
                </div>
              </div>
              <span className="font-mono text-[10px] text-emerald-400 shrink-0 tabular-nums">
                {mode.latencyLabel}
              </span>
            </div>

            {/* Audio Waveform Visualizer (Voice mode) or Channel Telemetry Bar (WhatsApp mode) */}
            {mode.id === 'voice' ? (
              <div className="rounded-xl bg-black/50 border border-white/10 px-3 py-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[11px] text-zinc-300 shrink-0">
                  <Mic className="w-3.5 h-3.5 text-[#E50914]" />
                  <span className="font-mono text-[10px]">
                    {latestTurn?.role === 'ai' ? 'AI Speaking' : 'Caller Audio'}
                  </span>
                </div>
                <div
                  className="flex items-center gap-1 h-6 flex-1 justify-end"
                  aria-hidden="true"
                >
                  {WAVEFORM_BARS.map((height, i) => {
                    const activeScale =
                      latestTurn?.role === 'ai'
                        ? Math.max(20, (height + ((visibleTurns * 17 + i * 11) % 30)) % 100)
                        : Math.max(18, Math.round(height * 0.65));
                    return (
                      <span
                        key={i}
                        style={{ height: `${activeScale}%` }}
                        className={`w-1 rounded-full transition-all duration-300 ${
                          latestTurn?.role === 'ai' ? 'bg-emerald-400' : 'bg-[#E50914]/80'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-emerald-950/30 border border-emerald-500/20 px-3 py-1.5 flex items-center justify-between text-[11px]">
                <span className="text-emerald-300 font-medium">
                  Official Meta Cloud API Connected
                </span>
                <span className="font-mono text-[10px] text-zinc-400">Encrypted E2E</span>
              </div>
            )}
          </div>

          {/* Live Conversation Transcript */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[325px]"
          >
            {mode.turns.slice(0, visibleTurns).map((turn, idx) => {
              const isAi = turn.role === 'ai';
              const isLatest = idx === visibleTurns - 1;
              return (
                <div
                  key={turn.id}
                  className={`flex flex-col ${isAi ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed transition-all ${
                      isAi
                        ? isLatest
                          ? 'bg-white text-zinc-950 shadow-lg rounded-br-sm'
                          : 'bg-zinc-100 text-zinc-900 rounded-br-sm'
                        : 'bg-[#1B202C] text-zinc-100 border border-white/10 rounded-bl-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <span
                        className={`text-[10px] font-semibold ${
                          isAi ? 'text-[#E50914]' : 'text-zinc-400'
                        }`}
                      >
                        {turn.speaker}
                      </span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isAi ? 'text-zinc-500' : 'text-zinc-500'
                        }`}
                      >
                        {turn.time}
                      </span>
                    </div>
                    <p className="font-medium">{turn.text}</p>
                    <div
                      className={`mt-2 pt-1.5 border-t flex items-center justify-between gap-2 text-[10px] font-mono ${
                        isAi
                          ? 'border-zinc-200 text-emerald-700'
                          : 'border-white/10 text-zinc-400'
                      }`}
                    >
                      <span className="truncate">{turn.systemEvent}</span>
                      {isAi && <CheckCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Step Scrubber Footer */}
          <div className="px-4 py-2.5 bg-[#12151C] border-t border-white/10 flex items-center justify-between text-[11px] shrink-0">
            <span className="font-mono text-zinc-400 tabular-nums">
              Step {visibleTurns} of {mode.turns.length}
            </span>
            <div className="flex items-center gap-1.5">
              {mode.turns.map((t, i) => {
                const stepNum = i + 1;
                const active = stepNum === visibleTurns;
                const done = stepNum < visibleTurns;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`Jump to conversation step ${stepNum}`}
                    onClick={() => {
                      setIsPlaying(false);
                      setVisibleTurns(stepNum);
                    }}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      active
                        ? 'w-6 bg-[#E50914]'
                        : done
                        ? 'w-2.5 bg-emerald-400'
                        : 'w-2.5 bg-zinc-700 hover:bg-zinc-500'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT PANE (5 cols): Live CRM, Qualification & Calendar Sync Visual */}
        <div className="md:col-span-5 bg-[#090B0E] p-4 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-zinc-200">
                Live System Actions
              </span>
              <span className="font-mono text-[10px] text-emerald-400 tabular-nums">
                {pipeline.progressPercent}% synced
              </span>
            </div>

            {/* Visual Progress Track */}
            <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
              <div
                style={{ width: `${pipeline.progressPercent}%` }}
                className="h-full rounded-full bg-emerald-400 transition-all duration-500"
              />
            </div>

            {/* Card 1: Lead Qualification Meter */}
            <div
              className={`rounded-xl p-3 border transition-all duration-300 ${
                pipeline.qualified
                  ? 'bg-[#12181E] border-emerald-500/35'
                  : 'bg-white/[0.02] border-white/10 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Lead Qualification</span>
                </div>
                <span className="font-mono text-xs font-bold text-emerald-400 tabular-nums">
                  {pipeline.qualified ? `${mode.leadScore}/100` : 'Scoring...'}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span>Est. Opportunity</span>
                <span className="font-mono text-zinc-200 font-semibold">
                  {pipeline.qualified ? mode.dealValue : 'Pending'}
                </span>
              </div>
            </div>

            {/* Card 2: Mini Calendar Slot Lock Visual */}
            <div
              className={`rounded-xl p-3 border transition-all duration-300 ${
                pipeline.slotLocked
                  ? 'bg-[#12181E] border-emerald-500/35'
                  : 'bg-white/[0.02] border-white/10 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <CalendarCheck2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Calendar Booking</span>
                </div>
                <span className="font-mono text-[10px] text-emerald-400">
                  {pipeline.slotLocked ? 'Locked' : 'Checking'}
                </span>
              </div>
              {/* Mini visual day strip */}
              <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[10px]">
                {['Tue', 'Wed', 'Thu', 'Fri'].map((day) => {
                  const isTarget =
                    (mode.id === 'voice' && day === 'Thu') ||
                    (mode.id === 'whatsapp' && day === 'Fri');
                  return (
                    <div
                      key={day}
                      className={`py-1.5 rounded-md border ${
                        isTarget && pipeline.slotLocked
                          ? 'bg-emerald-500 text-zinc-950 border-emerald-400 font-bold'
                          : 'bg-black/40 text-zinc-400 border-white/10'
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-zinc-300 mt-2 font-mono">
                {pipeline.slotLocked ? mode.slotLabel : 'Awaiting caller slot selection'}
              </p>
            </div>

            {/* Card 3: CRM & Team Alert Card */}
            <div
              className={`rounded-xl p-3 border transition-all duration-300 ${
                pipeline.crmSynced
                  ? 'bg-white text-zinc-950 border-white shadow-lg'
                  : 'bg-white/[0.02] border-white/10 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Database
                    className={`w-3.5 h-3.5 ${
                      pipeline.crmSynced ? 'text-[#E50914]' : 'text-zinc-400'
                    }`}
                  />
                  <span>{pipeline.crmSynced ? mode.crmLabel : 'CRM Pipeline Sync'}</span>
                </div>
                {pipeline.crmSynced && <Check className="w-4 h-4 text-emerald-600" />}
              </div>
              <p
                className={`text-[11px] ${
                  pipeline.crmSynced ? 'text-zinc-600' : 'text-zinc-500'
                }`}
              >
                {pipeline.crmSynced
                  ? 'Transcript, deal stage, and Slack alert delivered automatically.'
                  : 'Waiting for confirmation to write CRM record...'}
              </p>
            </div>
          </div>

          {/* Footer Sync Summary */}
          <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Bell className="w-3 h-3 text-emerald-400" />
              <span>Zero manual entry</span>
            </span>
            <span className="text-zinc-300">24/7 Autonomous</span>
          </div>
        </div>
      </div>
    </div>
  );
};
