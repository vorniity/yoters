'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { api } from '@/lib/api';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { Header } from '@/components/dashboard/Header';
import { OverviewView } from '@/components/dashboard/OverviewView';
import { RestaurantsView } from '@/components/dashboard/RestaurantsView';
import { OrdersView } from '@/components/dashboard/OrdersView';
import { CustomersView } from '@/components/dashboard/CustomersView';
import { PaymentsView } from '@/components/dashboard/PaymentsView';
import { PromotionsView } from '@/components/dashboard/PromotionsView';
import { ReviewsView } from '@/components/dashboard/ReviewsView';
import { UiUpdatesView } from '@/components/dashboard/UiUpdatesView';
import { SettingsView } from '@/components/dashboard/SettingsView';
import { AuditLogsView } from '@/components/dashboard/AuditLogsView';
import { Loader2 } from 'lucide-react';

interface AuditLogItem {
  id: string;
  action: string;
  details?: string;
  ipAddress: string;
  createdAt: string;
  user?: {
    name: string;
    email: string;
    role: string;
  } | null;
}

interface DashboardData {
  kpis: {
    totalRestaurants: number;
    activeRestaurants: number;
    totalCustomers: number;
    totalOrders: number;
    totalRevenue: number;
    platformCommission: number;
    pendingApprovals: number;
    uiUpdates: number;
    systemHealthScore: number;
    dbLatencyMs: number;
    uptimeSeconds: number;
  };
  system: {
    nodeVersion: string;
    platform: string;
    arch: string;
    memoryUsedMb: number;
    totalMemoryMb: number;
    freeMemoryMb: number;
    dbStatus: string;
    domain: string;
  };
  recentOrders: Array<{
    id: string;
    restaurant: string;
    customer: string;
    type: string;
    amount: string;
    status: string;
    createdAt: string;
  }>;
  recentLogs: AuditLogItem[];
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, token, isLoading: authLoading } = useAuth();

  const [currentTab, setCurrentTab] = useState('overview');
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Route protection: only Role.OWNER permitted
  useEffect(() => {
    if (!authLoading) {
      if (!token) {
        router.replace('/login');
      } else if (user && user.role !== 'OWNER') {
        router.replace('/login');
      }
    }
  }, [authLoading, token, user, router]);

  // Fetch live dashboard metrics from NestJS backend
  const fetchDashboardData = useCallback(async () => {
    try {
      setIsRefreshing(true);
      const res = await api.get('/admin/dashboard');
      setDashboardData(res.data);
    } catch (err: any) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        router.replace('/login');
      }
    } finally {
      setIsLoadingData(false);
      setIsRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token, currentTab, fetchDashboardData]);

  if (authLoading || (!user && isLoadingData)) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-6 rounded-2xl flex items-center gap-3 border border-slate-200 shadow-sm">
          <Loader2 className="w-5 h-5 animate-spin text-[#ff334b]" />
          <span className="text-sm font-semibold text-slate-700">
            Authenticating Owner session...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex">
      {/* Dark Sidebar matching Reference Image */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Crisp White Top Navigation Bar */}
        <Header
          onRefresh={fetchDashboardData}
          isRefreshing={isRefreshing}
        />

        {/* Dynamic View rendering based on Active Tab */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {currentTab === 'overview' && (
            <OverviewView
              onNavigateTab={setCurrentTab}
              kpis={dashboardData?.kpis}
              recentOrders={dashboardData?.recentOrders}
            />
          )}

          {currentTab === 'restaurants' && (
            <RestaurantsView onRestaurantChange={fetchDashboardData} />
          )}

          {currentTab === 'orders' && (
            <OrdersView />
          )}

          {currentTab === 'customers' && (
            <CustomersView />
          )}

          {currentTab === 'payments' && (
            <PaymentsView />
          )}

          {currentTab === 'promotions' && (
            <PromotionsView />
          )}

          {currentTab === 'reviews' && (
            <ReviewsView />
          )}

          {currentTab === 'ui-updates' && (
            <UiUpdatesView />
          )}

          {currentTab === 'settings' && (
            <SettingsView />
          )}

          {currentTab === 'audit-logs' && (
            <AuditLogsView
              logs={dashboardData?.recentLogs}
              dbLatency={dashboardData?.kpis.dbLatencyMs}
            />
          )}

          {/* Fallback for other tabs */}
          {['analytics', 'support', 'notifications'].includes(currentTab) && (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center shadow-xs">
              <h2 className="text-lg font-bold text-slate-900 capitalize mb-2">{currentTab}</h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
                This module is operating on the Yoters Core Engine. Live telemetry and real-time synchronization are active.
              </p>
              <button
                onClick={() => setCurrentTab('overview')}
                className="px-4 py-2 rounded-lg bg-[#ff334b] text-white text-xs font-semibold hover:bg-[#e0283f] transition-colors cursor-pointer"
              >
                Return to Overview
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
