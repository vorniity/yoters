'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Tag, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';

interface CouponItem {
  id: string;
  code: string;
  discount: string;
  type: string;
  usageCount: number;
  maxUsage: number;
  status: string;
  validFrom: string;
  validUntil: string;
}

export function PromotionsView() {
  const [activeTab, setActiveTab] = useState<'all' | 'ACTIVE' | 'SCHEDULED' | 'EXPIRED'>('all');
  const [coupons, setCoupons] = useState<CouponItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/promotions')
      .then((res) => setCoupons(res.data))
      .catch(() => setCoupons([]))
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = coupons.filter((c) => {
    if (activeTab !== 'all' && c.status !== activeTab) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Promotions & Coupons</h1>
          <p className="text-xs text-slate-500 mt-0.5">Create and manage promotional campaigns.</p>
        </div>

        <button
          onClick={() => alert('Coupon creation modal will open here once discount parameters are set.')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#ff334b] hover:bg-[#e0283f] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create Coupon</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'all', label: 'All Coupons' },
          { id: 'ACTIVE', label: 'Active' },
          { id: 'SCHEDULED', label: 'Scheduled' },
          { id: 'EXPIRED', label: 'Expired' },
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
            <span>Loading coupons from PostgreSQL...</span>
          </div>
        ) : filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/60 text-slate-500 font-semibold">
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Discount</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Usage</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Validity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#ff334b]">{c.code}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{c.discount}</td>
                    <td className="py-3 px-4 text-slate-600">{c.type}</td>
                    <td className="py-3 px-4 font-mono text-slate-700">{c.usageCount}/{c.maxUsage}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700">
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-slate-500 font-mono text-[11px]">
                      {new Date(c.validUntil).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <Tag className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-slate-800 mb-1">No coupons created yet</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Promotional codes, seasonal discounts, and free delivery campaigns will be managed here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
