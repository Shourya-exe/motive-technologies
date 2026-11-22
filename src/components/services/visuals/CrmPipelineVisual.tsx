'use client';

import React, { useState } from 'react';
import { MessageSquare, Users, TrendingUp, Phone, CheckCircle2, ArrowRight } from 'lucide-react';

export const CrmPipelineVisual: React.FC = () => {
  const [selectedLead, setSelectedLead] = useState<'lead1' | 'lead2'>('lead1');

  const leads = {
    lead1: {
      name: 'Rajesh K. (Apex Logistics)',
      stage: 'Proposal Sent',
      value: '₹3,50,000',
      channel: 'WhatsApp Inbound',
      lastMsg: '"Received the technical proposal. Can we review SLA terms today?"',
      nextAction: 'Schedule WhatsApp Call & Signoff',
    },
    lead2: {
      name: 'Sarah M. (Northstar Health)',
      stage: 'Discovery Completed',
      value: '₹6,20,000',
      channel: 'Website Form Lead',
      lastMsg: '"Automated demo looked great! Need custom ERP connector specs."',
      nextAction: 'Dispatch Custom Architecture PDF',
    },
  };

  const current = leads[selectedLead];

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-7 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-zinc-800/80">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold">
            CUSTOM SALES CRM // WHATSAPP AUTOMATION PIPELINE
          </span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-emerald-400">
          Zero Per-Seat Fees
        </span>
      </div>

      {/* Mini Kanban Columns */}
      <div className="relative z-10 grid grid-cols-3 gap-2.5 mb-4">
        <div className="bg-zinc-900/40 border border-zinc-800 p-2.5 rounded-xl">
          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400 pb-1 border-b border-zinc-800 mb-2">
            <span>QUALIFIED (4)</span>
            <span className="text-zinc-500">₹8.4L</span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedLead('lead2')}
            className={`w-full text-left p-2 rounded-lg border text-xs font-mono transition-all ${
              selectedLead === 'lead2'
                ? 'bg-zinc-800 border-red-500/50 text-white ring-1 ring-red-500/30'
                : 'bg-zinc-900/60 border-zinc-800 text-zinc-400'
            }`}
          >
            <p className="font-bold text-white text-[11px]">Northstar Health</p>
            <span className="text-[10px] text-emerald-400">₹6,20,000</span>
          </button>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 p-2.5 rounded-xl">
          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400 pb-1 border-b border-zinc-800 mb-2">
            <span>PROPOSAL (3)</span>
            <span className="text-zinc-500">₹12.1L</span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedLead('lead1')}
            className={`w-full text-left p-2 rounded-lg border text-xs font-mono transition-all ${
              selectedLead === 'lead1'
                ? 'bg-zinc-800 border-red-500/50 text-white ring-1 ring-red-500/30'
                : 'bg-zinc-900/60 border-zinc-800 text-zinc-400'
            }`}
          >
            <p className="font-bold text-white text-[11px]">Apex Logistics</p>
            <span className="text-[10px] text-emerald-400">₹3,50,000</span>
          </button>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 p-2.5 rounded-xl">
          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400 pb-1 border-b border-zinc-800 mb-2">
            <span>CLOSING (2)</span>
            <span className="text-emerald-400">₹18.5L</span>
          </div>
          <div className="p-2 rounded-lg bg-zinc-900/20 border border-zinc-800/80 text-[10px] font-mono text-zinc-500 text-center">
            Zenith Retail &bull; Won
          </div>
        </div>
      </div>

      {/* Selected Lead WhatsApp Chat Detail */}
      <div className="relative z-10 bg-black/70 border border-zinc-800 rounded-xl p-4 font-mono text-xs space-y-2.5 mb-3">
        <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
          <span className="font-bold text-white flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            {current.name} &bull; {current.value}
          </span>
          <span className="text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded">
            Meta Cloud API Connected
          </span>
        </div>

        <div className="bg-zinc-900/70 p-2.5 rounded-lg border border-zinc-800 text-zinc-300 text-[11px] space-y-1">
          <span className="text-[9px] text-zinc-500 block">LAST WHATSAPP INBOUND MESSAGE:</span>
          <p className="text-emerald-300 italic">{current.lastMsg}</p>
        </div>

        <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1">
          <span className="text-zinc-500">Suggested Action:</span>
          <span className="text-white font-semibold flex items-center gap-1">
            {current.nextAction} <ArrowRight className="w-3 h-3 text-motive-red" />
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-emerald-400" />
          Next.js 15 &bull; PostgreSQL &bull; Meta WhatsApp API
        </span>
        <span className="text-emerald-400">Unlimited Sales Reps</span>
      </div>
    </div>
  );
};
