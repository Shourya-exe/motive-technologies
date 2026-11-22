'use client';

import React, { useState } from 'react';
import { Terminal, ShieldCheck, CheckCircle2, Cloud, ArrowRight, RefreshCw, Zap } from 'lucide-react';

export const CloudDevOpsVisual: React.FC = () => {
  const [pipelineState, setPipelineState] = useState<'idle' | 'running' | 'deployed'>('deployed');

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-7 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-zinc-800/80">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold">
            CI/CD PIPELINE &amp; CLOUD DEVOPS // TELEMETRY
          </span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-emerald-400">
          Uptime: 99.99% SLA
        </span>
      </div>

      {/* CI/CD Stages Horizontal Flow */}
      <div className="relative z-10 grid grid-cols-4 gap-2 text-center text-xs font-mono mb-4">
        {[
          { step: '01', title: 'Lint & Test', status: '34 Tests Passed', color: 'border-emerald-500/40 text-emerald-300' },
          { step: '02', title: 'Docker Build', status: 'Multi-stage Layer', color: 'border-emerald-500/40 text-emerald-300' },
          { step: '03', title: 'Terraform IaC', status: 'Infra Verified', color: 'border-emerald-500/40 text-emerald-300' },
          { step: '04', title: 'Canary Deploy', status: 'Zero Downtime', color: 'border-cyan-500/50 text-cyan-200' },
        ].map((s, i) => (
          <div key={i} className={`p-2.5 rounded-xl bg-zinc-900/60 border ${s.color}`}>
            <span className="text-[9px] text-zinc-500 block mb-0.5">STEP {s.step}</span>
            <span className="font-bold text-white block text-[11px]">{s.title}</span>
            <span className="text-[10px] text-emerald-400 mt-1 block">&check; {s.status}</span>
          </div>
        ))}
      </div>

      {/* Live Cluster Monitoring Log */}
      <div className="relative z-10 bg-black/80 border border-zinc-800 rounded-xl p-4 font-mono text-xs space-y-2 mb-3">
        <div className="flex items-center justify-between text-zinc-500 text-[10px] pb-1 border-b border-zinc-800">
          <span className="flex items-center gap-1.5 text-zinc-300">
            <Terminal className="w-3 h-3 text-cyan-400" />
            <span>AWS ECS CLUSTER TELEMETRY (MULTI-AZ US-EAST-1)</span>
          </span>
          <span className="text-emerald-400">Auto-Scaling: Normal</span>
        </div>
        <div className="space-y-1 pt-1 text-[11px] text-zinc-300">
          <p className="flex justify-between">
            <span className="text-zinc-400">Target Group Health:</span>
            <span className="text-emerald-400">8/8 Containers Healthy (0 Unhealthy)</span>
          </p>
          <p className="flex justify-between">
            <span className="text-zinc-400">Average P99 Response:</span>
            <span className="text-cyan-400">18.4ms</span>
          </p>
          <p className="flex justify-between">
            <span className="text-zinc-400">AWS RDS Automated Snapshot:</span>
            <span className="text-purple-300">Point-in-Time Active (Retained 30d)</span>
          </p>
          <p className="flex justify-between">
            <span className="text-zinc-400">WAF &amp; DDoS Shielding:</span>
            <span className="text-emerald-400">0 Malicious Drops in Last 24h</span>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5 text-zinc-400">
          <Cloud className="w-3.5 h-3.5 text-cyan-400" />
          AWS &bull; Docker &bull; Kubernetes &bull; Terraform &bull; GitHub Actions
        </span>
        <span className="text-emerald-400">Zero-Downtime Rollouts</span>
      </div>
    </div>
  );
};
