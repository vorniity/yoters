'use client';

import React from 'react';
import { Sparkles, RefreshCw, Eye, Send, Database, CheckCircle2, Clock } from 'lucide-react';

interface CMSHeaderProps {
  currentVersion: number;
  lastPublishedDate: string | null;
  onRefresh: () => void;
  isRefreshing: boolean;
  onOpenPublish: () => void;
  onOpenPreview: () => void;
  hasDrafts?: boolean;
}

export function CMSHeader({
  currentVersion,
  lastPublishedDate,
  onRefresh,
  isRefreshing,
  onOpenPublish,
  onOpenPreview,
  hasDrafts = false,
}: CMSHeaderProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">UI Updates & CMS</h1>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>PostgreSQL Synchronized</span>
          </span>
          {hasDrafts && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
              Drafts Pending
            </span>
          )}
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Publish dynamic menus, hero carousels, cuisine collections, and promotional layouts to future customer web and mobile platforms.
        </p>

        <div className="flex items-center gap-4 mt-2.5 text-[11px] text-slate-500">
          <div className="flex items-center gap-1">
            <Database className="w-3.5 h-3.5 text-slate-400" />
            <span>Target:</span>
            <span className="font-semibold text-slate-700">Yoters Core Engine</span>
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Active Release:</span>
            <span className="font-semibold text-slate-700">
              {currentVersion > 0 ? `v${currentVersion}.0 (Live)` : 'Initial Draft (v0)'}
            </span>
          </div>
          {lastPublishedDate && (
            <div className="hidden sm:flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Published:</span>
              <span className="font-medium text-slate-600">
                {new Date(lastPublishedDate).toLocaleDateString()} {new Date(lastPublishedDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 self-start md:self-center shrink-0">
        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer shadow-2xs disabled:opacity-50"
          title="Refresh live counts from PostgreSQL"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#FF294B]' : ''}`} />
        </button>

        <button
          type="button"
          onClick={onOpenPreview}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
        >
          <Eye className="w-3.5 h-3.5 text-slate-500" />
          <span>Live Preview</span>
        </button>

        <button
          type="button"
          onClick={onOpenPublish}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Publish Changes</span>
        </button>
      </div>
    </div>
  );
}
