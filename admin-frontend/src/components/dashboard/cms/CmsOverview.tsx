'use client';

import React from 'react';
import {
  Image as ImageIcon,
  UtensilsCrossed,
  Soup,
  Tag,
  LayoutTemplate,
  Calendar,
  Plus,
  Eye,
  Sliders,
  FileEdit,
  ArrowRight,
  EyeOff,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronRight,
  Send,
} from 'lucide-react';
import { CustomerHomepagePreview } from './CustomerHomepagePreview';
import { CmsTabId } from './CMSTabs';

interface CmsOverviewProps {
  metrics: {
    totalBanners: number;
    activeBanners: number;
    totalCategories: number;
    totalCuisines: number;
    activePromotions: number;
    homepageSections: number;
    featuredRestaurants: number;
    lastPublishedDate: string | null;
    currentVersionNumber: number;
  };
  sections: any[];
  previewData: {
    banners?: any[];
    categories?: any[];
    cuisines?: any[];
    featuredRestaurants?: any[];
    promotions?: any[];
    appContent?: Record<string, string>;
  };
  onNavigateTab: (tab: CmsTabId) => void;
  onToggleSectionVisibility?: (sectionId: string) => void;
  onQuickAddBanner: () => void;
  onQuickAddCategory: () => void;
  onQuickAddPromotion: () => void;
}

export function CmsOverview({
  metrics,
  sections = [],
  previewData,
  onNavigateTab,
  onToggleSectionVisibility,
  onQuickAddBanner,
  onQuickAddCategory,
  onQuickAddPromotion,
}: CmsOverviewProps) {
  const cards = [
    {
      label: 'Total Banners',
      value: metrics.totalBanners,
      subtitle: `${metrics.activeBanners} Active Now`,
      icon: ImageIcon,
      tab: 'banners' as CmsTabId,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
    },
    {
      label: 'Active Banners',
      value: metrics.activeBanners,
      subtitle: 'Currently in Hero Carousel',
      icon: Sparkles,
      tab: 'banners' as CmsTabId,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      label: 'Food Categories',
      value: metrics.totalCategories,
      subtitle: 'Menu Discovery Tags',
      icon: UtensilsCrossed,
      tab: 'categories' as CmsTabId,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
    {
      label: 'Cuisines',
      value: metrics.totalCuisines,
      subtitle: 'Regional & Culinary Styles',
      icon: Soup,
      tab: 'cuisines' as CmsTabId,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'Active Promotions',
      value: metrics.activePromotions,
      subtitle: 'Live Checkout Coupons',
      icon: Tag,
      tab: 'promotions' as CmsTabId,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      label: 'Homepage Sections',
      value: metrics.homepageSections,
      subtitle: 'Configured CMS Layout',
      icon: LayoutTemplate,
      tab: 'sections' as CmsTabId,
      color: 'text-[#FF294B]',
      bgColor: 'bg-rose-50',
    },
    {
      label: 'Published Release',
      value: metrics.currentVersionNumber > 0 ? `v${metrics.currentVersionNumber}.0` : 'v0 (Draft)',
      subtitle: metrics.lastPublishedDate
        ? new Date(metrics.lastPublishedDate).toLocaleDateString()
        : 'Never Published',
      icon: Calendar,
      tab: 'publish' as CmsTabId,
      color: 'text-slate-800',
      bgColor: 'bg-slate-100',
      isString: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Database Overview KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              onClick={() => onNavigateTab(card.tab)}
              className="bg-white rounded-xl border border-slate-200/80 p-3.5 shadow-xs hover:border-[#FF294B]/60 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate">
                  {card.label}
                </span>
                <div className={`w-6 h-6 rounded-md ${card.bgColor} ${card.color} flex items-center justify-center`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>
              <div>
                <p className="text-xl font-extrabold text-slate-900 group-hover:text-[#FF294B] transition-colors">
                  {card.value}
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5 truncate">{card.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Quick Actions Bar */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
          Quick CMS Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          <button
            type="button"
            onClick={onQuickAddBanner}
            className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 hover:border-[#FF294B] hover:bg-rose-50/20 text-slate-700 transition-all cursor-pointer text-left"
          >
            <div className="w-7 h-7 rounded-lg bg-rose-50 text-[#FF294B] flex items-center justify-center shrink-0">
              <Plus className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">Add Banner</p>
              <p className="text-[10px] text-slate-400">Hero Carousel</p>
            </div>
          </button>

          <button
            type="button"
            onClick={onQuickAddCategory}
            className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 hover:border-[#FF294B] hover:bg-rose-50/20 text-slate-700 transition-all cursor-pointer text-left"
          >
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Plus className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">Add Category</p>
              <p className="text-[10px] text-slate-400">Food Menus</p>
            </div>
          </button>

          <button
            type="button"
            onClick={onQuickAddPromotion}
            className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 hover:border-[#FF294B] hover:bg-rose-50/20 text-slate-700 transition-all cursor-pointer text-left"
          >
            <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <Plus className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">Add Promotion</p>
              <p className="text-[10px] text-slate-400">Discount Code</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('sections')}
            className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 hover:border-[#FF294B] hover:bg-rose-50/20 text-slate-700 transition-all cursor-pointer text-left"
          >
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Sliders className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">Layout Builder</p>
              <p className="text-[10px] text-slate-400">Reorder & Hide</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('content')}
            className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 hover:border-[#FF294B] hover:bg-rose-50/20 text-slate-700 transition-all cursor-pointer text-left"
          >
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <FileEdit className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">Edit App Copy</p>
              <p className="text-[10px] text-slate-400">Headings & Footer</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('publish')}
            className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white transition-all cursor-pointer text-left shadow-xs"
          >
            <div className="w-7 h-7 rounded-lg bg-white/20 text-white flex items-center justify-center shrink-0">
              <Send className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">Publish Portal</p>
              <p className="text-[10px] text-white/80">Staging & Deploy</p>
            </div>
          </button>
        </div>
      </div>

      {/* 3. Section Overview & Live Homepage Preview (Two Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Homepage Section Overview */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                Homepage Sections Overview
              </h3>
              <p className="text-[11px] text-slate-400">
                Structure and visibility of the customer storefront
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('sections')}
              className="text-xs font-bold text-[#FF294B] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Manage Layout</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {sections.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {sections.map((sec, idx) => (
                <div
                  key={sec.id || idx}
                  className="py-3 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 truncate">{sec.title}</p>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400">
                        <span className="font-mono">{sec.sectionType}</span>
                        <span>•</span>
                        <span>{sec.layoutStyle}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        sec.isVisible
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {sec.isVisible ? 'Visible' : 'Hidden'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center space-y-2">
              <p className="text-xs font-bold text-slate-700">No sections loaded</p>
              <p className="text-[11px] text-slate-400">
                Click Manage Layout to initialize the default restaurant storefront sections.
              </p>
              <button
                type="button"
                onClick={() => onNavigateTab('sections')}
                className="mt-2 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FF294B] text-white text-xs font-semibold cursor-pointer"
              >
                <span>Initialize Sections</span>
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Live Customer Homepage Preview */}
        <div className="lg:col-span-7">
          <CustomerHomepagePreview
            sections={sections}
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
    </div>
  );
}
