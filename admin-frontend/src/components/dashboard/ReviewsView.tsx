'use client';

import React, { useState, useEffect } from 'react';
import { Star, MoreVertical, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';

interface ReviewItem {
  id: string;
  customer?: { name: string };
  restaurant?: { name: string };
  rating: number;
  comment: string;
  status: string;
}

export function ReviewsView() {
  const [activeTab, setActiveTab] = useState<'all' | 'FLAGGED' | 'REPORTED'>('all');
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/reviews')
      .then((res) => setReviews(res.data))
      .catch(() => setReviews([]))
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = reviews.filter((r) => {
    if (activeTab !== 'all' && r.status !== activeTab) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Reviews & Ratings</h1>
        <p className="text-xs text-slate-500 mt-0.5">View and manage customer reviews.</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'all', label: 'All Reviews' },
          { id: 'FLAGGED', label: 'Flagged (0)' },
          { id: 'REPORTED', label: 'Reported (0)' },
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
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#ff334b]" />
            <span>Loading reviews from PostgreSQL...</span>
          </div>
        ) : filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/60 text-slate-500 font-semibold">
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Restaurant</th>
                  <th className="py-3 px-4 text-center">Rating</th>
                  <th className="py-3 px-4">Comment</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-semibold text-slate-900">{r.customer?.name || 'Guest'}</td>
                    <td className="py-3 px-4 text-slate-700 font-medium">{r.restaurant?.name || 'Restaurant'}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 font-bold text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                        {r.rating}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{r.comment}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700">
                        {r.status}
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
            <Star className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-slate-800 mb-1">No customer reviews yet</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Diner reviews, ratings, and kitchen feedback will be displayed here as customers order.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
