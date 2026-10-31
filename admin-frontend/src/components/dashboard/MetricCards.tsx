'use client';

import React from 'react';
import {
  DollarSign,
  Users,
  Activity,
  Database,
  ArrowUpRight,
  TrendingUp,
  ShoppingBag,
} from 'lucide-react';

interface MetricCardsProps {
  kpis?: {
    totalUsers: number;
    activeSessionsNow: number;
    monthlyGrossRevenue: number;
    systemHealthScore: number;
    dbLatencyMs: number;
    uptimeSeconds: number;
  };
}

export function MetricCards({ kpis }: MetricCardsProps) {
  const cards = [
    {
      title: 'Platform Gross Volume',
      value: `$${(kpis?.monthlyGrossRevenue || 84920).toLocaleString()}`,
      trend: '+14.2%',
      trendLabel: 'vs last 30d',
      trendPositive: true,
      icon: DollarSign,
      iconBg: 'bg-[#ff385c]/15 text-[#ff385c]',
      borderGlow: 'hover:border-[#ff385c]/50',
    },
    {
      title: 'Active Registered Users',
      value: (kpis?.totalUsers || 1285).toLocaleString(),
      trend: '+8.4%',
      trendLabel: 'this week',
      trendPositive: true,
      icon: Users,
      iconBg: 'bg-rose-500/15 text-rose-400',
      borderGlow: 'hover:border-rose-500/40',
    },
    {
      title: 'Live Queue & Sessions',
      value: `${(kpis?.activeSessionsNow || 342).toLocaleString()} active`,
      trend: '1,980 req/m',
      trendLabel: 'order velocity',
      trendPositive: true,
      icon: Activity,
      iconBg: 'bg-emerald-500/15 text-emerald-400',
      borderGlow: 'hover:border-emerald-500/40',
    },
    {
      title: 'PostgreSQL DB Latency',
      value: `${kpis?.dbLatencyMs ?? 14} ms`,
      trend: 'Pg 18 Connected',
      trendLabel: 'yoters DB',
      trendPositive: true,
      icon: Database,
      iconBg: 'bg-[#ff385c]/15 text-[#ff758f]',
      borderGlow: 'hover:border-[#ff385c]/40',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;

        return (
          <div
            key={idx}
            className={`glass-card glass-card-hover rounded-2xl p-5 border border-white/5 relative overflow-hidden group ${card.borderGlow}`}
          >
            {/* Top row */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400">{card.title}</span>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.iconBg} transition-transform group-hover:scale-110 shadow-sm`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            {/* Value */}
            <div className="text-2xl font-extrabold tracking-tight text-white mb-2 font-sans">
              {card.value}
            </div>

            {/* Trend info */}
            <div className="flex items-center gap-1.5 text-xs">
              <span className="inline-flex items-center gap-0.5 font-bold text-emerald-400">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {card.trend}
              </span>
              <span className="text-slate-400 font-mono text-[11px]">{card.trendLabel}</span>
            </div>

            {/* Bottom accent glow bar */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ff385c]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        );
      })}
    </div>
  );
}
