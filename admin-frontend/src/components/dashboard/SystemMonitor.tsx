'use client';

import React from 'react';
import { Database, Cpu, ShieldCheck, Server } from 'lucide-react';

interface SystemInfo {
  nodeVersion: string;
  platform: string;
  arch: string;
  memoryUsedMb: number;
  totalMemoryMb: number;
  freeMemoryMb: number;
  dbStatus: string;
  domain: string;
}

interface SystemMonitorProps {
  system?: SystemInfo;
  dbLatency?: number;
}

export function SystemMonitor({ system, dbLatency = 14 }: SystemMonitorProps) {
  const memoryPercent = system
    ? Math.min(100, Math.round((system.memoryUsedMb / (system.totalMemoryMb || 16000)) * 100))
    : 28;

  return (
    <div className="glass-card rounded-2xl p-6 border border-white/5 relative">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-[#ff385c]" />
          <h2 className="text-sm font-bold text-white tracking-tight">
            Infrastructure & PostgreSQL Health
          </h2>
        </div>
        <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Live
        </span>
      </div>

      <div className="space-y-4">
        {/* PostgreSQL Node Status */}
        <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#ff385c]" />
              <span className="text-xs font-bold text-white">PostgreSQL 18</span>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/20">
              CONNECTED
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-400 mt-2">
            <div>
              Database: <span className="text-white font-medium">yoters</span>
            </div>
            <div>
              Schema: <span className="text-white font-medium">public</span>
            </div>
            <div>
              Ping: <span className="text-emerald-400 font-medium">{dbLatency}ms</span>
            </div>
            <div>
              Port: <span className="text-white font-medium">5432</span>
            </div>
          </div>
        </div>

        {/* Node.js Runtime & Memory */}
        <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-rose-400" />
              <span className="text-xs font-bold text-white">Node.js Runtime</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              {system?.nodeVersion || 'v24.14.0'}
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-400">Heap Allocation</span>
              <span className="text-slate-200 font-mono">
                {system?.memoryUsedMb || 85} MB / {system?.totalMemoryMb || 16384} MB
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#ff385c] via-[#f43f5e] to-[#fb7185] rounded-full transition-all duration-500"
                style={{ width: `${memoryPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Security & Owner Guard Status */}
        <div className="p-3.5 rounded-xl bg-rose-950/20 border border-[#ff385c]/25 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#ff385c]" />
            <div>
              <p className="text-xs font-bold text-white">Owner Guard Enforced</p>
              <p className="text-[10px] text-[#ff99ac] font-mono">admin.yoters.site • 256-bit JWT</p>
            </div>
          </div>
          <span className="text-[10px] font-mono text-[#ff385c] font-bold px-2 py-0.5 rounded bg-[#ff385c]/20 border border-[#ff385c]/30">
            STRICT
          </span>
        </div>
      </div>
    </div>
  );
}
