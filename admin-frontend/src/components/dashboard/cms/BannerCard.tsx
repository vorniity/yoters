'use client';

import React from 'react';
import {
  MoreVertical,
  Calendar,
  ExternalLink,
  ChevronUp,
  ChevronDown,
  Edit2,
  Trash2,
  CheckCircle,
  Clock,
  Eye,
  Smartphone,
  Monitor,
} from 'lucide-react';

export interface BannerItem {
  id: string;
  title: string;
  subtitle?: string | null;
  imageUrl: string;
  mobileImageUrl?: string | null;
  buttonText?: string | null;
  buttonDestination?: string | null;
  bannerType: string;
  displayOrder: number;
  startDate?: string | null;
  endDate?: string | null;
  status: 'ACTIVE' | 'DRAFT' | 'SCHEDULED' | 'EXPIRED' | 'ARCHIVED';
}

interface BannerCardProps {
  banner: BannerItem;
  index: number;
  total: number;
  onEdit: (banner: BannerItem) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: string) => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
}

export function BannerCard({
  banner,
  index,
  total,
  onEdit,
  onDelete,
  onStatusChange,
  onMoveUp,
  onMoveDown,
}: BannerCardProps) {
  const statusStyles: Record<string, string> = {
    ACTIVE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    DRAFT: 'bg-slate-100 text-slate-700 border-slate-200',
    SCHEDULED: 'bg-blue-50 text-blue-700 border-blue-200',
    EXPIRED: 'bg-amber-50 text-amber-700 border-amber-200',
    ARCHIVED: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs hover:border-slate-300 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      {/* Reorder and Preview Thumbnails */}
      <div className="flex items-center gap-3 w-full md:w-auto">
        {/* Up / Down Controls */}
        <div className="flex flex-col gap-1 shrink-0">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onMoveUp(index)}
            className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-30 disabled:hover:bg-slate-100 cursor-pointer"
            title="Move up"
          >
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={index === total - 1}
            onClick={() => onMoveDown(index)}
            className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-30 disabled:hover:bg-slate-100 cursor-pointer"
            title="Move down"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Desktop Image */}
        <div className="relative w-28 h-16 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0 group">
          <img
            src={banner.imageUrl}
            alt={banner.title}
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] px-1 rounded flex items-center gap-0.5">
            <Monitor className="w-2.5 h-2.5" />
            <span>Desktop</span>
          </span>
        </div>

        {/* Mobile Image (if present) */}
        {banner.mobileImageUrl && (
          <div className="relative w-12 h-16 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0 hidden sm:block">
            <img
              src={banner.mobileImageUrl}
              alt="Mobile Preview"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] px-0.5 rounded">
              <Smartphone className="w-2.5 h-2.5" />
            </span>
          </div>
        )}

        {/* Info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900 truncate">{banner.title}</h4>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 shrink-0">
              {banner.bannerType}
            </span>
          </div>

          {banner.subtitle && (
            <p className="text-xs text-slate-500 truncate mt-0.5">{banner.subtitle}</p>
          )}

          <div className="flex flex-wrap items-center gap-3 mt-1.5 text-[11px] text-slate-400">
            {banner.buttonText && (
              <span className="flex items-center gap-1 text-slate-600 font-medium">
                <ExternalLink className="w-3 h-3 text-slate-400" />
                <span>CTA: {banner.buttonText}</span>
              </span>
            )}
            {banner.startDate && (
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-slate-400" />
                <span>Starts: {new Date(banner.startDate).toLocaleDateString()}</span>
              </span>
            )}
            {banner.endDate && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>Expires: {new Date(banner.endDate).toLocaleDateString()}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Status & Actions */}
      <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
        <select
          value={banner.status}
          onChange={(e) => onStatusChange(banner.id, e.target.value)}
          className={`text-xs font-bold px-2.5 py-1 rounded-lg border focus:outline-none cursor-pointer ${
            statusStyles[banner.status] || 'bg-slate-100'
          }`}
        >
          <option value="ACTIVE">ACTIVE</option>
          <option value="DRAFT">DRAFT</option>
          <option value="SCHEDULED">SCHEDULED</option>
          <option value="EXPIRED">EXPIRED</option>
          <option value="ARCHIVED">ARCHIVED</option>
        </select>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(banner)}
            className="p-1.5 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 bg-white transition-colors cursor-pointer"
            title="Edit Banner"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(banner.id)}
            className="p-1.5 rounded-lg border border-slate-200 hover:border-rose-300 text-slate-600 hover:text-rose-600 bg-white transition-colors cursor-pointer"
            title="Delete Banner"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
