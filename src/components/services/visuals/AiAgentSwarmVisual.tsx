'use client';

import React, { useState } from 'react';
import { Bot, Cpu, CheckCircle2, Terminal, ArrowRight, ShieldCheck, Sparkles, Activity } from 'lucide-react';

export const AiAgentSwarmVisual: React.FC = () => {
  const [activeAgent, setActiveAgent] = useState<'supervisor' | 'researcher' | 'executor' | 'validator'>('supervisor');

  const agents = [
    { id: 'supervisor', name: 'Supervisor Agent', role: 'Planner & Task Decomposition', status: 'Active (State Graph)', color: 'text-red-400 border-red-500/30' },
    { id: 'researcher', name: 'RAG Retriever', role: 'Vector Search & Context Retrieval', status: 'Context Grounded', color: 'text-purple-400 border-purple-500/30' },
    { id: 'executor', name: 'Tool Calling Engine', role: 'API Execution & DB Mutation', status: 'Connected to CRM/ERP', color: 'text-emerald-400 border-emerald-500/30' },
    { id: 'validator', name: 'Hallucination Critic', role: 'Pydantic Schema & Safety Gate', status: 'Verification Passed', color: 'text-cyan-400 border-cyan-500/30' },
  ] as const;

  const agentDetails = {
    supervisor: {
      log: 'Task Received: "Audit Q3 pending invoices and notify overdue accounts via WhatsApp". Generating DAG execution plan...',
      state: 'Graph State: Node_01 -> Node_02 -> Node_03',
      action: 'Routing payload to Tool Calling Engine with Pydantic verification bounds.',
    },
    researcher: {
      log: 'Querying PostgreSQL pgvector: "Company payment terms & SLA grace period". Cosine similarity: 0.94.',
      state: 'RAG Context: 3 chunks retrieved and passed to memory buffer.',
      action: 'Grounded citation verified. Zero hallucination detected.',
    },
    executor: {
      log: 'Calling ERP API: GET /api/v2/invoices?status=unpaid. 4 matching records extracted.',
      state: 'Tool Output: Payload formatted into WhatsApp Cloud API interactive message.',
      action: 'Preparing webhook dispatch to Meta verified number with idempotency token.',
    },
    validator: {
      log: 'Schema check: Outbound payload conforms to StrictEnterpriseInvoiceSchema.',
      state: 'Confidence score: 0.992. No PII leaks detected.',
      action: 'Approval gate granted. Action execution logged to immutable audit ledger.',
    },
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-7 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />

      {/* Header bar */}
      <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-zinc-800/80">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold">
            LANGGRAPH MULTI-AGENT SWARM // LIVE TELEMETRY
          </span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
          Latency: 142ms
        </span>
      </div>

      {/* Interactive Agent Selectors */}
      <div className="relative z-10 grid grid-cols-2 gap-2.5 mb-5">
        {agents.map((agent) => (
          <button
            key={agent.id}
            type="button"
            onClick={() => setActiveAgent(agent.id)}
            className={`p-3 rounded-xl border text-left transition-all duration-200 ${
              activeAgent === agent.id
                ? 'bg-zinc-900/90 border-red-500/50 shadow-md ring-1 ring-red-500/30'
                : 'bg-zinc-900/30 border-zinc-800/80 hover:bg-zinc-900/60 text-zinc-400'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-xs font-bold text-white flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-motive-red" />
                {agent.name}
              </span>
              <span className={`w-1.5 h-1.5 rounded-full ${activeAgent === agent.id ? 'bg-motive-red' : 'bg-zinc-600'}`} />
            </div>
            <p className="text-[11px] text-zinc-400 line-clamp-1">{agent.role}</p>
          </button>
        ))}
      </div>

      {/* Live Terminal Output Box */}
      <div className="relative z-10 bg-black/80 border border-zinc-800/90 rounded-xl p-4 font-mono text-xs space-y-2">
        <div className="flex items-center justify-between text-zinc-500 text-[10px] pb-1 border-b border-zinc-800">
          <span className="flex items-center gap-1">
            <Terminal className="w-3 h-3 text-motive-red" />
            <span>SWARM EXECUTION TRACE</span>
          </span>
          <span className="text-emerald-400 font-semibold">Deterministic State: OK</span>
        </div>
        <div className="text-zinc-300 space-y-1.5 pt-1">
          <p className="text-emerald-400 flex items-start gap-1.5">
            <span className="text-zinc-500 shrink-0">&gt;</span>
            <span>{agentDetails[activeAgent].log}</span>
          </p>
          <p className="text-cyan-400 flex items-start gap-1.5">
            <span className="text-zinc-500 shrink-0">&gt;</span>
            <span>{agentDetails[activeAgent].state}</span>
          </p>
          <p className="text-purple-300 flex items-start gap-1.5">
            <span className="text-zinc-500 shrink-0">&gt;</span>
            <span>{agentDetails[activeAgent].action}</span>
          </p>
        </div>
      </div>

      {/* Bottom status badges */}
      <div className="relative z-10 mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
        <span className="flex items-center gap-1 text-emerald-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          Zero Hallucination Guardrails Active
        </span>
        <span className="text-zinc-500">PostgreSQL pgvector</span>
      </div>
    </div>
  );
};
