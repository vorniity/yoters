'use client';

import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle, Tag, Calendar, Percent } from 'lucide-react';
import { ImageUploader } from './ImageUploader';

export interface PromotionItem {
  id: string;
  title: string;
  description?: string | null;
  imageUrl?: string | null;
  code: string;
  discount: string;
  type: 'PERCENTAGE' | 'FIXED' | 'FREE_DELIVERY';
  discountValue: number;
  minOrderValue?: number | null;
  maxDiscount?: number | null;
  applicableRestaurants?: string | null;
  applicableCategories?: string | null;
  usageCount: number;
  maxUsage: number;
  status: 'DRAFT' | 'ACTIVE' | 'SCHEDULED' | 'EXPIRED' | 'ARCHIVED';
  validFrom: string;
  validUntil: string;
}

interface PromotionFormProps {
  promotion?: PromotionItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
}

export function PromotionForm({
  promotion,
  isOpen,
  onClose,
  onSave,
}: PromotionFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    code: '',
    discount: '20%',
    type: 'PERCENTAGE' as 'PERCENTAGE' | 'FIXED' | 'FREE_DELIVERY',
    minOrderValue: 299,
    maxDiscount: 100,
    applicableRestaurants: 'ALL',
    applicableCategories: 'ALL',
    maxUsage: 500,
    status: 'ACTIVE',
    validFrom: new Date().toISOString().slice(0, 16),
    validUntil: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 16),
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (promotion) {
      setFormData({
        title: promotion.title || '',
        description: promotion.description || '',
        imageUrl: promotion.imageUrl || '',
        code: promotion.code || '',
        discount: promotion.discount || '20%',
        type: promotion.type || 'PERCENTAGE',
        minOrderValue: promotion.minOrderValue ?? 0,
        maxDiscount: promotion.maxDiscount ?? 0,
        applicableRestaurants: promotion.applicableRestaurants || 'ALL',
        applicableCategories: promotion.applicableCategories || 'ALL',
        maxUsage: promotion.maxUsage ?? 500,
        status: promotion.status || 'ACTIVE',
        validFrom: promotion.validFrom ? promotion.validFrom.slice(0, 16) : '',
        validUntil: promotion.validUntil ? promotion.validUntil.slice(0, 16) : '',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        imageUrl: '',
        code: '',
        discount: '20%',
        type: 'PERCENTAGE',
        minOrderValue: 299,
        maxDiscount: 100,
        applicableRestaurants: 'ALL',
        applicableCategories: 'ALL',
        maxUsage: 500,
        status: 'ACTIVE',
        validFrom: new Date().toISOString().slice(0, 16),
        validUntil: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 16),
      });
    }
    setError(null);
  }, [promotion, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.code.trim()) {
      setError('Promotion coupon code is required');
      return;
    }
    if (!formData.discount.trim()) {
      setError('Discount amount or percentage is required');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      await onSave({
        ...formData,
        code: formData.code.toUpperCase().trim(),
      });
      onClose();
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Failed to save promotion');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden my-8">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              {promotion ? 'Edit Promotion Campaign' : 'Create Promotion Campaign'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Set coupon rules, discount values, applicability, and validity windows
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                Coupon Code <span className="text-[#FF294B]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                placeholder="e.g. YOTERS50, WELCOME20"
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] font-mono font-bold tracking-wider"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Campaign Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Weekend Biryani Feast Voucher"
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Discount Type</label>
              <select
                value={formData.type}
                onChange={(e: any) => setFormData({ ...formData, type: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white cursor-pointer"
              >
                <option value="PERCENTAGE">Percentage (%)</option>
                <option value="FIXED">Flat Discount (₹)</option>
                <option value="FREE_DELIVERY">Free Delivery</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                Discount Label <span className="text-[#FF294B]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                placeholder="e.g. 20% or ₹100"
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white cursor-pointer"
              >
                <option value="ACTIVE">Active (Ready)</option>
                <option value="DRAFT">Draft</option>
                <option value="SCHEDULED">Scheduled</option>
                <option value="EXPIRED">Expired</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Min Order Value (₹)</label>
              <input
                type="number"
                value={formData.minOrderValue}
                onChange={(e) => setFormData({ ...formData, minOrderValue: Number(e.target.value) })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Max Discount (₹)</label>
              <input
                type="number"
                value={formData.maxDiscount}
                onChange={(e) => setFormData({ ...formData, maxDiscount: Number(e.target.value) })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Max Usage Limit</label>
              <input
                type="number"
                value={formData.maxUsage}
                onChange={(e) => setFormData({ ...formData, maxUsage: Number(e.target.value) })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Valid From</label>
              <input
                type="datetime-local"
                value={formData.validFrom}
                onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Valid Until</label>
              <input
                type="datetime-local"
                required
                value={formData.validUntil}
                onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
              />
            </div>
          </div>

          <ImageUploader
            label="Promotional Card Image (Optional)"
            value={formData.imageUrl}
            onChange={(url) => setFormData({ ...formData, imageUrl: url })}
            presetCategory="offer"
          />

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Offer Description</label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Terms and conditions or checkout instructions..."
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Saving...' : promotion ? 'Update Campaign' : 'Create Promotion'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
