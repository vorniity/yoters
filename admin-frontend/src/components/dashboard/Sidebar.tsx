'use client';

import React from 'react';
import {
  LayoutDashboard,
  UtensilsCrossed,
  Users,
  ShoppingBag,
  CreditCard,
  BarChart3,
  Tag,
  Star,
  Headphones,
  SlidersHorizontal,
  Bell,
  Settings,
  ShieldCheck,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { YotersLogo } from '../brand/YotersLogo';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export function Sidebar({ currentTab, setCurrentTab }: SidebarProps) {
  const { user, logout } = useAuth();

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'restaurants', label: 'Restaurants', icon: UtensilsCrossed },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'promotions', label: 'Promotions', icon: Tag },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'support', label: 'Support', icon: Headphones },
    { id: 'ui-updates', label: 'UI Updates', icon: SlidersHorizontal },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'audit-logs', label: 'Audit Logs', icon: ShieldCheck },
  ];

  return (
    <aside className="w-56 bg-[#111622] text-slate-300 flex flex-col shrink-0 min-h-screen sticky top-0 z-20 border-r border-slate-800/60 select-none">
      {/* Brand Header */}
      <div className="p-4 border-b border-slate-800/60">
        <YotersLogo size="sm" showTagline={true} darkTagline={false} />
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#ff334b] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Owner Profile */}
      <div className="p-3 border-t border-slate-800/60">
        <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {user?.name ? user.name.charAt(0) : 'O'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white leading-tight truncate">
                {user?.name || 'Owner'}
              </p>
              <p className="text-[10px] text-slate-400 leading-tight">Super Admin</p>
            </div>
          </div>
          <button
            onClick={() => logout()}
            title="Log out"
            className="p-1 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
