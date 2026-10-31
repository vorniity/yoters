'use client';

import React from 'react';
import {
  Calendar,
  Store,
  Users,
  ShoppingBag,
  IndianRupee,
  Percent,
  Clock,
  SlidersHorizontal,
  ChevronDown,
  ShoppingBag as OrderIcon,
} from 'lucide-react';

interface OverviewViewProps {
  onNavigateTab: (tab: string) => void;
  kpis?: {
    totalRestaurants: number;
    activeRestaurants: number;
    totalCustomers: number;
    totalOrders: number;
    totalRevenue: number;
    platformCommission: number;
    pendingApprovals: number;
    uiUpdates: number;
  };
  recentOrders?: Array<{
    id: string;
    restaurant: string;
    customer: string;
    type: string;
    amount: string;
    status: string;
    createdAt: string;
  }>;
}

export function OverviewView({ onNavigateTab, kpis, recentOrders = [] }: OverviewViewProps) {
  const totalRest = kpis?.totalRestaurants ?? 0;
  const activeRest = kpis?.activeRestaurants ?? 0;
  const totalCust = kpis?.totalCustomers ?? 0;
  const totalOrd = kpis?.totalOrders ?? 0;
  const totalRev = kpis?.totalRevenue ?? 0;
  const commission = kpis?.platformCommission ?? 0;
  const pending = kpis?.pendingApprovals ?? 0;
  const uiUpdates = kpis?.uiUpdates ?? 0;

  return (
    <div className="space-y-6">
      {/* Overview Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Overview</h1>
          <p className="text-xs text-slate-500 mt-0.5">Here's what's happening with Yoters.</p>
        </div>

        {/* Date Range Selector Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 font-medium shadow-xs">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span>Oct 1, 2026 - Oct 31, 2026</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1" />
        </div>
      </div>

      {/* Row 1 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Total Restaurants</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-bold text-slate-900">{totalRest}</span>
            </div>
            <p className="text-[11px] text-slate-400">Registered restaurants</p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Store className="w-4 h-4" />
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Active Restaurants</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-bold text-slate-900">{activeRest}</span>
            </div>
            <p className="text-[11px] text-slate-400">
              {totalRest > 0 ? `${Math.round((activeRest / totalRest) * 100)}% active rate` : 'Awaiting data'}
            </p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Store className="w-4 h-4" />
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Total Customers</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-bold text-slate-900">{totalCust}</span>
            </div>
            <p className="text-[11px] text-slate-400">Registered diners</p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-rose-50 text-[#ff334b] flex items-center justify-center shrink-0">
            <Users className="w-4 h-4" />
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Total Orders</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-bold text-slate-900">{totalOrd}</span>
            </div>
            <p className="text-[11px] text-slate-400">Platform orders</p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-rose-50 text-[#ff334b] flex items-center justify-center shrink-0">
            <ShoppingBag className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Row 2 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 5 */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Total Revenue</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-bold text-slate-900">₹{totalRev.toLocaleString()}</span>
            </div>
            <p className="text-[11px] text-slate-400">Delivered order volume</p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
            <IndianRupee className="w-4 h-4" />
          </div>
        </div>

        {/* Card 6 */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Platform Commission</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-bold text-slate-900">₹{commission.toLocaleString()}</span>
            </div>
            <p className="text-[11px] text-slate-400">15% average rate</p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <Percent className="w-4 h-4" />
          </div>
        </div>

        {/* Card 7 */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Pending Approvals</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-bold text-slate-900">{pending}</span>
            </div>
            <p className="text-[11px] text-slate-400">Awaiting owner review</p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        {/* Card 8 */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">UI Updates</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-bold text-slate-900">{uiUpdates}</span>
            </div>
            <p className="text-[11px] text-slate-400">Active banners</p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Row 3: Revenue Trend Chart, Order Status Donut, and Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Col 1: Revenue Trend Chart */}
        <div className="lg:col-span-5 bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-900">Revenue Trend</h2>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-xs text-slate-600 font-medium">
              <span>Last 30 Days</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </div>
          </div>

          {/* Area Chart with Clean Empty State */}
          <div className="h-44 w-full relative flex items-center justify-center">
            {totalRev > 0 ? (
              <div className="w-full h-full">
                {/* SVG chart when orders exist */}
                <svg viewBox="0 0 400 130" className="w-full h-36 overflow-visible" preserveAspectRatio="none">
                  <path d="M0,120 L400,120 Z" stroke="#f1f5f9" strokeWidth="1" />
                </svg>
              </div>
            ) : (
              <div className="text-center p-4">
                <p className="text-xs font-medium text-slate-500">No revenue data recorded yet</p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Revenue trend will render automatically as orders are placed.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Col 2: Order Status Distribution */}
        <div className="lg:col-span-3 bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <h2 className="text-sm font-bold text-slate-900 mb-2">Order Status Distribution</h2>

          <div className="flex items-center justify-center relative my-3">
            <svg viewBox="0 0 120 120" className="w-32 h-32 -rotate-90">
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="none"
                stroke="#f1f5f9"
                strokeWidth="14"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-lg font-bold text-slate-900">{totalOrd}</span>
              <span className="text-[10px] text-slate-400">Total Orders</span>
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Delivered</span>
              </div>
              <span className="text-slate-400 text-[11px]">0%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span>Preparing</span>
              </div>
              <span className="text-slate-400 text-[11px]">0%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
                <span>Out for Delivery</span>
              </div>
              <span className="text-slate-400 text-[11px]">0%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span>Cancelled</span>
              </div>
              <span className="text-slate-400 text-[11px]">0%</span>
            </div>
          </div>
        </div>

        {/* Col 3: Recent Orders */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-slate-900">Recent Orders</h2>
            <button
              onClick={() => onNavigateTab('orders')}
              className="text-xs text-[#ff334b] hover:underline font-semibold cursor-pointer"
            >
              View all
            </button>
          </div>

          {recentOrders.length > 0 ? (
            <div className="space-y-3">
              {recentOrders.map((ord) => (
                <div key={ord.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors">
                  <div>
                    <p className="text-xs font-bold text-slate-900">{ord.restaurant}</p>
                    <p className="text-[11px] text-slate-400">{ord.id} • {ord.type}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700">
                    {ord.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
              <OrderIcon className="w-8 h-8 text-slate-300 mb-2" />
              <p className="text-xs font-semibold text-slate-700">No recent orders yet</p>
              <p className="text-[11px] text-slate-400 mt-0.5 max-w-xs">
                Real-time food orders and dining dispatches will appear here automatically.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
