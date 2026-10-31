'use client';

import React, { useState } from 'react';
import { History, RotateCcw, X, FileCode, CheckCircle2, AlertCircle } from 'lucide-react';
import { VersionHistoryTable, VersionItem } from './VersionHistoryTable';
import { EmptyState } from './EmptyState';
import { LoadingSkeleton } from './LoadingSkeleton';
import { api } from '@/lib/api';

interface VersionHistoryManagerProps {
  versions: VersionItem[];
  isLoading: boolean;
  onRefresh: () => void;
  onNavigateToPublish: () => void;
}

export function VersionHistoryManager({
  versions,
  isLoading,
  onRefresh,
  onNavigateToPublish,
}: VersionHistoryManagerProps) {
  const [inspectingVersion, setInspectingVersion] = useState<VersionItem | null>(null);
  const [isRollingBack, setIsRollingBack] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null,
  );

  const handleRollback = async (version: VersionItem) => {
    const ok = confirm(
      `Are you sure you want to rollback to version v${version.versionNumber}.0? This will overwrite working sections and copywriting with the snapshot from ${new Date(version.createdAt).toLocaleString()}.`,
    );
    if (!ok) return;

    try {
      setIsRollingBack(true);
      setFeedback(null);
      const res = await api.post(`/v1/cms/rollback/${version.id}`);
      setFeedback({
        type: 'success',
        message: res.data.message || `Successfully rolled back to version v${version.versionNumber}.0.`,
      });
      onRefresh();
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err?.response?.data?.message || 'Rollback failed',
      });
    } finally {
      setIsRollingBack(false);
    }
  };

  let parsedSnapshot: any = null;
  if (inspectingVersion) {
    try {
      parsedSnapshot = JSON.parse(inspectingVersion.snapshot);
    } catch {
      parsedSnapshot = { error: 'Failed to parse snapshot' };
    }
  }

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-900">Release Version History</h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
              {versions.length} Releases Logged
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit trail of historical published CMS snapshots with 1-click rollback restoration.
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateToPublish}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <span>Go to Publish Center</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-xl text-xs flex items-center gap-2.5 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Table or Empty State */}
      {isLoading ? (
        <LoadingSkeleton rows={4} type="table" />
      ) : versions.length > 0 ? (
        <VersionHistoryTable
          versions={versions}
          onRollback={handleRollback}
          onInspect={(v) => setInspectingVersion(v)}
          isRollingBack={isRollingBack}
        />
      ) : (
        <EmptyState
          icon={History}
          title="No published releases yet"
          description="Every time you publish storefront updates from the Preview & Publish portal, an immutable snapshot is recorded in PostgreSQL. You can compare changes and roll back anytime."
          actionLabel="Publish First Release"
          onAction={onNavigateToPublish}
        />
      )}

      {/* Snapshot Inspection Modal */}
      {inspectingVersion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden my-8">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Release v{inspectingVersion.versionNumber}.0 Snapshot
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Published on {new Date(inspectingVersion.createdAt).toLocaleString()} by {inspectingVersion.publishedBy}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectingVersion(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                <span className="font-bold text-slate-700">Change Summary:</span>
                <p className="text-slate-600 mt-0.5">{inspectingVersion.changeSummary || 'No summary specified'}</p>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-700">Snapshot JSON Manifest</span>
                <pre className="p-3.5 rounded-xl bg-slate-900 text-emerald-400 font-mono text-[11px] overflow-x-auto max-h-96 leading-relaxed">
                  {JSON.stringify(parsedSnapshot, null, 2)}
                </pre>
              </div>
            </div>

            <div className="px-6 py-3 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setInspectingVersion(null)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
