'use client';

import React from 'react';
import {
  LayoutDashboard,
  Image as ImageIcon,
  UtensilsCrossed,
  Soup,
  Store,
  Tag,
  LayoutTemplate,
  FileText,
  Bell,
  Send,
  History,
} from 'lucide-react';

export type CmsTabId =
  | 'overview'
  | 'banners'
  | 'categories'
  | 'cuisines'
  | 'featured'
  | 'promotions'
  | 'sections'
  | 'content'
  | 'notifications'
  | 'publish'
  | 'versions';

interface CMSTabsProps {
  activeTab: CmsTabId;
  onChangeTab: (tab: CmsTabId) => void;
  counts?: {
    banners?: number;
    categories?: number;
    cuisines?: number;
    featured?: number;
    promotions?: number;
    sections?: number;
    notifications?: number;
  };
}

export const CMS_TAB_DEFINITIONS = [
  { id: 'overview' as const, label: 'Overview', icon: LayoutDashboard },
  { id: 'banners' as const, label: 'Banners', icon: ImageIcon, countKey: 'banners' as const },
  { id: 'categories' as const, label: 'Categories', icon: UtensilsCrossed, countKey: 'categories' as const },
  { id: 'cuisines' as const, label: 'Cuisines', icon: Soup, countKey: 'cuisines' as const },
  { id: 'featured' as const, label: 'Featured Restaurants', icon: Store, countKey: 'featured' as const },
  { id: 'promotions' as const, label: 'Promotions & Offers', icon: Tag, countKey: 'promotions' as const },
  { id: 'sections' as const, label: 'Homepage Sections', icon: LayoutTemplate, countKey: 'sections' as const, badge: 'Key' },
  { id: 'content' as const, label: 'App Content', icon: FileText },
  { id: 'notifications' as const, label: 'Notifications', icon: Bell, countKey: 'notifications' as const },
  { id: 'publish' as const, label: 'Preview & Publish', icon: Send },
  { id: 'versions' as const, label: 'Version History', icon: History },
];

export function CMSTabs({ activeTab, onChangeTab, counts }: CMSTabsProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-1.5 shadow-xs overflow-x-auto">
      <div className="flex items-center gap-1 min-w-max">
        {CMS_TAB_DEFINITIONS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const count = tab.countKey && counts ? counts[tab.countKey] : undefined;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#FF294B] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
              {count !== undefined && count > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              )}
              {tab.badge && (
                <span
                  className={`px-1.5 py-0.2 rounded text-[9px] font-extrabold uppercase ${
                    isActive ? 'bg-white text-[#FF294B]' : 'bg-rose-50 text-[#FF294B]'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
