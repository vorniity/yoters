'use client';

import React, { useState, useEffect } from 'react';
import {
  FileText,
  Save,
  Send,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  Layers,
  Search,
  Megaphone,
} from 'lucide-react';
import { LoadingSkeleton } from './LoadingSkeleton';
import { api } from '@/lib/api';

export interface AppContentItem {
  id: string;
  key: string;
  value: string;
  group: string;
  draftValue?: string | null;
  isDraft: boolean;
  isPublished: boolean;
}

interface AppContentManagerProps {
  content: AppContentItem[];
  isLoading: boolean;
  onRefresh: () => void;
}

export function AppContentManager({
  content,
  isLoading,
  onRefresh,
}: AppContentManagerProps) {
  const [draftValues, setDraftValues] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null,
  );

  useEffect(() => {
    const map: Record<string, string> = {};
    for (const item of content) {
      map[item.id] = item.draftValue !== null && item.draftValue !== undefined ? item.draftValue : item.value;
    }
    setDraftValues(map);
  }, [content]);

  const handleChange = (id: string, text: string) => {
    setDraftValues((prev) => ({ ...prev, [id]: text }));
    setFeedback(null);
  };

  const handleSaveDrafts = async () => {
    try {
      setIsSaving(true);
      setFeedback(null);
      const itemsToUpdate = Object.entries(draftValues).map(([id, draftValue]) => ({
        id,
        draftValue,
      }));

      await api.post('/v1/cms/app-content/bulk-draft', { items: itemsToUpdate });
      setFeedback({ type: 'success', message: 'All draft changes saved successfully.' });
      onRefresh();
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err?.response?.data?.message || 'Failed to save drafts',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublishAll = async () => {
    try {
      setIsPublishing(true);
      setFeedback(null);
      await api.post('/v1/cms/app-content/bulk-publish');
      setFeedback({
        type: 'success',
        message: 'All copywriting changes published live to production.',
      });
      onRefresh();
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err?.response?.data?.message || 'Failed to publish content',
      });
    } finally {
      setIsPublishing(false);
    }
  };

  const grouped = content.reduce((acc, item) => {
    const g = item.group || 'general';
    if (!acc[g]) acc[g] = [];
    acc[g].push(item);
    return acc;
  }, {} as Record<string, AppContentItem[]>);

  const groupLabels: Record<string, { label: string; icon: any; desc: string }> = {
    hero: {
      label: 'Homepage Hero & Header',
      icon: Sparkles,
      desc: 'Top headline, subtitle, and primary value proposition.',
    },
    search: {
      label: 'Search & Discovery',
      icon: Search,
      desc: 'Placeholder hints and query encouragement copy.',
    },
    announcements: {
      label: 'Announcement & Alerts',
      icon: Megaphone,
      desc: 'Top banners for special events and system notices.',
    },
    promotional: {
      label: 'Promotional Highlights',
      icon: FileText,
      desc: 'Marketing disclaimers and offer conditions.',
    },
    footer: {
      label: 'Footer & Legal',
      icon: Layers,
      desc: 'Platform description, copyright notice, and policies.',
    },
    about: {
      label: 'About Yoters Story',
      icon: HelpCircle,
      desc: 'Brand story and platform vision text.',
    },
  };

  const hasDrafts = content.some((c) => c.isDraft);

  return (
    <div className="space-y-4">
      {/* Action Header */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-900">App Content & Copywriting</h2>
            {hasDrafts && (
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                Unpublished Drafts Exist
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage customer-facing messaging, search placeholders, announcements, and footer copy with draft/publish staging.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={handleSaveDrafts}
            disabled={isSaving || isPublishing}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5 text-slate-500" />
            <span>{isSaving ? 'Saving Drafts...' : 'Save Drafts'}</span>
          </button>

          <button
            type="button"
            onClick={handlePublishAll}
            disabled={isSaving || isPublishing}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isPublishing ? 'Publishing...' : 'Publish All Copy'}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Grouped Copy Editors */}
      {isLoading ? (
        <LoadingSkeleton rows={4} type="cards" />
      ) : (
        <div className="space-y-5">
          {Object.entries(grouped).map(([groupKey, items]) => {
            const groupMeta = groupLabels[groupKey] || {
              label: groupKey.toUpperCase(),
              icon: FileText,
              desc: 'General copy settings',
            };
            const Icon = groupMeta.icon;

            return (
              <div
                key={groupKey}
                className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4"
              >
                <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <div className="w-7 h-7 rounded-lg bg-rose-50 text-[#FF294B] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">{groupMeta.label}</h3>
                    <p className="text-[11px] text-slate-400">{groupMeta.desc}</p>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {items.map((item) => {
                    const currentVal = draftValues[item.id] !== undefined ? draftValues[item.id] : item.value;
                    const isMultiline = item.key.includes('text') || item.key.includes('subtitle') || item.key.includes('story') || currentVal.length > 60;

                    return (
                      <div key={item.id} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-slate-700">
                            {item.key
                              .replace(/_/g, ' ')
                              .replace(/\b\w/g, (c) => c.toUpperCase())}
                          </label>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-slate-400">{item.key}</span>
                            {item.isDraft && (
                              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-50 text-amber-700 border border-amber-200">
                                Draft
                              </span>
                            )}
                          </div>
                        </div>

                        {isMultiline ? (
                          <textarea
                            rows={3}
                            value={currentVal}
                            onChange={(e) => handleChange(item.id, e.target.value)}
                            className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] bg-white text-slate-800"
                          />
                        ) : (
                          <input
                            type="text"
                            value={currentVal}
                            onChange={(e) => handleChange(item.id, e.target.value)}
                            className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] bg-white text-slate-800"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
