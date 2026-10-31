'use client';

import React, { useState } from 'react';
import { Send, X, AlertCircle, CheckCircle2, ShieldCheck, Clock } from 'lucide-react';

interface PublishDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (changeSummary: string) => Promise<void>;
  summary: {
    totalSections: number;
    visibleSections: number;
    activeBanners: number;
    activeCategories: number;
    activeCuisines: number;
    featuredRestaurants: number;
    activePromotions: number;
    draftContentCount: number;
  };
  validationIssues?: string[];
}

export function PublishDialog({
  isOpen,
  onClose,
  onConfirm,
  summary,
  validationIssues = [],
}: PublishDialogProps) {
  const [changeSummary, setChangeSummary] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validationIssues.length > 0) {
      setError('Please resolve all validation issues before publishing.');
      return;
    }

    try {
      setIsPublishing(true);
      setError(null);
      await onConfirm(changeSummary || 'Production storefront release');
      onClose();
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Publishing failed');
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden my-8">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#FF294B] flex items-center justify-center shrink-0">
              <Send className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Publish Production Release</h3>
              <p className="text-xs text-slate-500">
                Transactional deployment to customer web & mobile API
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Validation Status */}
          {validationIssues.length > 0 ? (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Publishing Blocked ({validationIssues.length} issues)</span>
              </div>
              <ul className="list-disc pl-5 text-[11px] space-y-0.5 text-rose-700">
                {validationIssues.map((issue, idx) => (
                  <li key={idx}>{issue}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs">
                <p className="font-bold text-emerald-900">Ready For Production Deployment</p>
                <p className="text-[11px] text-emerald-700 mt-0.5">
                  Content integrity checks passed. All changes will be committed in a PostgreSQL transaction, snapshot created, and audit log recorded.
                </p>
              </div>
            </div>
          )}

          {/* Release Manifest Summary */}
          <div className="rounded-xl border border-slate-200 p-3.5 bg-slate-50/50 space-y-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Release Manifest
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex justify-between border-b border-slate-200/60 pb-1">
                <span className="text-slate-500">Visible Sections:</span>
                <span className="font-bold text-slate-800">{summary.visibleSections} of {summary.totalSections}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200/60 pb-1">
                <span className="text-slate-500">Active Banners:</span>
                <span className="font-bold text-slate-800">{summary.activeBanners}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200/60 pb-1">
                <span className="text-slate-500">Categories:</span>
                <span className="font-bold text-slate-800">{summary.activeCategories}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200/60 pb-1">
                <span className="text-slate-500">Cuisines:</span>
                <span className="font-bold text-slate-800">{summary.activeCuisines}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Featured Dining:</span>
                <span className="font-bold text-slate-800">{summary.featuredRestaurants}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Promotions:</span>
                <span className="font-bold text-slate-800">{summary.activePromotions}</span>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Release Notes / Change Summary</label>
            <input
              type="text"
              value={changeSummary}
              onChange={(e) => setChangeSummary(e.target.value)}
              placeholder="e.g. Launched Diwali Festive Banner, updated trending biryani spots"
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isPublishing}
              className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPublishing || validationIssues.length > 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isPublishing ? 'Deploying...' : 'Confirm & Publish'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
