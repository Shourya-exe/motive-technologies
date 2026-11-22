'use client';

import React, { useState } from 'react';
import { Layers, ShieldCheck, CreditCard, Users, CheckCircle2, ArrowUpRight } from 'lucide-react';

export const SaaSSandboxVisual: React.FC = () => {
  const [activePlan, setActivePlan] = useState<'starter' | 'pro' | 'enterprise'>('pro');

  const plans = {
    starter: { price: '$49/mo', tenants: '184 Tenants', rls: 'Enforced', mrr: '$9,016', latency: '420ms' },
    pro: { price: '$149/mo', tenants: '642 Tenants', rls: 'Enforced (Dedicated DB Pool)', mrr: '$95,658', latency: '360ms' },
    enterprise: { price: '$499/mo', tenants: '98 Tenants', rls: 'Multi-AZ Isolated Schema', mrr: '$48,902', latency: '280ms' },
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-7 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-zinc-800/80">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold">
            MULTI-TENANT SAAS ENGINE // PRODUCTION CONSOLE
          </span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-emerald-400">
          Stripe Billing Live
        </span>
      </div>

      {/* Plan Switcher */}
      <div className="relative z-10 grid grid-cols-3 gap-2 mb-5">
        {(['starter', 'pro', 'enterprise'] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setActivePlan(p)}
            className={`py-2 px-3 text-xs font-mono rounded-lg border text-center transition-all ${
              activePlan === p
                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200 font-semibold ring-1 ring-emerald-500/30'
                : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            {p.toUpperCase()} ({plans[p].price})
          </button>
        ))}
      </div>

      {/* Metrics Row */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">Active Subscribers</span>
          <span className="text-xl font-bold text-white font-mono">{plans[activePlan].tenants}</span>
          <span className="text-[10px] text-emerald-400 font-mono mt-1 block">Zero cross-tenant leaks</span>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">Segment MRR</span>
          <span className="text-xl font-bold text-emerald-300 font-mono">{plans[activePlan].mrr}</span>
          <span className="text-[10px] text-zinc-400 font-mono mt-1 block">Recurring Stripe Billing</span>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">Postgres RLS</span>
          <span className="text-sm font-bold text-white font-mono">{plans[activePlan].rls}</span>
          <span className="text-[10px] text-cyan-400 font-mono mt-1 block">Row-Level Security</span>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">Edge Latency</span>
          <span className="text-xl font-bold text-white font-mono">{plans[activePlan].latency}</span>
          <span className="text-[10px] text-emerald-400 font-mono mt-1 block">Vercel Edge Network</span>
        </div>
      </div>

      {/* Tenant Status Simulation */}
      <div className="relative z-10 bg-black/70 border border-zinc-800 rounded-xl p-4 font-mono text-xs space-y-2 mb-3">
        <div className="flex items-center justify-between text-zinc-400 pb-1.5 border-b border-zinc-800 text-[10px]">
          <span>RECENT TENANT AUDIT EVENTS</span>
          <span className="text-emerald-400">&bull; Webhooks 100% Verified</span>
        </div>
        <div className="space-y-1.5 pt-1 text-zinc-300 text-[11px]">
          <p className="flex items-center justify-between">
            <span className="text-zinc-400">tenant_984.app.domain &rarr; user_signup &amp; billing_active</span>
            <span className="text-emerald-400">200 OK</span>
          </p>
          <p className="flex items-center justify-between">
            <span className="text-zinc-400">invoice.payment_succeeded &rarr; webhook dispatched</span>
            <span className="text-cyan-400">Stripe Verified</span>
          </p>
          <p className="flex items-center justify-between">
            <span className="text-zinc-400">DB query &rarr; SELECT * FROM records WHERE tenant_id = ?</span>
            <span className="text-purple-400">RLS Isolated</span>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          Next.js 15 &bull; PostgreSQL &bull; Prisma &bull; Stripe
        </span>
        <span className="text-zinc-500">Sub-second SSR</span>
      </div>
    </div>
  );
};
