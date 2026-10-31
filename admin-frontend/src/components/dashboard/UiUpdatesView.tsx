'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { CMSHeader } from './cms/CMSHeader';
import { CMSTabs, CmsTabId } from './cms/CMSTabs';
import { CmsOverview } from './cms/CmsOverview';
import { BannerManager } from './cms/BannerManager';
import { CategoryManager } from './cms/CategoryManager';
import { CuisineManager } from './cms/CuisineManager';
import { FeaturedRestaurantManager } from './cms/FeaturedRestaurantManager';
import { PromotionManager } from './cms/PromotionManager';
import { HomepageLayoutBuilder } from './cms/HomepageLayoutBuilder';
import { AppContentManager } from './cms/AppContentManager';
import { NotificationManager } from './cms/NotificationManager';
import { PublishManager } from './cms/PublishManager';
import { VersionHistoryManager } from './cms/VersionHistoryManager';
import { CustomerHomepagePreview } from './cms/CustomerHomepagePreview';
import { X, Eye } from 'lucide-react';
import { api } from '@/lib/api';

export function UiUpdatesView() {
  const [activeTab, setActiveTab] = useState<CmsTabId>('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);

  // Modal open states for quick actions
  const [isBannerEditorOpen, setIsBannerEditorOpen] = useState(false);
  const [isCategoryEditorOpen, setIsCategoryEditorOpen] = useState(false);
  const [isCuisineEditorOpen, setIsCuisineEditorOpen] = useState(false);
  const [isPromotionEditorOpen, setIsPromotionEditorOpen] = useState(false);
  const [isNotificationEditorOpen, setIsNotificationEditorOpen] = useState(false);

  // Master Data state populated from PostgreSQL
  const [overviewMetrics, setOverviewMetrics] = useState({
    totalBanners: 0,
    activeBanners: 0,
    totalCategories: 0,
    totalCuisines: 0,
    activePromotions: 0,
    homepageSections: 0,
    featuredRestaurants: 0,
    lastPublishedDate: null as string | null,
    currentVersionNumber: 0,
  });

  const [banners, setBanners] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [cuisines, setCuisines] = useState<any[]>([]);
  const [featured, setFeatured] = useState<any[]>([]);
  const [promotions, setPromotions] = useState<any[]>([]);
  const [sections, setSections] = useState<any[]>([]);
  const [appContent, setAppContent] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [versions, setVersions] = useState<any[]>([]);

  const [isLoading, setIsLoading] = useState(true);

  // Fetch all CMS datasets in parallel from PostgreSQL
  const loadCmsData = useCallback(async () => {
    try {
      setIsRefreshing(true);
      const [
        overviewRes,
        bannersRes,
        categoriesRes,
        cuisinesRes,
        featuredRes,
        promotionsRes,
        sectionsRes,
        contentRes,
        notifsRes,
        versionsRes,
      ] = await Promise.all([
        api.get('/v1/cms/overview').catch(() => ({ data: { metrics: {}, sections: [] } })),
        api.get('/v1/cms/banners').catch(() => ({ data: [] })),
        api.get('/v1/cms/categories').catch(() => ({ data: [] })),
        api.get('/v1/cms/cuisines').catch(() => ({ data: [] })),
        api.get('/v1/cms/featured-restaurants').catch(() => ({ data: [] })),
        api.get('/v1/cms/promotions').catch(() => ({ data: [] })),
        api.get('/v1/cms/home-sections').catch(() => ({ data: [] })),
        api.get('/v1/cms/app-content').catch(() => ({ data: [] })),
        api.get('/v1/cms/notifications').catch(() => ({ data: [] })),
        api.get('/v1/cms/versions').catch(() => ({ data: [] })),
      ]);

      if (overviewRes.data?.metrics) {
        setOverviewMetrics({
          totalBanners: overviewRes.data.metrics.totalBanners ?? 0,
          activeBanners: overviewRes.data.metrics.activeBanners ?? 0,
          totalCategories: overviewRes.data.metrics.totalCategories ?? 0,
          totalCuisines: overviewRes.data.metrics.totalCuisines ?? 0,
          activePromotions: overviewRes.data.metrics.activePromotions ?? 0,
          homepageSections: overviewRes.data.metrics.homepageSections ?? 0,
          featuredRestaurants: overviewRes.data.metrics.featuredRestaurants ?? 0,
          lastPublishedDate: overviewRes.data.metrics.lastPublishedDate ?? null,
          currentVersionNumber: overviewRes.data.metrics.currentVersionNumber ?? 0,
        });
      }

      setBanners(bannersRes.data || []);
      setCategories(categoriesRes.data || []);
      setCuisines(cuisinesRes.data || []);
      setFeatured(featuredRes.data || []);
      setPromotions(promotionsRes.data || []);
      setSections(sectionsRes.data || []);
      setAppContent(contentRes.data || []);
      setNotifications(notifsRes.data || []);
      setVersions(versionsRes.data || []);
    } catch (err) {
      console.error('Failed to load CMS data:', err);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadCmsData();
  }, [loadCmsData]);

  // Map appContent for preview lookup
  const appContentMap: Record<string, string> = {};
  for (const item of appContent) {
    appContentMap[item.key] = item.draftValue !== null && item.draftValue !== undefined ? item.draftValue : item.value;
  }

  const previewData = {
    banners,
    categories,
    cuisines,
    featuredRestaurants: featured,
    promotions,
    appContent: appContentMap,
  };

  const hasDrafts = appContent.some((c) => c.isDraft);

  return (
    <div className="space-y-5">
      {/* 1. Master Header with Live Status & Actions */}
      <CMSHeader
        currentVersion={overviewMetrics.currentVersionNumber}
        lastPublishedDate={overviewMetrics.lastPublishedDate}
        onRefresh={loadCmsData}
        isRefreshing={isRefreshing}
        onOpenPublish={() => setActiveTab('publish')}
        onOpenPreview={() => setIsPreviewModalOpen(true)}
        hasDrafts={hasDrafts}
      />

      {/* 2. CMS Subtabs Navigation */}
      <CMSTabs
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        counts={{
          banners: overviewMetrics.activeBanners,
          categories: overviewMetrics.totalCategories,
          cuisines: overviewMetrics.totalCuisines,
          featured: overviewMetrics.featuredRestaurants,
          promotions: overviewMetrics.activePromotions,
          sections: overviewMetrics.homepageSections,
          notifications: notifications.filter((n) => n.status !== 'PUBLISHED').length,
        }}
      />

      {/* 3. Dynamic Subtab Panel Rendering */}
      {activeTab === 'overview' && (
        <CmsOverview
          metrics={overviewMetrics}
          sections={sections}
          previewData={previewData}
          onNavigateTab={setActiveTab}
          onQuickAddBanner={() => {
            setActiveTab('banners');
            setIsBannerEditorOpen(true);
          }}
          onQuickAddCategory={() => {
            setActiveTab('categories');
            setIsCategoryEditorOpen(true);
          }}
          onQuickAddPromotion={() => {
            setActiveTab('promotions');
            setIsPromotionEditorOpen(true);
          }}
        />
      )}

      {activeTab === 'banners' && (
        <BannerManager
          banners={banners}
          isLoading={isLoading}
          onRefresh={loadCmsData}
          isEditorOpen={isBannerEditorOpen}
          setIsEditorOpen={setIsBannerEditorOpen}
        />
      )}

      {activeTab === 'categories' && (
        <CategoryManager
          categories={categories}
          isLoading={isLoading}
          onRefresh={loadCmsData}
          isEditorOpen={isCategoryEditorOpen}
          setIsEditorOpen={setIsCategoryEditorOpen}
        />
      )}

      {activeTab === 'cuisines' && (
        <CuisineManager
          cuisines={cuisines}
          isLoading={isLoading}
          onRefresh={loadCmsData}
          isEditorOpen={isCuisineEditorOpen}
          setIsEditorOpen={setIsCuisineEditorOpen}
        />
      )}

      {activeTab === 'featured' && (
        <FeaturedRestaurantManager
          featured={featured}
          isLoading={isLoading}
          onRefresh={loadCmsData}
        />
      )}

      {activeTab === 'promotions' && (
        <PromotionManager
          promotions={promotions}
          isLoading={isLoading}
          onRefresh={loadCmsData}
          isEditorOpen={isPromotionEditorOpen}
          setIsEditorOpen={setIsPromotionEditorOpen}
        />
      )}

      {activeTab === 'sections' && (
        <HomepageLayoutBuilder
          sections={sections}
          previewData={previewData}
          isLoading={isLoading}
          onRefresh={loadCmsData}
        />
      )}

      {activeTab === 'content' && (
        <AppContentManager
          content={appContent}
          isLoading={isLoading}
          onRefresh={loadCmsData}
        />
      )}

      {activeTab === 'notifications' && (
        <NotificationManager
          notifications={notifications}
          isLoading={isLoading}
          onRefresh={loadCmsData}
          isEditorOpen={isNotificationEditorOpen}
          setIsEditorOpen={setIsNotificationEditorOpen}
        />
      )}

      {activeTab === 'publish' && (
        <PublishManager
          onRefreshAll={loadCmsData}
          onNavigateToHistory={() => setActiveTab('versions')}
        />
      )}

      {activeTab === 'versions' && (
        <VersionHistoryManager
          versions={versions}
          isLoading={isLoading}
          onRefresh={loadCmsData}
          onNavigateToPublish={() => setActiveTab('publish')}
        />
      )}

      {/* Fullscreen Live Customer Preview Modal */}
      {isPreviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl w-full max-w-5xl h-[92vh] flex flex-col overflow-hidden">
            <div className="px-6 py-3.5 border-b border-slate-800 flex items-center justify-between text-white shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FF294B] flex items-center justify-center text-white font-black text-sm">
                  Y
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-tight">
                    Yoters Customer Storefront Live Simulator
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Full-fidelity customer experience powered by PostgreSQL CMS
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsPreviewModalOpen(false)}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-hidden p-2 sm:p-4 bg-slate-950/50">
              <CustomerHomepagePreview
                sections={sections}
                banners={banners}
                categories={categories}
                cuisines={cuisines}
                featuredRestaurants={featured}
                promotions={promotions}
                appContent={appContentMap}
                showControls={true}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
