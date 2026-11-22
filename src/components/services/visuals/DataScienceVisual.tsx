'use client';

import React, { useState } from 'react';
import { Cpu, CheckCircle2, TrendingUp, Sparkles, Terminal, Shield } from 'lucide-react';

export const DataScienceVisual: React.FC = () => {
  const [modelType, setModelType] = useState<'forecasting' | 'churn' | 'ocr'>('forecasting');

  const models = {
    forecasting: {
      name: 'Demand Forecast Model (XGBoost)',
      metric: '96.2%',
      metricLabel: 'Out-of-sample R² Accuracy',
      latency: '24ms',
      features: ['Rolling 30d Volume (42%)', 'Seasonality Indices (28%)', 'Discount Elasticity (18%)', 'Stockout History (12%)'],
      status: 'Docker Endpoint: Production Live',
    },
    churn: {
      name: 'Customer Churn Propensity (Random Forest)',
      metric: '94.8%',
      metricLabel: 'Precision / Recall AUC',
      latency: '38ms',
      features: ['Login Recency (38%)', 'Ticket Resolution Time (26%)', 'Feature Adoption Depth (22%)', 'Contract Tenancy (14%)'],
      status: 'Continuous Retraining Active',
    },
    ocr: {
      name: 'Document Entity Extraction (BERT + Vision)',
      metric: '99.1%',
      metricLabel: 'Field Extraction F1 Score',
      latency: '82ms',
      features: ['Bounding Box Coordinates', 'Semantic Token Distance', 'Invoice Total Layout', 'Vendor GST Pattern'],
      status: 'ONNX Runtime Accelerated',
    },
  };

  const current = models[modelType];

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-7 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-zinc-800/80">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold">
            PROPRIETARY ML PIPELINE // PRODUCTION INFERENCE
          </span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-purple-400">
          FastAPI &bull; Dockerized
        </span>
      </div>

      {/* Model Selector Tabs */}
      <div className="relative z-10 grid grid-cols-3 gap-2 mb-5">
        {[
          { id: 'forecasting', label: 'Demand Forecast' },
          { id: 'churn', label: 'Churn Propensity' },
          { id: 'ocr', label: 'Document OCR' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setModelType(tab.id as any)}
            className={`py-2 px-3 text-xs font-mono rounded-lg border text-center transition-all ${
              modelType === tab.id
                ? 'bg-purple-950/60 border-purple-500/50 text-purple-200 font-semibold'
                : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active Model KPI Banner */}
      <div className="relative z-10 bg-black/60 border border-zinc-800 rounded-xl p-4 mb-4 grid grid-cols-2 gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">Architecture</span>
          <p className="text-sm font-bold text-white font-mono">{current.name}</p>
          <span className="text-[11px] text-emerald-400 font-mono mt-1 block">&bull; {current.status}</span>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1">{current.metricLabel}</span>
          <span className="text-2xl font-extrabold text-purple-300 font-mono">{current.metric}</span>
          <span className="text-[11px] text-zinc-400 font-mono block mt-0.5">Inference: {current.latency}</span>
        </div>
      </div>

      {/* Feature Importance Weights */}
      <div className="relative z-10 bg-zinc-900/40 border border-zinc-800/80 rounded-xl p-4 mb-4 space-y-2.5">
        <span className="text-[10px] font-mono uppercase text-zinc-400 block">
          Key Predictive Feature Weights
        </span>
        <div className="space-y-1.5">
          {current.features.map((feat, i) => (
            <div key={i} className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-300">{feat.split(' (')[0]}</span>
              <span className="text-purple-400 font-semibold">{feat.split(' (')[1]?.replace(')', '') || 'Active'}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5 text-zinc-400">
          <Cpu className="w-3.5 h-3.5 text-purple-400" />
          PyTorch &bull; Scikit-Learn &bull; XGBoost &bull; MLflow
        </span>
        <span className="text-emerald-400">Zero Data Drift</span>
      </div>
    </div>
  );
};
