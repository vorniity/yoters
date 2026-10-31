'use client';

import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle, Eye, Monitor, Smartphone } from 'lucide-react';
import { ImageUploader } from './ImageUploader';
import { BannerItem } from './BannerCard';

interface BannerEditorProps {
  banner?: BannerItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
}

export function BannerEditor({
  banner,
  isOpen,
  onClose,
  onSave,
}: BannerEditorProps) {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    imageUrl: '',
    mobileImageUrl: '',
    buttonText: '',
    buttonDestination: '',
    bannerType: 'HERO',
    startDate: '',
    endDate: '',
    status: 'ACTIVE',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (banner) {
      setFormData({
        title: banner.title || '',
        subtitle: banner.subtitle || '',
        imageUrl: banner.imageUrl || '',
        mobileImageUrl: banner.mobileImageUrl || '',
        buttonText: banner.buttonText || '',
        buttonDestination: banner.buttonDestination || '',
        bannerType: banner.bannerType || 'HERO',
        startDate: banner.startDate ? banner.startDate.slice(0, 16) : '',
        endDate: banner.endDate ? banner.endDate.slice(0, 16) : '',
        status: banner.status || 'ACTIVE',
      });
    } else {
      setFormData({
        title: '',
        subtitle: '',
        imageUrl: '',
        mobileImageUrl: '',
        buttonText: '',
        buttonDestination: '',
        bannerType: 'HERO',
        startDate: '',
        endDate: '',
        status: 'ACTIVE',
      });
    }
    setError(null);
  }, [banner, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Banner title is required');
      return;
    }
    if (!formData.imageUrl.trim()) {
      setError('Desktop banner image is required');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      await onSave(formData);
      onClose();
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Failed to save banner');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden my-8">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              {banner ? 'Edit Banner' : 'Create New Banner'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Configure homepage hero banner details and promotional actions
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

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              Banner Title <span className="text-[#FF294B]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Royal Hyderabadi Dum Biryani Festival"
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] focus:ring-1 focus:ring-[#FF294B]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Subtitle / Tagline</label>
            <input
              type="text"
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
              placeholder="e.g. Flat 30% Off on Dine-in Reservations & Delivery"
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] focus:ring-1 focus:ring-[#FF294B]"
            />
          </div>

          {/* Image Uploaders */}
          <div className="space-y-3">
            <ImageUploader
              label="Desktop Banner Image (1200x500 recommended)"
              value={formData.imageUrl}
              onChange={(url) => setFormData({ ...formData, imageUrl: url })}
              presetCategory="banner"
              required
            />

            <ImageUploader
              label="Mobile Banner Image (Optional • 600x600 square)"
              value={formData.mobileImageUrl}
              onChange={(url) => setFormData({ ...formData, mobileImageUrl: url })}
              presetCategory="banner"
            />
          </div>

          {/* CTA Button Settings */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Button Text</label>
              <input
                type="text"
                value={formData.buttonText}
                onChange={(e) => setFormData({ ...formData, buttonText: e.target.value })}
                placeholder="e.g. Order Now, Explore Menus"
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Button Destination (URL/Route)</label>
              <input
                type="text"
                value={formData.buttonDestination}
                onChange={(e) => setFormData({ ...formData, buttonDestination: e.target.value })}
                placeholder="e.g. /category/biryani or /restaurant/paradise"
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
              />
            </div>
          </div>

          {/* Type & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Banner Type</label>
              <select
                value={formData.bannerType}
                onChange={(e) => setFormData({ ...formData, bannerType: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] bg-white cursor-pointer"
              >
                <option value="HERO">Hero Carousel</option>
                <option value="PROMOTIONAL">Promotional Campaign</option>
                <option value="CATEGORY">Category Highlight</option>
                <option value="RESTAURANT">Restaurant Spotlight</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Publishing Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] bg-white cursor-pointer"
              >
                <option value="ACTIVE">Active (Live in app)</option>
                <option value="DRAFT">Draft</option>
                <option value="SCHEDULED">Scheduled</option>
                <option value="EXPIRED">Expired</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
          </div>

          {/* Start and End Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Schedule Start Date (Optional)</label>
              <input
                type="datetime-local"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Schedule Expiry Date (Optional)</label>
              <input
                type="datetime-local"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
              />
            </div>
          </div>

          {/* Modal Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Saving...' : banner ? 'Update Banner' : 'Create Banner'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
