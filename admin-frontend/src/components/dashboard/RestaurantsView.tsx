'use client';

import React, { useState, useEffect } from 'react';
import {
  Plus,
  Search,
  Star,
  MoreVertical,
  ChevronDown,
  Store,
  X,
  Loader2,
} from 'lucide-react';
import { api } from '@/lib/api';

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  ordersCount: number;
  rating: number;
  status: 'ACTIVE' | 'PENDING' | 'INACTIVE';
  icon?: string;
}

interface RestaurantsViewProps {
  onRestaurantChange?: () => void;
}

export function RestaurantsView({ onRestaurantChange }: RestaurantsViewProps = {}) {
  const [activeTab, setActiveTab] = useState<'all' | 'ACTIVE' | 'PENDING' | 'INACTIVE'>('all');
  const [search, setSearch] = useState('');
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states for adding real restaurant
  const [name, setName] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [location, setLocation] = useState('');
  const [icon, setIcon] = useState('🍛');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchRestaurants = async () => {
    try {
      setIsLoading(true);
      const res = await api.get('/admin/restaurants');
      setRestaurants(res.data);
    } catch {
      setRestaurants([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const handleAddRestaurant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    try {
      setIsSubmitting(true);
      await api.post('/admin/restaurants', {
        name,
        cuisine: cuisine || 'Multi-Cuisine',
        location: location || 'Bangalore',
        icon: icon || '🍛',
        status: 'ACTIVE',
      });
      setIsModalOpen(false);
      setName('');
      setCuisine('');
      setLocation('');
      fetchRestaurants();
      onRestaurantChange?.();
    } catch (err) {
      alert('Failed to add restaurant. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filtered = restaurants.filter((r) => {
    if (activeTab !== 'all' && r.status !== activeTab) return false;
    if (search && !r.name.toLowerCase().includes(search.toLowerCase()) && !r.cuisine.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  const activeCount = restaurants.filter((r) => r.status === 'ACTIVE').length;
  const pendingCount = restaurants.filter((r) => r.status === 'PENDING').length;
  const inactiveCount = restaurants.filter((r) => r.status === 'INACTIVE').length;

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Restaurants</h1>
          <p className="text-xs text-slate-500 mt-0.5">Manage all registered restaurants on Yoters.</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#ff334b] hover:bg-[#e0283f] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Restaurant</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'all', label: 'All', count: restaurants.length },
          { id: 'ACTIVE', label: 'Active', count: activeCount },
          { id: 'PENDING', label: 'Pending', count: pendingCount },
          { id: 'INACTIVE', label: 'Inactive', count: inactiveCount },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#ff334b] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-3.5 h-3.5" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search restaurants..."
            className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#ff334b]"
          />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 font-medium cursor-pointer">
          <span>All Cuisines</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 font-medium cursor-pointer">
          <span>All Locations</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 font-medium cursor-pointer">
          <span>All Status</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </div>
      </div>

      {/* Restaurants Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#ff334b]" />
            <span>Loading restaurants from PostgreSQL...</span>
          </div>
        ) : filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/60 text-slate-500 font-semibold">
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Cuisine</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4 text-center">Orders</th>
                  <th className="py-3 px-4 text-center">Rating</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((res) => (
                  <tr key={res.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-sm shrink-0 border border-slate-100">
                          {res.icon || '🍛'}
                        </div>
                        <span className="font-bold text-slate-900">{res.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{res.cuisine}</td>
                    <td className="py-3 px-4 text-slate-600">{res.location}</td>
                    <td className="py-3 px-4 text-center font-mono font-medium text-slate-700">
                      {res.ordersCount}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        {res.rating.toFixed(1)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          res.status === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-700'
                            : res.status === 'PENDING'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {res.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded transition-colors cursor-pointer">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <Store className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-slate-800 mb-1">No restaurants registered yet</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mb-4">
              Your PostgreSQL database is ready. Click the button below to register your first restaurant partner.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#ff334b] text-white text-xs font-semibold hover:bg-[#e0283f] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add First Restaurant</span>
            </button>
          </div>
        )}
      </div>

      {/* Add Restaurant Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Add Real Restaurant</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddRestaurant} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Restaurant Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Spice Garden"
                  required
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-[#ff334b]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Cuisine
                </label>
                <input
                  type="text"
                  value={cuisine}
                  onChange={(e) => setCuisine(e.target.value)}
                  placeholder="e.g. Indian, Chinese, Italian"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-[#ff334b]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Location / Area
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Koramangala, Indiranagar"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-[#ff334b]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Emoji Icon
                </label>
                <select
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-[#ff334b]"
                >
                  <option value="🍛">🍛 Indian / Curry</option>
                  <option value="🍕">🍕 Pizza / Italian</option>
                  <option value="🍣">🍣 Sushi / Asian</option>
                  <option value="🍔">🍔 Burger / Fast Food</option>
                  <option value="☕">☕ Cafe & Beverages</option>
                  <option value="🍗">🍗 Chicken & Grill</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-[#ff334b] text-white rounded-lg text-xs font-semibold hover:bg-[#e0283f] flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving to DB...</span>
                    </>
                  ) : (
                    <span>Save Restaurant</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
