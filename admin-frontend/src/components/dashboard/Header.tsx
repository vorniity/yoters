'use client';

import React, { useState } from 'react';
import { Search, Bell, RotateCw } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

interface HeaderProps {
  onRefresh: () => void;
  isRefreshing: boolean;
}

export function Header({ onRefresh, isRefreshing }: HeaderProps) {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="h-14 px-6 bg-white border-b border-slate-200 flex items-center justify-between sticky top-0 z-10 select-none">
      {/* Search Input */}
      <div className="relative w-80 md:w-96">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search restaurants, orders, customers..."
          className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#ff334b] focus:bg-white transition-all"
        />
      </div>

      {/* Right side: Notifications & Owner Profile */}
      <div className="flex items-center gap-4">
        {/* Refresh button */}
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          title="Refresh Data"
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <RotateCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#ff334b]' : ''}`} />
        </button>

        {/* Notifications Icon with Red Badge */}
        <div className="relative cursor-pointer p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute 1 top-1 right-1 w-3.5 h-3.5 bg-[#ff334b] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
            1
          </span>
        </div>

        {/* Owner Profile matching Screenshot */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <div className="w-7 h-7 rounded-full bg-[#ff334b] text-white flex items-center justify-center text-xs font-bold shadow-xs">
            {user?.name ? user.name.charAt(0) : 'O'}
          </div>
          <div className="text-left leading-tight hidden sm:block">
            <p className="text-xs font-bold text-slate-800">{user?.name || 'Owner'}</p>
            <p className="text-[10px] text-slate-500 font-medium">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
