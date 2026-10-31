'use client';

import React, { useState } from 'react';
import {
  Plus,
  LayoutTemplate,
  Sparkles,
  Sliders,
  Save,
  X,
  AlertCircle,
  Eye,
  RefreshCw,
  Monitor,
  Smartphone,
  CheckCircle2,
} from 'lucide-react';
import { DraggableSection, HomepageSectionItem } from './DraggableSection';
import { CustomerHomepagePreview } from './CustomerHomepagePreview';
import { EmptyState } from './EmptyState';
import { LoadingSkeleton } from './LoadingSkeleton';
import { api } from '@/lib/api';

interface HomepageLayoutBuilderProps {
  sections: HomepageSectionItem[];
  previewData: {
    banners?: any[];
    categories?: any[];
    cuisines?: any[];
    featuredRestaurants?: any[];
    promotions?: any[];
    appContent?: Record<string, string>;
  };
  isLoading: boolean;
  onRefresh: () => void;
}

export function HomepageLayoutBuilder({
  sections,
  previewData,
  isLoading,
  onRefresh,
}: HomepageLayoutBuilderProps) {
  const [localSections, setLocalSections] = useState<HomepageSectionItem[]>(sections);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<HomepageSectionItem | null>(null);
  const [formData, setFormData] = useState({
    sectionId: '',
    title: '',
    sectionType: 'HERO_BANNER',
    description: '',
    layoutStyle: 'GRID',
    deviceVisibility: 'ALL',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Synchronize local sections when backend props update
  React.useEffect(() => {
    setLocalSections(sections);
  }, [sections]);

  const handleOpenCreate = () => {
    setEditingSection(null);
    setFormData({
      sectionId: `section-${Date.now().toString().slice(-4)}`,
      title: '',
      sectionType: 'FOOD_CATEGORIES',
      description: '',
      layoutStyle: 'HORIZONTAL_SCROLL',
      deviceVisibility: 'ALL',
    });
    setError(null);
    setIsEditorOpen(true);
  };

  const handleOpenEdit = (sec: HomepageSectionItem) => {
    setEditingSection(sec);
    setFormData({
      sectionId: sec.sectionId,
      title: sec.title,
      sectionType: sec.sectionType,
      description: sec.description || '',
      layoutStyle: sec.layoutStyle || 'GRID',
      deviceVisibility: sec.deviceVisibility || 'ALL',
    });
    setError(null);
    setIsEditorOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Section title is required');
      return;
    }
    if (!formData.sectionId.trim()) {
      setError('Section ID identifier is required');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      if (editingSection) {
        await api.patch(`/v1/cms/home-sections/${editingSection.id}`, formData);
      } else {
        await api.post('/v1/cms/home-sections', formData);
      }
      setIsEditorOpen(false);
      onRefresh();
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Failed to save section');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this homepage section?')) return;
    try {
      await api.delete(`/v1/cms/home-sections/${id}`);
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to delete section');
    }
  };

  const handleToggleVisibility = async (id: string) => {
    // Immediate optimistic update for live preview responsiveness
    setLocalSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isVisible: !s.isVisible } : s)),
    );

    try {
      await api.patch(`/v1/cms/home-sections/${id}/status`);
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to update visibility');
      onRefresh();
    }
  };

  const handleMove = async (currentIndex: number, targetIndex: number) => {
    const updated = [...localSections];
    const [moved] = updated.splice(currentIndex, 1);
    updated.splice(targetIndex, 0, moved);

    // Immediate optimistic update for instant live preview reactivity
    setLocalSections(updated);

    const reordered = updated.map((item, idx) => ({
      id: item.id,
      displayOrder: idx,
    }));

    try {
      await api.post('/v1/cms/home-sections/reorder', { items: reordered });
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to reorder sections');
      onRefresh();
    }
  };

  const handleInitDefaults = async () => {
    try {
      setIsSubmitting(true);
      await api.post('/v1/cms/home-sections/init-defaults');
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to initialize default templates');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Action Bar */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-900">Homepage Layout Builder</h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-rose-50 text-[#FF294B] border border-rose-200 uppercase">
              Core CMS Engine
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Reorder, toggle visibility, and customize section presentation styles without changing source code.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          {sections.length === 0 && (
            <button
              type="button"
              onClick={handleInitDefaults}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Load Default Sections</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Section</span>
          </button>
        </div>
      </div>

      {/* Two Column Layout: Section Editor (Left) & Live Reactive Preview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Draggable Sections List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Configured Sections ({localSections.length})
            </span>
            <span className="text-[11px] text-slate-400">
              Use arrows to arrange storefront order
            </span>
          </div>

          {isLoading ? (
            <LoadingSkeleton rows={6} type="table" />
          ) : localSections.length > 0 ? (
            <div className="space-y-2.5">
              {localSections.map((sec, idx) => (
                <DraggableSection
                  key={sec.id || idx}
                  section={sec}
                  index={idx}
                  total={localSections.length}
                  onMoveUp={(i) => handleMove(i, i - 1)}
                  onMoveDown={(i) => handleMove(i, i + 1)}
                  onToggleVisibility={handleToggleVisibility}
                  onEdit={handleOpenEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={LayoutTemplate}
              title="No homepage sections configured"
              description="The visual layout builder allows the platform owner to structure the customer-facing storefront dynamically. Click below to initialize the standard 9 restaurant platform sections."
              actionLabel="Initialize Default Sections"
              onAction={handleInitDefaults}
            />
          )}
        </div>

        {/* Right Column: Live Interactive Homepage Preview */}
        <div className="lg:col-span-7 sticky top-24">
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Side-by-Side Reactive Preview</span>
            </span>
            <span className="text-[11px] text-slate-400">
              Updates in real-time as you reorder or toggle
            </span>
          </div>

          <CustomerHomepagePreview
            sections={localSections}
            banners={previewData?.banners || []}
            categories={previewData?.categories || []}
            cuisines={previewData?.cuisines || []}
            featuredRestaurants={previewData?.featuredRestaurants || []}
            promotions={previewData?.promotions || []}
            appContent={previewData?.appContent || {}}
            showControls={true}
          />
        </div>
      </div>

      {/* Add / Edit Section Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden my-8">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {editingSection ? 'Edit Section Configuration' : 'Create Homepage Section'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure section type, layout style, and device visibility
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  Section Title <span className="text-[#FF294B]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Explore by Category, Featured on Yoters"
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    Section Identifier ID <span className="text-[#FF294B]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.sectionId}
                    onChange={(e) => setFormData({ ...formData, sectionId: e.target.value })}
                    placeholder="e.g. food-categories, hero-carousel"
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] font-mono text-[11px]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Section Type</label>
                  <select
                    value={formData.sectionType}
                    onChange={(e) => setFormData({ ...formData, sectionType: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white cursor-pointer"
                  >
                    <option value="HERO_BANNER">Main Promotional Banner</option>
                    <option value="FOOD_CATEGORIES">Food Categories</option>
                    <option value="FEATURED_RESTAURANTS">Featured Restaurants</option>
                    <option value="POPULAR_RESTAURANTS">Popular Restaurants</option>
                    <option value="POPULAR_CUISINES">Popular Cuisines</option>
                    <option value="SPECIAL_OFFERS">Special Offers & Vouchers</option>
                    <option value="TRENDING_DISHES">Trending Dishes & Spots</option>
                    <option value="NEW_RESTAURANTS">Newly Added Restaurants</option>
                    <option value="RECOMMENDED_RESTAURANTS">Recommended For You</option>
                    <option value="PROMOTIONAL_CAMPAIGNS">Promotional Campaigns</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Layout Style</label>
                  <select
                    value={formData.layoutStyle}
                    onChange={(e) => setFormData({ ...formData, layoutStyle: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white cursor-pointer"
                  >
                    <option value="HORIZONTAL_SCROLL">Horizontal Scrolling</option>
                    <option value="GRID">Standard Grid Layout</option>
                    <option value="TWO_ROW_GRID">Two-Row Grid</option>
                    <option value="CAROUSEL">Auto-Rotating Carousel</option>
                    <option value="BANNER">Full-Width Banner Layout</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Device Visibility</label>
                  <select
                    value={formData.deviceVisibility}
                    onChange={(e) => setFormData({ ...formData, deviceVisibility: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white cursor-pointer"
                  >
                    <option value="ALL">All Devices (Web & Mobile)</option>
                    <option value="DESKTOP_ONLY">Desktop Only</option>
                    <option value="MOBILE_ONLY">Mobile App Only</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Sub-description (Optional)</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Subtext shown under the section heading..."
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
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
                  <span>{isSubmitting ? 'Saving...' : editingSection ? 'Update Section' : 'Create Section'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
