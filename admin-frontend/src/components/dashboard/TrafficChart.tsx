'use client';

import React, { useState } from 'react';
import { Activity, BarChart2, TrendingUp, Utensils } from 'lucide-react';

interface ActivityPoint {
  time: string;
  requests: number;
  active: number;
}

interface TrafficChartProps {
  data?: ActivityPoint[];
}

export function TrafficChart({ data }: TrafficChartProps) {
  const [activeTab, setActiveTab] = useState<'24h' | '7d' | '30d'>('24h');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const defaultData: ActivityPoint[] = [
    { time: '00:00', requests: 420, active: 110 },
    { time: '04:00', requests: 280, active: 65 },
    { time: '08:00', requests: 950, active: 310 },
    { time: '12:00', requests: 1820, active: 580 },
    { time: '16:00', requests: 2310, active: 740 },
    { time: '20:00', requests: 1650, active: 490 },
    { time: 'Now', requests: 1980, active: 520 },
  ];

  const chartData = data && data.length > 0 ? data : defaultData;
  const maxReq = Math.max(...chartData.map((d) => d.requests), 2500);

  return (
    <div className="glass-card rounded-2xl p-6 border border-white/5 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-bold text-white tracking-tight">
              Order Volume & Queue Velocity
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#ff385c]/10 text-[#ff758f] border border-[#ff385c]/25">
              Live Edge Dispatches
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Real-time queue requests and table dispatches across Yoters food outlets.
          </p>
        </div>

        {/* Range Selector */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
          {(['24h', '7d', '30d'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#ff385c] text-white shadow-sm shadow-[#ff385c]/25'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Smooth Area Chart in Yoters Crimson */}
      <div className="h-56 w-full relative">
        <svg
          viewBox="0 0 700 200"
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="yotersAreaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff385c" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#ff385c" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="yotersLineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ff758f" />
              <stop offset="50%" stopColor="#ff385c" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>

          {/* Grid horizontal lines */}
          {[0, 50, 100, 150].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="700"
              y2={y}
              stroke="rgba(255,255,255,0.05)"
              strokeDasharray="4 4"
            />
          ))}

          {/* Area fill path */}
          {(() => {
            const step = 700 / (chartData.length - 1);
            const points = chartData.map((d, i) => {
              const x = i * step;
              const y = 180 - (d.requests / maxReq) * 160;
              return `${x},${y}`;
            });
            const dArea = `M0,180 L${points.join(' L')} L700,180 Z`;
            const dLine = `M${points.join(' L')}`;

            return (
              <>
                <path d={dArea} fill="url(#yotersAreaGradient)" />
                <path
                  d={dLine}
                  fill="none"
                  stroke="url(#yotersLineGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            );
          })()}

          {/* Interactive Data Points */}
          {chartData.map((d, i) => {
            const step = 700 / (chartData.length - 1);
            const x = i * step;
            const y = 180 - (d.requests / maxReq) * 160;
            const isHovered = hoveredIdx === i;

            return (
              <g key={i} className="cursor-pointer" onMouseEnter={() => setHoveredIdx(i)} onMouseLeave={() => setHoveredIdx(null)}>
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 6 : 4}
                  fill={isHovered ? '#ffffff' : '#ff385c'}
                  stroke="#ff385c"
                  strokeWidth={isHovered ? '3' : '2'}
                  className="transition-all duration-200"
                />
              </g>
            );
          })}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredIdx !== null && (
          <div
            className="absolute top-4 glass-card px-3 py-1.5 rounded-xl border border-[#ff385c]/40 text-xs shadow-xl pointer-events-none transition-all"
            style={{
              left: `${(hoveredIdx / (chartData.length - 1)) * 90}%`,
            }}
          >
            <p className="font-bold text-white">
              {chartData[hoveredIdx].requests.toLocaleString()} orders/hr
            </p>
            <p className="text-[11px] text-slate-400">
              {chartData[hoveredIdx].time} • {chartData[hoveredIdx].active} active diners
            </p>
          </div>
        )}
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between items-center text-[11px] font-mono text-slate-400 mt-2 px-1">
        {chartData.map((d, i) => (
          <span key={i}>{d.time}</span>
        ))}
      </div>
    </div>
  );
}
