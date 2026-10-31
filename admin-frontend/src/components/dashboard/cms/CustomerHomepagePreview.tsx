'use client';

import React, { useState } from 'react';
import {
  Smartphone,
  Monitor,
  Search,
  MapPin,
  Star,
  ChevronRight,
  Sparkles,
  ShoppingBag,
  ExternalLink,
  Percent,
  Clock,
  Heart,
} from 'lucide-react';

interface PreviewProps {
  sections?: any[];
  banners?: any[];
  categories?: any[];
  cuisines?: any[];
  featuredRestaurants?: any[];
  promotions?: any[];
  appContent?: Record<string, string>;
  mode?: 'desktop' | 'mobile';
  showControls?: boolean;
}

export function CustomerHomepagePreview({
  sections = [],
  banners = [],
  categories = [],
  cuisines = [],
  featuredRestaurants = [],
  promotions = [],
  appContent = {},
  mode: initialMode = 'desktop',
  showControls = true,
}: PreviewProps) {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>(initialMode);
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);

  // Fallbacks for customer copy
  const heroHeading =
    appContent.homepage_hero_heading || 'Order Delicious Food & Dine In at Top Restaurants';
  const heroSubtitle =
    appContent.homepage_hero_subtitle ||
    'Discover curated kitchens, exclusive menus, and fast deliveries in your neighborhood.';
  const searchPlaceholder =
    appContent.search_placeholder || 'Search for biryani, pizza, cafes, or dining spots...';
  const announcement = appContent.announcement_banner_text;

  // Active banners
  const activeBanners = banners.filter(
    (b) => b.status === 'ACTIVE' || b.status === 'SCHEDULED',
  );

  // Active categories
  const activeCategories = categories.filter((c) => c.isActive !== false);

  // Active cuisines
  const activeCuisines = cuisines.filter((c) => c.isActive !== false);

  // Visible sections sorted by displayOrder
  const sortedSections = [...sections]
    .filter((s) => s.isVisible !== false)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

  return (
    <div className="flex flex-col h-full bg-slate-900/5 rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs">
      {/* Top Preview Control Bar */}
      {showControls && (
        <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-bold tracking-wide">Customer Web / App Live Preview</span>
            <span className="text-[10px] text-slate-400 hidden sm:inline">
              (Reflects actual PostgreSQL CMS data)
            </span>
          </div>

          <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setDeviceMode('desktop')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                deviceMode === 'desktop'
                  ? 'bg-[#FF294B] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceMode('mobile')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                deviceMode === 'mobile'
                  ? 'bg-[#FF294B] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile App</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Canvas Area */}
      <div className="flex-1 overflow-y-auto p-4 flex justify-center bg-slate-100/70">
        <div
          className={`transition-all duration-300 bg-white shadow-xl ${
            deviceMode === 'mobile'
              ? 'w-[375px] rounded-[36px] border-[10px] border-slate-900 my-4 overflow-hidden relative min-h-[680px]'
              : 'w-full max-w-4xl rounded-xl border border-slate-200/80 my-2 overflow-hidden'
          }`}
        >
          {/* Mobile Phone Status Bar & Notch */}
          {deviceMode === 'mobile' && (
            <div className="bg-slate-900 text-white px-6 py-1.5 flex items-center justify-between text-[11px] select-none">
              <span className="font-semibold">9:41</span>
              <div className="w-16 h-4 bg-slate-900 rounded-full mx-auto -mt-1"></div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px]">5G</span>
                <span className="w-4 h-2 border border-white rounded-xs"></span>
              </div>
            </div>
          )}

          {/* Customer Top Bar */}
          <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#FF294B] flex items-center justify-center text-white font-extrabold text-sm shadow-xs">
                Y
              </div>
              <span className="font-black text-slate-900 tracking-tight text-base">YOTERS</span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full truncate max-w-[180px]">
              <MapPin className="w-3 h-3 text-[#FF294B] shrink-0" />
              <span className="truncate font-medium">Banjara Hills, Hyd</span>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700">
                <ShoppingBag className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Announcement Bar */}
          {announcement && (
            <div className="bg-gradient-to-r from-[#FF294B] to-rose-600 text-white px-4 py-1.5 text-[11px] font-semibold text-center flex items-center justify-center gap-1.5">
              <Sparkles className="w-3 h-3 animate-pulse" />
              <span>{announcement}</span>
            </div>
          )}

          {/* Body Content */}
          <div className="p-4 space-y-6">
            {/* Search Header */}
            <div className="space-y-3">
              <div>
                <h2 className="text-lg md:text-xl font-extrabold text-slate-900 tracking-tight leading-snug">
                  {heroHeading}
                </h2>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{heroSubtitle}</p>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  readOnly
                  placeholder={searchPlaceholder}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-100/80 rounded-xl text-xs text-slate-700 border border-transparent focus:outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Dynamic Sections Rendered in Configured Display Order */}
            {sortedSections.length > 0 ? (
              sortedSections.map((section) => {
                const sType = section.sectionType;
                const sLayout = section.layoutStyle || 'GRID';

                // Check device visibility match
                if (
                  section.deviceVisibility === 'MOBILE_ONLY' &&
                  deviceMode !== 'mobile'
                ) {
                  return null;
                }
                if (
                  section.deviceVisibility === 'DESKTOP_ONLY' &&
                  deviceMode !== 'desktop'
                ) {
                  return null;
                }

                return (
                  <div key={section.id || section.sectionId} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                          {section.title}
                        </h3>
                        {section.description && (
                          <p className="text-[11px] text-slate-400">{section.description}</p>
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-[#FF294B] flex items-center gap-0.5 cursor-pointer hover:underline">
                        <span>See All</span>
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>

                    {/* HERO_BANNER */}
                    {sType === 'HERO_BANNER' && (
                      <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-21/9 text-white group">
                        {activeBanners.length > 0 ? (
                          <div className="relative w-full h-full">
                            <img
                              src={
                                deviceMode === 'mobile' &&
                                activeBanners[activeBannerIndex]?.mobileImageUrl
                                  ? activeBanners[activeBannerIndex].mobileImageUrl
                                  : activeBanners[activeBannerIndex]?.imageUrl
                              }
                              alt={activeBanners[activeBannerIndex]?.title || 'Banner'}
                              className="w-full h-full object-cover opacity-85"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-4 flex flex-col justify-end">
                              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF294B]">
                                {activeBanners[activeBannerIndex]?.bannerType || 'Special'}
                              </span>
                              <h4 className="text-sm md:text-base font-bold text-white">
                                {activeBanners[activeBannerIndex]?.title}
                              </h4>
                              {activeBanners[activeBannerIndex]?.subtitle && (
                                <p className="text-[11px] text-slate-200 mt-0.5">
                                  {activeBanners[activeBannerIndex]?.subtitle}
                                </p>
                              )}
                              {activeBanners[activeBannerIndex]?.buttonText && (
                                <button className="mt-2 self-start px-3 py-1 rounded-lg bg-[#FF294B] text-white text-[10px] font-bold shadow-xs">
                                  {activeBanners[activeBannerIndex]?.buttonText}
                                </button>
                              )}
                            </div>

                            {activeBanners.length > 1 && (
                              <div className="absolute bottom-2 right-3 flex items-center gap-1">
                                {activeBanners.map((_, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => setActiveBannerIndex(idx)}
                                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                                      idx === activeBannerIndex ? 'w-4 bg-[#FF294B]' : 'bg-white/50'
                                    }`}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="h-32 flex flex-col items-center justify-center text-center p-4">
                            <p className="text-xs font-bold text-slate-300">
                              No Hero Banners Active
                            </p>
                            <span className="text-[10px] text-slate-500 mt-0.5">
                              Add banners in the Banners tab to show here
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* FOOD_CATEGORIES */}
                    {sType === 'FOOD_CATEGORIES' && (
                      <div>
                        {activeCategories.length > 0 ? (
                          <div
                            className={`gap-3 ${
                              sLayout === 'HORIZONTAL_SCROLL'
                                ? 'flex overflow-x-auto pb-2 scrollbar-none'
                                : 'grid grid-cols-4 sm:grid-cols-6'
                            }`}
                          >
                            {activeCategories.map((cat) => (
                              <div
                                key={cat.id}
                                className="flex flex-col items-center shrink-0 text-center w-16 group cursor-pointer"
                              >
                                <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden p-1 group-hover:border-[#FF294B] transition-colors">
                                  <img
                                    src={
                                      cat.imageUrl ||
                                      cat.iconUrl ||
                                      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80'
                                    }
                                    alt={cat.name}
                                    className="w-full h-full object-cover rounded-xl"
                                  />
                                </div>
                                <span className="text-[11px] font-semibold text-slate-700 mt-1.5 truncate max-w-full">
                                  {cat.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center text-xs text-slate-400">
                            No food categories active yet
                          </div>
                        )}
                      </div>
                    )}

                    {/* FEATURED_RESTAURANTS or POPULAR_RESTAURANTS or NEW_RESTAURANTS */}
                    {['FEATURED_RESTAURANTS', 'POPULAR_RESTAURANTS', 'NEW_RESTAURANTS', 'RECOMMENDED_RESTAURANTS'].includes(
                      sType,
                    ) && (
                      <div>
                        {featuredRestaurants.length > 0 ? (
                          <div
                            className={`gap-3 ${
                              sLayout === 'HORIZONTAL_SCROLL'
                                ? 'flex overflow-x-auto pb-2'
                                : 'grid grid-cols-1 sm:grid-cols-2'
                            }`}
                          >
                            {featuredRestaurants.map((fr) => {
                              const rest = fr.restaurant;
                              if (!rest) return null;
                              return (
                                <div
                                  key={fr.id}
                                  className="bg-white rounded-2xl border border-slate-200/80 p-3 shadow-xs hover:border-slate-300 transition-all shrink-0 w-64 sm:w-auto"
                                >
                                  <div className="relative aspect-16/9 rounded-xl overflow-hidden bg-slate-100">
                                    <img
                                      src={
                                        rest.icon ||
                                        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80'
                                      }
                                      alt={rest.name}
                                      className="w-full h-full object-cover"
                                    />
                                    {fr.isTrending && (
                                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-[#FF294B] text-white">
                                        TRENDING
                                      </span>
                                    )}
                                    <button className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white text-slate-700">
                                      <Heart className="w-3.5 h-3.5" />
                                    </button>
                                  </div>

                                  <div className="mt-2.5 flex items-start justify-between gap-2">
                                    <div>
                                      <h4 className="text-xs font-bold text-slate-900 truncate">
                                        {rest.name}
                                      </h4>
                                      <p className="text-[10px] text-slate-500">
                                        {rest.cuisine} • {rest.location}
                                      </p>
                                    </div>
                                    {rest.rating > 0 && (
                                      <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold shrink-0">
                                        <Star className="w-2.5 h-2.5 fill-current" />
                                        <span>{rest.rating.toFixed(1)}</span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center text-xs text-slate-400">
                            No restaurants featured in this collection yet. Select from the Featured tab.
                          </div>
                        )}
                      </div>
                    )}

                    {/* SPECIAL_OFFERS */}
                    {sType === 'SPECIAL_OFFERS' && (
                      <div>
                        {promotions.length > 0 ? (
                          <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
                            {promotions.map((promo) => (
                              <div
                                key={promo.id}
                                className="bg-gradient-to-br from-rose-50 to-orange-50 border border-rose-200/80 rounded-2xl p-3 min-w-[200px] shrink-0"
                              >
                                <div className="flex items-center gap-1.5 text-[#FF294B]">
                                  <Percent className="w-3.5 h-3.5" />
                                  <span className="text-xs font-black">{promo.discount} OFF</span>
                                </div>
                                <h4 className="text-xs font-bold text-slate-800 mt-1 truncate">
                                  {promo.title || promo.code}
                                </h4>
                                <div className="mt-2 flex items-center justify-between text-[10px]">
                                  <span className="font-mono bg-white px-2 py-0.5 rounded border border-rose-300 font-bold text-slate-800">
                                    {promo.code}
                                  </span>
                                  <span className="text-slate-400">Apply at checkout</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center text-xs text-slate-400">
                            No active promotional vouchers configured
                          </div>
                        )}
                      </div>
                    )}

                    {/* POPULAR_CUISINES */}
                    {sType === 'POPULAR_CUISINES' && (
                      <div>
                        {activeCuisines.length > 0 ? (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {activeCuisines.map((c) => (
                              <div
                                key={c.id}
                                className="rounded-xl border border-slate-200 p-2.5 flex items-center gap-2 hover:border-[#FF294B] transition-colors cursor-pointer bg-white"
                              >
                                <img
                                  src={
                                    c.imageUrl ||
                                    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=100&q=80'
                                  }
                                  alt={c.name}
                                  className="w-8 h-8 rounded-lg object-cover"
                                />
                                <div className="min-w-0">
                                  <p className="text-[11px] font-bold text-slate-800 truncate">
                                    {c.name}
                                  </p>
                                  <span className="text-[9px] text-slate-400">Explore menu</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center text-xs text-slate-400">
                            No cuisines added yet
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="p-8 rounded-2xl border border-dashed border-slate-300 text-center space-y-2">
                <p className="text-xs font-bold text-slate-700">No Homepage Sections Active</p>
                <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                  Click 'Initialize Default Sections' in Homepage Sections tab to build your storefront.
                </p>
              </div>
            )}

            {/* Footer Copy */}
            <div className="border-t border-slate-100 pt-6 mt-6 text-center space-y-2">
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 rounded-md bg-[#FF294B] flex items-center justify-center text-white font-extrabold text-[10px]">
                  Y
                </div>
                <span className="font-extrabold text-slate-900 text-xs tracking-tight">YOTERS</span>
              </div>
              <p className="text-[10px] text-slate-400 max-w-sm mx-auto">
                {appContent.footer_about_text ||
                  'The modern restaurant management and food discovery ecosystem.'}
              </p>
              <p className="text-[9px] text-slate-400">
                {appContent.footer_copyright || '© 2026 Yoters Technologies Inc.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
