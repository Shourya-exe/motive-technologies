'use client';

import React, { useState } from 'react';
import { ShieldCheck, FileCheck, Users, Workflow, ArrowRight, CheckCircle2 } from 'lucide-react';

export const CustomSoftwareVisual: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'portal' | 'workflow' | 'audit'>('workflow');

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-7 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-zinc-800/80">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold">
            BESPOKE ENTERPRISE CONSOLE // INTERNAL SYSTEM
          </span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-blue-400">
          Zero Per-Seat Fees
        </span>
      </div>

      {/* Navigation Tabs */}
      <div className="relative z-10 grid grid-cols-3 gap-2 mb-4">
        {[
          { id: 'workflow', label: 'Approval Engine' },
          { id: 'portal', label: 'Client Vault' },
          { id: 'audit', label: 'Security Ledger' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-2 px-3 text-xs font-mono rounded-lg border text-center transition-all ${
              activeTab === tab.id
                ? 'bg-blue-950/60 border-blue-500/50 text-blue-200 font-semibold'
                : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Interactive Stage */}
      {activeTab === 'workflow' && (
        <div className="relative z-10 bg-black/70 border border-zinc-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400 pb-2 border-b border-zinc-800">
            <span>ACTIVE OPERATIONAL PIPELINE (ORDER #MT-9042)</span>
            <span className="text-emerald-400">&bull; Auto-Routed</span>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono">
            <div className="p-2 rounded bg-zinc-900 border border-emerald-500/40 text-emerald-300">
              <span className="text-[10px] text-zinc-500 block">STEP 01</span>
              <span>Order Received</span>
              <span className="text-[10px] text-emerald-400 block mt-1">&check; Validated</span>
            </div>
            <div className="p-2 rounded bg-zinc-900 border border-emerald-500/40 text-emerald-300">
              <span className="text-[10px] text-zinc-500 block">STEP 02</span>
              <span>Credit Check</span>
              <span className="text-[10px] text-emerald-400 block mt-1">&check; Approved</span>
            </div>
            <div className="p-2 rounded bg-blue-950/50 border border-blue-500/50 text-blue-200">
              <span className="text-[10px] text-zinc-400 block">STEP 03</span>
              <span>Executive Signoff</span>
              <span className="text-[10px] text-cyan-400 block mt-1">Pending Approval</span>
            </div>
            <div className="p-2 rounded bg-zinc-900/40 border border-zinc-800 text-zinc-500">
              <span className="text-[10px] text-zinc-600 block">STEP 04</span>
              <span>ERP &amp; Dispatch</span>
              <span className="text-[10px] text-zinc-600 block mt-1">Queued</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'portal' && (
        <div className="relative z-10 bg-black/70 border border-zinc-800 rounded-xl p-4 space-y-2 font-mono text-xs">
          <div className="flex items-center justify-between text-zinc-400 pb-2 border-b border-zinc-800 text-[10px]">
            <span>CLIENT VAULT // ROLE-BASED ACCESS CONTROL (RBAC)</span>
            <span className="text-emerald-400">AES-256 Encrypted</span>
          </div>
          <div className="space-y-1.5 pt-1 text-[11px] text-zinc-300">
            <div className="flex items-center justify-between p-2 rounded bg-zinc-900/60 border border-zinc-800">
              <span>Q3_Master_Services_Contract_Signed.pdf</span>
              <span className="text-emerald-400">Verified Signature</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-zinc-900/60 border border-zinc-800">
              <span>Architectural_Blueprint_v3.dwg</span>
              <span className="text-zinc-400">Client Access Only</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'audit' && (
        <div className="relative z-10 bg-black/70 border border-zinc-800 rounded-xl p-4 space-y-2 font-mono text-xs">
          <div className="flex items-center justify-between text-zinc-400 pb-2 border-b border-zinc-800 text-[10px]">
            <span>IMMUTABLE AUDIT TRAIL</span>
            <span className="text-cyan-400">SOC2 Standards</span>
          </div>
          <div className="space-y-1.5 pt-1 text-[11px] text-zinc-300">
            <p className="flex justify-between text-zinc-400">
              <span>[14:22:01] user_manager@client.com modified permissions</span>
              <span className="text-emerald-400">Logged</span>
            </p>
            <p className="flex justify-between text-zinc-400">
              <span>[14:20:18] API token generated for warehouse integration</span>
              <span className="text-cyan-400">Scoped</span>
            </p>
          </div>
        </div>
      )}

      {/* Metrics Row */}
      <div className="relative z-10 mt-4 grid grid-cols-3 gap-2 text-center text-xs font-mono">
        <div className="bg-zinc-900/50 p-2.5 rounded-lg border border-zinc-800">
          <span className="text-[10px] text-zinc-400 block">Total User Limit</span>
          <span className="text-sm font-bold text-white">Unlimited</span>
        </div>
        <div className="bg-zinc-900/50 p-2.5 rounded-lg border border-zinc-800">
          <span className="text-[10px] text-zinc-400 block">IP Ownership</span>
          <span className="text-sm font-bold text-emerald-400">100% Client</span>
        </div>
        <div className="bg-zinc-900/50 p-2.5 rounded-lg border border-zinc-800">
          <span className="text-[10px] text-zinc-400 block">API Response</span>
          <span className="text-sm font-bold text-cyan-400">&lt; 50ms</span>
        </div>
      </div>
    </div>
  );
};
