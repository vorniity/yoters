'use client';

import React, { useState } from 'react';
import { Plus, Search, Tag, Edit2, Trash2, Calendar, Percent, Clock } from 'lucide-react';
import { PromotionForm, PromotionItem } from './PromotionForm';
import { EmptyState } from './EmptyState';
import { LoadingSkeleton } from './LoadingSkeleton';
import { api } from '@/lib/api';

interface PromotionManagerProps {
  promotions: PromotionItem[];
  isLoading: boolean;
  onRefresh: () => void;
  isEditorOpen: boolean;
  setIsEditorOpen: (open: boolean) => void;
}

export function PromotionManager({
  promotions,
  isLoading,
  onRefresh,
  isEditorOpen,
  setIsEditorOpen,
}: PromotionManagerProps) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [editingPromotion, setEditingPromotion] = useState<PromotionItem | null>(null);

  const filtered = promotions.filter((p) => {
    const matchesSearch =
      p.code.toLowerCase().includes(search.toLowerCase()) ||
      p.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || p.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleOpenCreate = () => {
    setEditingPromotion(null);
    setIsEditorOpen(true);
  };

  const handleOpenEdit = (promo: PromotionItem) => {
    setEditingPromotion(promo);
    setIsEditorOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this promotion?')) return;
    try {
      await api.delete(`/v1/cms/promotions/${id}`);
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to delete promotion');
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await api.patch(`/v1/cms/promotions/${id}/status`, { status });
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to update status');
    }
  };

  const handleSavePromotion = async (data: any) => {
    if (editingPromotion) {
      await api.patch(`/v1/cms/promotions/${editingPromotion.id}`, data);
    } else {
      await api.post('/v1/cms/promotions', data);
    }
    onRefresh();
  };

  const statusColors: Record<string, string> = {
    ACTIVE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    DRAFT: 'bg-slate-100 text-slate-700 border-slate-200',
    SCHEDULED: 'bg-blue-50 text-blue-700 border-blue-200',
    EXPIRED: 'bg-amber-50 text-amber-700 border-amber-200',
    ARCHIVED: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <div className="space-y-4">
      {/* Action Bar */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search code or title..."
              className="text-xs pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] bg-white text-slate-800 w-48 sm:w-60"
            />
          </div>

          <div className="flex items-center gap-1">
            {['ALL', 'ACTIVE', 'DRAFT', 'SCHEDULED', 'EXPIRED'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilterStatus(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  filterStatus === st ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Promotion</span>
        </button>
      </div>

      {/* Promotions Table or Empty State */}
      {isLoading ? (
        <LoadingSkeleton rows={5} type="table" />
      ) : filtered.length > 0 ? (
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/60 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Coupon Code</th>
                  <th className="py-3 px-4">Campaign Title</th>
                  <th className="py-3 px-4">Discount</th>
                  <th className="py-3 px-4">Validity</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((promo) => (
                  <tr key={promo.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-2.5 px-4">
                      <span className="font-mono font-black text-slate-900 px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                        {promo.code}
                      </span>
                    </td>

                    <td className="py-2.5 px-4 font-bold text-slate-800">
                      <div>{promo.title || promo.code}</div>
                      {promo.description && (
                        <div className="text-[10px] text-slate-400 truncate max-w-xs font-normal">
                          {promo.description}
                        </div>
                      )}
                    </td>

                    <td className="py-2.5 px-4">
                      <span className="inline-flex items-center gap-1 font-bold text-[#FF294B]">
                        <Percent className="w-3 h-3" />
                        <span>{promo.discount}</span>
                      </span>
                    </td>

                    <td className="py-2.5 px-4 text-slate-500 text-[11px]">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>{new Date(promo.validFrom).toLocaleDateString()}</span>
                        <span>–</span>
                        <span>{new Date(promo.validUntil).toLocaleDateString()}</span>
                      </div>
                    </td>

                    <td className="py-2.5 px-4 text-center">
                      <select
                        value={promo.status}
                        onChange={(e) => handleStatusChange(promo.id, e.target.value)}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border cursor-pointer ${
                          statusColors[promo.status] || 'bg-slate-100'
                        }`}
                      >
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="DRAFT">DRAFT</option>
                        <option value="SCHEDULED">SCHEDULED</option>
                        <option value="EXPIRED">EXPIRED</option>
                        <option value="ARCHIVED">ARCHIVED</option>
                      </select>
                    </td>

                    <td className="py-2.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(promo)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 bg-white transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(promo.id)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:border-rose-300 text-slate-600 hover:text-rose-600 bg-white transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={Tag}
          title="No promotions configured yet"
          description="Create discount vouchers and coupon codes (e.g. FLAT50, FIRSTORDER, FESTIVE20) to incentivize orders across restaurants and food categories. All codes and rules are validated by PostgreSQL."
          actionLabel="Create First Promotion"
          onAction={handleOpenCreate}
        />
      )}

      {/* Promotion Form Modal */}
      <PromotionForm
        promotion={editingPromotion}
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSavePromotion}
      />
    </div>
  );
}
