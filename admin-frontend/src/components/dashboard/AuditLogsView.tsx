'use client';

import React from 'react';
import { ShieldCheck, Database } from 'lucide-react';
import { AuditLogItem } from './AuditLogsTable';

interface AuditLogsViewProps {
  logs?: AuditLogItem[];
  dbLatency?: number;
}

export function AuditLogsView({ logs, dbLatency = 14 }: AuditLogsViewProps) {
  const getBadge = (action: string) => {
    switch (action) {
      case 'OWNER_LOGIN_SUCCESS':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-50 text-emerald-700">
            OWNER_LOGIN
          </span>
        );
      case 'SYSTEM_INITIALIZED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-blue-50 text-blue-700">
            INITIALIZED
          </span>
        );
      case 'CACHE_FLUSHED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-amber-50 text-amber-700">
            CACHE_FLUSH
          </span>
        );
      case 'DB_BACKUP_TRIGGERED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-cyan-50 text-cyan-700">
            DB_BACKUP
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-slate-100 text-slate-700">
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
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Security & Audit Logs</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Immutable administrative events logged in PostgreSQL table: <code className="font-mono text-[#ff334b]">audit_logs</code>
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 font-mono shadow-xs">
          <Database className="w-3.5 h-3.5 text-emerald-600" />
          <span>PostgreSQL (yoters)</span>
          <span className="text-slate-300">•</span>
          <span className="text-emerald-600 font-bold">{dbLatency}ms</span>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/60 text-slate-500 font-semibold">
                <th className="py-3 px-4">Event / Action</th>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Details</th>
                <th className="py-3 px-4">IP Address</th>
                <th className="py-3 px-4 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs && logs.length > 0 ? (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">{getBadge(log.action)}</td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-900">{log.user?.name || 'System'}</span>
                      {log.user?.email && (
                        <span className="block text-[10px] text-slate-400 font-mono">
                          {log.user.email}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 text-xs">{log.details || '—'}</td>
                    <td className="py-3 px-4 font-mono text-slate-500 text-[11px]">
                      {log.ipAddress}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-slate-500 text-[11px]">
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
    </div>
  );
}
