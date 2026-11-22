'use client';

import React, { useState } from 'react';
import { Database, Package, FileText, CheckCircle2, TrendingUp, RefreshCw } from 'lucide-react';

export const ErpOperationsVisual: React.FC = () => {
  const [warehouse, setWarehouse] = useState<'kolkata' | 'mumbai'>('kolkata');

  const stock = {
    kolkata: [
      { sku: 'MT-SKU-901', name: 'Industrial Sensor Units', stock: '1,420 units', reorder: 'OK', status: 'In Stock' },
      { sku: 'MT-SKU-442', name: 'Edge Gateway Controller', stock: '84 units', reorder: 'Reorder Triggered', status: 'Low Stock' },
      { sku: 'MT-SKU-108', name: 'High-Torque Actuators', stock: '520 units', reorder: 'OK', status: 'In Stock' },
    ],
    mumbai: [
      { sku: 'MT-SKU-901', name: 'Industrial Sensor Units', stock: '890 units', reorder: 'OK', status: 'In Stock' },
      { sku: 'MT-SKU-442', name: 'Edge Gateway Controller', stock: '310 units', reorder: 'OK', status: 'In Stock' },
      { sku: 'MT-SKU-108', name: 'High-Torque Actuators', stock: '64 units', reorder: 'Reorder Triggered', status: 'Low Stock' },
    ],
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-7 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-zinc-800/80">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold">
            CUSTOM ERP OPERATIONS // MULTI-WAREHOUSE &amp; INVOICING
          </span>
        </div>
        <div className="flex gap-2">
          {(['kolkata', 'mumbai'] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWarehouse(w)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                warehouse === w
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                  : 'bg-zinc-900 text-zinc-500 hover:text-white'
              }`}
            >
              {w.toUpperCase()} HUB
            </button>
          ))}
        </div>
      </div>

      {/* Real-time Inventory Table */}
      <div className="relative z-10 bg-black/70 border border-zinc-800 rounded-xl p-3.5 mb-4 font-mono text-xs">
        <div className="flex items-center justify-between text-zinc-400 pb-2 border-b border-zinc-800 text-[10px]">
          <span className="flex items-center gap-1.5 text-zinc-300">
            <Package className="w-3 h-3 text-amber-400" />
            <span>BARCODE STOCK AUDIT ({warehouse.toUpperCase()} LOCATION)</span>
          </span>
          <span className="text-emerald-400">&bull; Live Barcode Scanners Synced</span>
        </div>

        <div className="space-y-1.5 pt-2">
          {stock[warehouse].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-2 rounded bg-zinc-900/60 border border-zinc-800/80 text-[11px]">
              <div>
                <span className="text-zinc-500 text-[10px] block">{item.sku}</span>
                <span className="text-white font-semibold">{item.name}</span>
              </div>
              <div className="text-right">
                <span className="text-amber-300 font-bold block">{item.stock}</span>
                <span className={`text-[10px] ${item.status === 'Low Stock' ? 'text-red-400 font-semibold' : 'text-emerald-400'}`}>
                  {item.reorder}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invoicing & GST Synchronization Strip */}
      <div className="relative z-10 bg-zinc-900/50 border border-zinc-800 rounded-xl p-3.5 mb-3 grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="p-2 rounded bg-zinc-900 border border-zinc-800">
          <span className="text-[10px] text-zinc-500 block">GST Billing</span>
          <span className="text-emerald-400 font-bold text-xs mt-0.5 block">&check; 100% Tax Compliant</span>
        </div>
        <div className="p-2 rounded bg-zinc-900 border border-zinc-800">
          <span className="text-[10px] text-zinc-500 block">Ledger Sync</span>
          <span className="text-cyan-400 font-bold text-xs mt-0.5 block">Automated</span>
        </div>
        <div className="p-2 rounded bg-zinc-900 border border-zinc-800">
          <span className="text-[10px] text-zinc-500 block">PO Approvals</span>
          <span className="text-white font-bold text-xs mt-0.5 block">Multi-Tier Rules</span>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-amber-400" />
          Next.js 15 &bull; PostgreSQL &bull; Prisma &bull; Barcode ESC/POS
        </span>
        <span className="text-emerald-400">Zero Spreadsheet Silos</span>
      </div>
    </div>
  );
};
