'use client';

import React, { useState, useEffect } from 'react';
import { Search, Store, Star, Check, AlertCircle, X, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';

interface RestaurantItem {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  rating: number;
  status: string;
  icon?: string | null;
}

interface RestaurantSelectorProps {
  selectedId: string;
  onSelect: (restaurant: RestaurantItem) => void;
  onCancel: () => void;
}

export function RestaurantSelector({
  selectedId,
  onSelect,
  onCancel,
}: RestaurantSelectorProps) {
  const [restaurants, setRestaurants] = useState<RestaurantItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .get('/admin/restaurants')
      .then((res) => setRestaurants(res.data || []))
      .catch((err) => {
        setError('Failed to fetch restaurants from PostgreSQL table.');
      })
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = restaurants.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(search.toLowerCase()) ||
      r.location.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden my-8">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Select Restaurant</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Choose from actual restaurants onboarded in the platform
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by restaurant name, cuisine or location..."
              className="w-full text-xs pl-9 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] bg-white text-slate-800"
            />
          </div>
        </div>

        <div className="p-4 max-h-80 overflow-y-auto space-y-2">
          {isLoading ? (
            <div className="py-8 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#FF294B]" />
              <span>Querying PostgreSQL Restaurant table...</span>
            </div>
          ) : error ? (
            <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          ) : filtered.length > 0 ? (
            filtered.map((rest) => {
              const isSelected = selectedId === rest.id;
              return (
                <div
                  key={rest.id}
                  onClick={() => onSelect(rest)}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-[#FF294B] bg-rose-50/40 ring-1 ring-[#FF294B]'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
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
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">{rest.name}</h4>
                      <p className="text-[11px] text-slate-500 truncate">
                        {rest.cuisine} • {rest.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {rest.rating > 0 && (
                      <div className="flex items-center gap-0.5 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{rest.rating.toFixed(1)}</span>
                      </div>
                    )}
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        rest.status === 'ACTIVE'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {rest.status}
                    </span>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-[#FF294B] text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-8 text-center space-y-2">
              <Store className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs font-bold text-slate-700">No restaurants found in database</p>
              <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                Restaurants must first be added through the Restaurant Management portal before featuring them.
              </p>
            </div>
          )}
        </div>

        <div className="px-6 py-3 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
