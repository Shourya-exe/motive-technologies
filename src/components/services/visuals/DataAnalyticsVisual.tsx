'use client';

import React, { useState } from 'react';
import { BarChart3, TrendingUp, Database, ArrowUpRight, CheckCircle2, RefreshCw } from 'lucide-react';

export const DataAnalyticsVisual: React.FC = () => {
  const [selectedCohort, setSelectedCohort] = useState<'30d' | '60d' | '90d'>('30d');

  const cohortData = {
    '30d': { retention: '88.4%', ltv: '$4,820', cacPayback: '2.1 Mo', churnRisk: 'Low (2.4%)' },
    '60d': { retention: '79.2%', ltv: '$7,450', cacPayback: '3.4 Mo', churnRisk: 'Normal (4.1%)' },
    '90d': { retention: '74.6%', ltv: '$11,200', cacPayback: '4.2 Mo', churnRisk: 'Guarded (5.8%)' },
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-7 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-zinc-800/80">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold">
            EXECUTIVE REVENUE BI // REAL-TIME TELEMETRY
          </span>
        </div>
        <div className="flex items-center gap-1 font-mono text-[11px] bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-emerald-400">
          <RefreshCw className="w-3 h-3 animate-spin" />
          <span>Synced 2m ago</span>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">Cohort Retention</span>
          <span className="text-xl font-extrabold text-white font-mono">{cohortData[selectedCohort].retention}</span>
          <span className="text-[10px] text-emerald-400 flex items-center gap-0.5 mt-1 font-mono">
            <TrendingUp className="w-2.5 h-2.5" /> +4.2% vs baseline
          </span>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">Projected LTV</span>
          <span className="text-xl font-extrabold text-white font-mono">{cohortData[selectedCohort].ltv}</span>
          <span className="text-[10px] text-emerald-400 flex items-center gap-0.5 mt-1 font-mono">
            <TrendingUp className="w-2.5 h-2.5" /> +12.8% YoY
          </span>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">CAC Payback</span>
          <span className="text-xl font-extrabold text-white font-mono">{cohortData[selectedCohort].cacPayback}</span>
          <span className="text-[10px] text-zinc-400 font-mono mt-1 block">Industry avg: 5.5 Mo</span>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">Churn Anomaly</span>
          <span className="text-xl font-extrabold text-white font-mono">{cohortData[selectedCohort].churnRisk}</span>
          <span className="text-[10px] text-emerald-400 font-mono mt-1 block">Zero alert breaches</span>
        </div>
      </div>

      {/* Interactive Bar Chart Representation */}
      <div className="relative z-10 bg-black/70 border border-zinc-800 rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between mb-3 text-xs font-mono">
          <span className="text-zinc-400 flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />
            <span>MONTHLY REVENUE PACING &amp; PIPELINE YIELD</span>
          </span>
          <div className="flex gap-1.5">
            {(['30d', '60d', '90d'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCohort(c)}
                className={`px-2 py-0.5 text-[10px] rounded font-mono transition-colors ${
                  selectedCohort === c
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {c.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Bar Columns */}
        <div className="grid grid-cols-6 gap-2 items-end h-28 pt-4 pb-1 px-2 border-b border-zinc-800">
          {[
            { label: 'Jan', h: '55%', val: '$38k' },
            { label: 'Feb', h: '68%', val: '$49k' },
            { label: 'Mar', h: '82%', val: '$62k' },
            { label: 'Apr', h: '74%', val: '$56k' },
            { label: 'May', h: '91%', val: '$74k' },
            { label: 'Jun (Pacing)', h: '96%', val: '$81k', active: true },
          ].map((bar, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 h-full justify-end">
              <span className="text-[9px] font-mono text-zinc-400">{bar.val}</span>
              <div
                style={{ height: bar.h }}
                className={`w-full rounded-t transition-all duration-300 ${
                  bar.active
                    ? 'bg-gradient-to-t from-cyan-600 to-cyan-400 shadow-lg shadow-cyan-500/20'
                    : 'bg-zinc-800 hover:bg-zinc-700'
                }`}
              />
              <span className="text-[9px] font-mono text-zinc-500">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Strip */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5 text-zinc-400">
          <Database className="w-3.5 h-3.5 text-cyan-400" />
          dbt &bull; PostgreSQL &bull; Snowflake &bull; Superset
        </span>
        <span className="text-emerald-400">Query Time: 34ms</span>
      </div>
    </div>
  );
};
