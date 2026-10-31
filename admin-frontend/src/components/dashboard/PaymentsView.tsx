'use client';

import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, Calendar, CreditCard, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';

interface PaymentItem {
  id: string;
  transactionId: string;
  orderId?: string;
  restaurant?: { name: string };
  amount: number;
  type: string;
  status: string;
  createdAt: string;
}

export function PaymentsView() {
  const [activeTab, setActiveTab] = useState<'all' | 'SETTLEMENT' | 'REFUND' | 'COMMISSION'>('all');
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/payments')
      .then((res) => setPayments(res.data))
      .catch(() => setPayments([]))
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = payments.filter((p) => {
    if (activeTab !== 'all' && p.type !== activeTab) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Payments & Transactions</h1>
        <p className="text-xs text-slate-500 mt-0.5">Track all payments, settlements and commissions.</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'all', label: 'All Transactions' },
          { id: 'SETTLEMENT', label: 'Restaurant Settlements' },
          { id: 'REFUND', label: 'Refunds' },
          { id: 'COMMISSION', label: 'Commissions' },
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

      {/* Filter Row */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-3.5 h-3.5" />
          </div>
          <input
            type="text"
            placeholder="Search by transaction ID, order ID..."
            className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#ff334b]"
          />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 font-medium cursor-pointer">
          <span>All Types</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 font-medium cursor-pointer">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span>Oct 1, 2026 - Oct 31, 2026</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#ff334b]" />
            <span>Loading transactions from PostgreSQL...</span>
          </div>
        ) : filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/60 text-slate-500 font-semibold">
                  <th className="py-3 px-4">Transaction ID</th>
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Restaurant</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">{t.transactionId}</td>
                    <td className="py-3 px-4 font-mono text-slate-600">{t.orderId || '—'}</td>
                    <td className="py-3 px-4 font-medium text-slate-800">{t.restaurant?.name || 'Platform'}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">₹{t.amount.toLocaleString()}</td>
                    <td className="py-3 px-4 text-slate-600">{t.type}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700">
                        {t.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-slate-400 font-mono text-[11px]">
                      {new Date(t.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <CreditCard className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-slate-800 mb-1">No transaction records yet</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Payment receipts, refunds, and restaurant settlements will be logged here automatically.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
