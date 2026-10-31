'use client';

import React, { useState } from 'react';
import {
  Plus,
  Store,
  Star,
  Eye,
  EyeOff,
  Flame,
  ChevronUp,
  ChevronDown,
  Trash2,
  Calendar,
  AlertCircle,
  Save,
  X,
} from 'lucide-react';
import { RestaurantSelector } from './RestaurantSelector';
import { EmptyState } from './EmptyState';
import { LoadingSkeleton } from './LoadingSkeleton';
import { api } from '@/lib/api';

export interface FeaturedRestaurantItem {
  id: string;
  restaurantId: string;
  collectionName: string;
  isFeatured: boolean;
  isTrending: boolean;
  displayOrder: number;
  isVisible: boolean;
  scheduledFrom?: string | null;
  scheduledUntil?: string | null;
  restaurant: {
    id: string;
    name: string;
    cuisine: string;
    location: string;
    icon?: string | null;
    rating: number;
    status: string;
    ordersCount: number;
  };
}

interface FeaturedRestaurantManagerProps {
  featured: FeaturedRestaurantItem[];
  isLoading: boolean;
  onRefresh: () => void;
  onNavigateToRestaurants?: () => void;
}

export function FeaturedRestaurantManager({
  featured,
  isLoading,
  onRefresh,
  onNavigateToRestaurants,
}: FeaturedRestaurantManagerProps) {
  const [selectedCollection, setSelectedCollection] = useState('ALL');
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null);

  const [configForm, setConfigForm] = useState({
    collectionName: 'Featured',
    isTrending: false,
    scheduledFrom: '',
    scheduledUntil: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const collections = ['ALL', 'Featured', 'Trending', 'Popular', 'Top Rated', 'Newest'];

  const filtered = featured.filter((item) => {
    if (selectedCollection === 'ALL') return true;
    return item.collectionName === selectedCollection;
  });

  const handleSelectRestaurant = (rest: any) => {
    setSelectedRestaurant(rest);
    setIsSelectorOpen(false);
    setIsConfigOpen(true);
    setError(null);
  };

  const handleSavePlacement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRestaurant) return;

    try {
      setIsSubmitting(true);
      setError(null);
      await api.post('/v1/cms/featured-restaurants', {
        restaurantId: selectedRestaurant.id,
        collectionName: configForm.collectionName,
        isTrending: configForm.isTrending,
        scheduledFrom: configForm.scheduledFrom || null,
        scheduledUntil: configForm.scheduledUntil || null,
      });
      setIsConfigOpen(false);
      setSelectedRestaurant(null);
      onRefresh();
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Failed to feature restaurant');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this restaurant from featured collection?')) return;
    try {
      await api.delete(`/v1/cms/featured-restaurants/${id}`);
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to remove');
    }
  };

  const handleToggleVisibility = async (id: string) => {
    try {
      await api.patch(`/v1/cms/featured-restaurants/${id}/status`);
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to toggle visibility');
    }
  };

  const handleToggleTrending = async (id: string, current: boolean) => {
    try {
      await api.patch(`/v1/cms/featured-restaurants/${id}`, { isTrending: !current });
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to update trending status');
    }
  };

  const handleMove = async (currentIndex: number, targetIndex: number) => {
    const updated = [...featured];
    const [moved] = updated.splice(currentIndex, 1);
    updated.splice(targetIndex, 0, moved);

    const reordered = updated.map((item, idx) => ({
      id: item.id,
      displayOrder: idx,
    }));

    try {
      await api.post('/v1/cms/featured-restaurants/reorder', { items: reordered });
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to reorder');
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Bar with Collection Tabs */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
            Collection:
          </span>
          {collections.map((col) => (
            <button
              key={col}
              type="button"
              onClick={() => setSelectedCollection(col)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                selectedCollection === col
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {col}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsSelectorOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Feature Restaurant</span>
        </button>
      </div>

      {/* Featured List or Empty State */}
      {isLoading ? (
        <LoadingSkeleton rows={4} type="table" />
      ) : filtered.length > 0 ? (
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/60 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="py-3 px-3 w-16 text-center">Order</th>
                  <th className="py-3 px-4">Restaurant</th>
                  <th className="py-3 px-4">Collection</th>
                  <th className="py-3 px-4 text-center">Trending Badge</th>
                  <th className="py-3 px-4 text-center">Visibility</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item, idx) => {
                  const rest = item.restaurant;
                  if (!rest) return null;

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-2.5 px-3 text-center">
                        <div className="flex items-center justify-center gap-0.5">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMove(idx, idx - 1)}
                            className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-20 cursor-pointer"
                          >
                            <ChevronUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === filtered.length - 1}
                            onClick={() => handleMove(idx, idx + 1)}
                            className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-20 cursor-pointer"
                          >
                            <ChevronDown className="w-3 h-3" />
                          </button>
                        </div>
                      </td>

                      <td className="py-2.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                            {rest.icon ? (
                              <img
                                src={rest.icon}
                                alt={rest.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Store className="w-5 h-5 text-slate-400" />
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{rest.name}</p>
                            <div className="flex items-center gap-2 text-[11px] text-slate-500">
                              <span>{rest.cuisine}</span>
                              <span>•</span>
                              <span>{rest.location}</span>
                              {rest.rating > 0 && (
                                <>
                                  <span>•</span>
                                  <span className="flex items-center gap-0.5 text-emerald-700 font-bold">
                                    <Star className="w-2.5 h-2.5 fill-current" />
                                    <span>{rest.rating.toFixed(1)}</span>
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-2.5 px-4">
                        <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-100 text-slate-700">
                          {item.collectionName}
                        </span>
                      </td>

                      <td className="py-2.5 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleTrending(item.id, item.isTrending)}
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                            item.isTrending
                              ? 'bg-rose-50 text-[#FF294B] border border-rose-200'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                          }`}
                        >
                          <Flame className="w-3 h-3" />
                          <span>{item.isTrending ? 'Trending' : 'Standard'}</span>
                        </button>
                      </td>

                      <td className="py-2.5 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleVisibility(item.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                            item.isVisible
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {item.isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                          <span>{item.isVisible ? 'Visible' : 'Hidden'}</span>
                        </button>
                      </td>

                      <td className="py-2.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:border-rose-300 text-slate-600 hover:text-rose-600 bg-white transition-colors cursor-pointer"
                          title="Remove from featured"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={Store}
          title="No featured restaurants selected"
          description="Highlight top dining partners on the customer homepage in collections such as 'Featured', 'Trending Spots', 'Top Rated', or 'Newest Arrivals'. Data is fetched strictly from the PostgreSQL Restaurant table."
          actionLabel="Select Restaurant"
          onAction={() => setIsSelectorOpen(true)}
        />
      )}

      {/* Restaurant Selector Modal */}
      {isSelectorOpen && (
        <RestaurantSelector
          selectedId=""
          onSelect={handleSelectRestaurant}
          onCancel={() => setIsSelectorOpen(false)}
        />
      )}

      {/* Placement Config Modal */}
      {isConfigOpen && selectedRestaurant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden my-8">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">Feature Placement</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure homepage collection for {selectedRestaurant.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsConfigOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePlacement} className="p-6 space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                  {selectedRestaurant.icon ? (
                    <img src={selectedRestaurant.icon} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <Store className="w-5 h-5 text-slate-400" />
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{selectedRestaurant.name}</h4>
                  <p className="text-[11px] text-slate-500">{selectedRestaurant.cuisine} • {selectedRestaurant.location}</p>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Target Homepage Collection</label>
                <select
                  value={configForm.collectionName}
                  onChange={(e) => setConfigForm({ ...configForm, collectionName: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white cursor-pointer"
                >
                  <option value="Featured">Featured Collection</option>
                  <option value="Trending">Trending Spots</option>
                  <option value="Popular">Popular Venues</option>
                  <option value="Top Rated">Top Rated Dining</option>
                  <option value="Newest">Newest Arrivals</option>
                </select>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="feat-trending"
                  checked={configForm.isTrending}
                  onChange={(e) => setConfigForm({ ...configForm, isTrending: e.target.checked })}
                  className="w-4 h-4 text-[#FF294B] rounded border-slate-300 focus:ring-[#FF294B]"
                />
                <label htmlFor="feat-trending" className="text-xs font-semibold text-slate-700 cursor-pointer">
                  Display 'TRENDING' badge over restaurant card
                </label>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsConfigOpen(false)}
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
                  <span>{isSubmitting ? 'Saving...' : 'Confirm Placement'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
