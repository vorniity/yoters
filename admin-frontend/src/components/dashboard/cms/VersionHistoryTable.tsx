'use client';

import React from 'react';
import { History, RotateCcw, Eye, Clock, User, CheckCircle2, FileCode } from 'lucide-react';

export interface VersionItem {
  id: string;
  versionNumber: number;
  snapshot: string;
  publishedBy: string;
  changeSummary?: string | null;
  status: string;
  createdAt: string;
}

interface VersionHistoryTableProps {
  versions: VersionItem[];
  onRollback: (version: VersionItem) => void;
  onInspect: (version: VersionItem) => void;
  isRollingBack?: boolean;
}

export function VersionHistoryTable({
  versions,
  onRollback,
  onInspect,
  isRollingBack = false,
}: VersionHistoryTableProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/60 text-slate-500 font-bold uppercase tracking-wider">
              <th className="py-3 px-4">Release Version</th>
              <th className="py-3 px-4">Published Date</th>
              <th className="py-3 px-4">Publisher</th>
              <th className="py-3 px-4">Change Summary</th>
              <th className="py-3 px-4 text-center">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {versions.map((ver, idx) => {
              const isLatest = idx === 0;

              return (
                <tr key={ver.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-slate-900 px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                        v{ver.versionNumber}.0
                      </span>
                      {isLatest && (
                        <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Current Live
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="py-3 px-4 text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{new Date(ver.createdAt).toLocaleDateString()}</span>
                      <span className="text-[11px] text-slate-400">
                        {new Date(ver.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </td>

                  <td className="py-3 px-4 text-slate-700 font-medium">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span>{ver.publishedBy}</span>
                    </div>
                  </td>

                  <td className="py-3 px-4 text-slate-700 max-w-xs truncate">
                    {ver.changeSummary || 'Production content release'}
                  </td>

                  <td className="py-3 px-4 text-center">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {ver.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onInspect(ver)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[11px] font-semibold cursor-pointer shadow-2xs"
                        title="Inspect snapshot payload"
                      >
                        <FileCode className="w-3 h-3 text-slate-400" />
                        <span>Inspect</span>
                      </button>

                      {!isLatest && (
                        <button
                          type="button"
                          onClick={() => onRollback(ver)}
                          disabled={isRollingBack}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-50 hover:bg-rose-100 text-[#FF294B] text-[11px] font-semibold border border-rose-200 cursor-pointer shadow-2xs disabled:opacity-50"
                          title="Restore this version"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Rollback</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
