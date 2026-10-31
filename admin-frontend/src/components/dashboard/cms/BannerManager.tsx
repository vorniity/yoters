'use client';

import React, { useState } from 'react';
import { Plus, Image as ImageIcon, SlidersHorizontal, RefreshCw, AlertCircle } from 'lucide-react';
import { BannerCard, BannerItem } from './BannerCard';
import { BannerEditor } from './BannerEditor';
import { EmptyState } from './EmptyState';
import { LoadingSkeleton } from './LoadingSkeleton';
import { api } from '@/lib/api';

interface BannerManagerProps {
  banners: BannerItem[];
  isLoading: boolean;
  onRefresh: () => void;
  isEditorOpen: boolean;
  setIsEditorOpen: (open: boolean) => void;
}

export function BannerManager({
  banners,
  isLoading,
  onRefresh,
  isEditorOpen,
  setIsEditorOpen,
}: BannerManagerProps) {
  const [editingBanner, setEditingBanner] = useState<BannerItem | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const filteredBanners = banners.filter((b) => {
    if (filterStatus === 'ALL') return true;
    return b.status === filterStatus;
  });

  const handleCreate = () => {
    setEditingBanner(null);
    setIsEditorOpen(true);
  };

  const handleEdit = (banner: BannerItem) => {
    setEditingBanner(banner);
    setIsEditorOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this banner?')) return;
    try {
      await api.delete(`/v1/cms/banners/${id}`);
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to delete banner');
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await api.patch(`/v1/cms/banners/${id}/status`, { status });
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to update status');
    }
  };

  const handleMove = async (currentIndex: number, targetIndex: number) => {
    const updated = [...banners];
    const [moved] = updated.splice(currentIndex, 1);
    updated.splice(targetIndex, 0, moved);

    const reordered = updated.map((item, idx) => ({
      id: item.id,
      displayOrder: idx,
    }));

    try {
      await api.post('/v1/cms/banners/reorder', { items: reordered });
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to reorder banners');
    }
  };

  const handleSaveBanner = async (data: any) => {
    if (editingBanner) {
      await api.patch(`/v1/cms/banners/${editingBanner.id}`, data);
    } else {
      await api.post('/v1/cms/banners', data);
    }
    onRefresh();
  };

  return (
    <div className="space-y-4">
      {/* Top action bar */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Filter Status:
          </span>
          <div className="flex items-center gap-1">
            {['ALL', 'ACTIVE', 'DRAFT', 'SCHEDULED', 'EXPIRED'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilterStatus(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  filterStatus === st
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCreate}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Banner</span>
        </button>
      </div>

      {/* Banner List or Empty State */}
      {isLoading ? (
        <LoadingSkeleton rows={4} type="cards" />
      ) : filteredBanners.length > 0 ? (
        <div className="space-y-3">
          {filteredBanners.map((banner, idx) => (
            <BannerCard
              key={banner.id}
              banner={banner}
              index={idx}
              total={filteredBanners.length}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
              onMoveUp={(i) => handleMove(i, i - 1)}
              onMoveDown={(i) => handleMove(i, i + 1)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={ImageIcon}
          title="No banners configured yet"
          description="Create hero carousels and promotional campaign banners for the customer-facing storefront. Upload imagery, set destination deep links, and schedule campaign timelines."
          actionLabel="Add First Banner"
          onAction={handleCreate}
        />
      )}

      {/* Banner Modal */}
      <BannerEditor
        banner={editingBanner}
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSaveBanner}
      />
    </div>
  );
}
