'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';

export interface AuditLogItem {
  id: string;
  action: string;
  details?: string;
  ipAddress: string;
  createdAt: string;
  user?: {
    name: string;
    email: string;
    role: string;
  } | null;
}

interface AuditLogsTableProps {
  logs?: AuditLogItem[];
}

export function AuditLogsTable({ logs }: AuditLogsTableProps) {
  const getBadge = (action: string) => {
    switch (action) {
      case 'OWNER_LOGIN_SUCCESS':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#ff385c]/15 text-[#ff758f] border border-[#ff385c]/30">
            OWNER_LOGIN
          </span>
        );
      case 'SYSTEM_INITIALIZED':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-slate-800 text-slate-200 border border-slate-700">
            INITIALIZED
          </span>
        );
      case 'CACHE_FLUSHED':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/25">
            CACHE_FLUSH
          </span>
        );
      case 'DB_BACKUP_TRIGGERED':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
            DB_BACKUP
          </span>
        );
      case 'UNAUTHORIZED_LOGIN_ATTEMPT':
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-red-500/20 text-red-300 border border-red-500/40">
            SECURITY_BLOCK
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-slate-800 text-slate-300 border border-slate-700">
            {action}
          </span>
        );
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 border border-white/5 relative">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#ff385c]" />
            <span>Platform Security & Audit Trail</span>
          </h2>
          <p className="text-xs text-slate-400">
            Immutable administrative events logged in PostgreSQL table: <code className="text-[#ff758f] font-mono">audit_logs</code>
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-mono text-[11px]">
              <th className="pb-3 font-semibold">Event / Action</th>
              <th className="pb-3 font-semibold">Initiator / User</th>
              <th className="pb-3 font-semibold">Details</th>
              <th className="pb-3 font-semibold">IP Address</th>
              <th className="pb-3 font-semibold text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-sans">
            {logs && logs.length > 0 ? (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 pr-3">{getBadge(log.action)}</td>
                  <td className="py-3 pr-3 text-slate-200">
                    <span className="font-semibold text-white">{log.user?.name || 'System'}</span>
                    {log.user?.email && (
                      <span className="block text-[10px] text-slate-400 font-mono">
                        {log.user.email}
                      </span>
                    )}
                  </td>
                  <td className="py-3 pr-3 text-slate-300 text-xs max-w-xs truncate">
                    {log.details || '—'}
                  </td>
                  <td className="py-3 pr-3 text-slate-400 font-mono text-[11px]">
                    {log.ipAddress}
                  </td>
                  <td className="py-3 text-right text-slate-400 font-mono text-[11px]">
                    {formatDate(log.createdAt)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-400">
                  No security events recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
