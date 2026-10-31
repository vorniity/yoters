'use client';

import React, { useState, useEffect } from 'react';
import {
  Send,
  ShieldCheck,
  AlertCircle,
  Eye,
  CheckCircle2,
  Clock,
  History,
  RotateCcw,
  Sparkles,
  Layers,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { CustomerHomepagePreview } from './CustomerHomepagePreview';
import { PublishDialog } from './PublishDialog';
import { LoadingSkeleton } from './LoadingSkeleton';
import { api } from '@/lib/api';

interface PublishManagerProps {
  onRefreshAll: () => void;
  onNavigateToHistory: () => void;
}

export function PublishManager({
  onRefreshAll,
  onNavigateToHistory,
}: PublishManagerProps) {
  const [previewData, setPreviewData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState<string | null>(null);

  const fetchPublishPreview = async () => {
    try {
      setIsLoading(true);
      const res = await api.get('/v1/cms/publish/preview');
      setPreviewData(res.data);
    } catch (err) {
      console.error('Failed to load publish preview', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPublishPreview();
  }, []);

  const handlePublishConfirm = async (changeSummary: string) => {
    const res = await api.post('/v1/cms/publish', { changeSummary });
    setPublishSuccess(res.data.message || 'Release successfully deployed to production.');
    fetchPublishPreview();
    onRefreshAll();
  };

  if (isLoading) {
    return <LoadingSkeleton rows={5} type="table" />;
  }

  const summary = previewData?.summary || {
    totalSections: 0,
    visibleSections: 0,
    activeBanners: 0,
    activeCategories: 0,
    activeCuisines: 0,
    featuredRestaurants: 0,
    activePromotions: 0,
    draftContentCount: 0,
  };

  const validationIssues: string[] = previewData?.validationIssues || [];
  const isValid = previewData?.isValid ?? true;

  return (
    <div className="space-y-6">
      {/* Top Publish Overview Card */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-slate-900">Preview & Publish Staging</h2>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                isValid
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}
            >
              {isValid ? 'Ready to Deploy' : 'Validation Required'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5 max-w-2xl">
            Review staging configuration before deploying to the public customer homepage endpoint (`GET /api/v1/public/homepage`). Publishing records a version snapshot and audit log.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-center shrink-0">
          <button
            type="button"
            onClick={onNavigateToHistory}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            <History className="w-3.5 h-3.5 text-slate-500" />
            <span>Version History</span>
          </button>

          <button
            type="button"
            onClick={() => setIsDialogOpen(true)}
            disabled={!isValid}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Publish Now</span>
          </button>
        </div>
      </div>

      {publishSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span className="text-xs font-bold">{publishSuccess}</span>
          </div>
          <button
            type="button"
            onClick={() => setPublishSuccess(null)}
            className="text-xs text-emerald-700 font-semibold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Validation Banner if issues exist */}
      {validationIssues.length > 0 && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 space-y-1">
          <div className="flex items-center gap-2 font-bold text-xs text-rose-900">
            <AlertCircle className="w-4 h-4 text-rose-600" />
            <span>Publishing Pre-conditions Unmet</span>
          </div>
          <ul className="list-disc pl-5 text-xs text-rose-700 space-y-0.5">
            {validationIssues.map((issue, idx) => (
              <li key={idx}>{issue}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Manifest Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <div className="bg-white rounded-xl border border-slate-200/80 p-3 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Visible Sections</span>
          <p className="text-lg font-bold text-slate-900 mt-1">{summary.visibleSections}</p>
          <span className="text-[10px] text-slate-500">of {summary.totalSections} configured</span>
        </div>
        <div className="bg-white rounded-xl border border-slate-200/80 p-3 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Hero Banners</span>
          <p className="text-lg font-bold text-slate-900 mt-1">{summary.activeBanners}</p>
          <span className="text-[10px] text-slate-500">in rotation</span>
        </div>
        <div className="bg-white rounded-xl border border-slate-200/80 p-3 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Categories</span>
          <p className="text-lg font-bold text-slate-900 mt-1">{summary.activeCategories}</p>
          <span className="text-[10px] text-slate-500">active tags</span>
        </div>
        <div className="bg-white rounded-xl border border-slate-200/80 p-3 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Cuisines</span>
          <p className="text-lg font-bold text-slate-900 mt-1">{summary.activeCuisines}</p>
          <span className="text-[10px] text-slate-500">cuisines</span>
        </div>
        <div className="bg-white rounded-xl border border-slate-200/80 p-3 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Featured Dining</span>
          <p className="text-lg font-bold text-slate-900 mt-1">{summary.featuredRestaurants}</p>
          <span className="text-[10px] text-slate-500">spots</span>
        </div>
        <div className="bg-white rounded-xl border border-slate-200/80 p-3 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Promotions</span>
          <p className="text-lg font-bold text-slate-900 mt-1">{summary.activePromotions}</p>
          <span className="text-[10px] text-slate-500">coupons</span>
        </div>
        <div className="bg-white rounded-xl border border-slate-200/80 p-3 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Draft Copy</span>
          <p className="text-lg font-bold text-slate-900 mt-1">{summary.draftContentCount}</p>
          <span className="text-[10px] text-slate-500">pending texts</span>
        </div>
      </div>

      {/* Embedded Live Customer Preview for Final Review */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Production Staging Preview
          </span>
          <span className="text-[11px] text-slate-400">
            Verify layout on both Desktop and Mobile devices before publishing
          </span>
        </div>

        <CustomerHomepagePreview
          sections={previewData?.previewData?.sections || []}
          banners={previewData?.previewData?.banners || []}
          categories={previewData?.previewData?.categories || []}
          cuisines={previewData?.previewData?.cuisines || []}
          featuredRestaurants={previewData?.previewData?.featured || []}
          promotions={previewData?.previewData?.promotions || []}
          appContent={
            previewData?.previewData?.appContent?.reduce((acc: any, cur: any) => {
              acc[cur.key] = cur.draftValue || cur.value;
              return acc;
            }, {}) || {}
          }
          showControls={true}
        />
      </div>

      {/* Publish Dialog */}
      <PublishDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={handlePublishConfirm}
        summary={summary}
        validationIssues={validationIssues}
      />
    </div>
  );
}
