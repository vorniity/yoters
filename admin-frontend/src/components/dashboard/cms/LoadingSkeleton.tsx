'use client';

import React from 'react';

export function LoadingSkeleton({
  rows = 4,
  type = 'table',
}: {
  rows?: number;
  type?: 'table' | 'cards' | 'metrics';
}) {
  if (type === 'metrics') {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 animate-pulse">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
            <div className="h-3 w-16 bg-slate-200 rounded"></div>
            <div className="h-6 w-12 bg-slate-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'cards') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
        {[...Array(rows)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="h-32 bg-slate-200 rounded-lg"></div>
            <div className="h-4 w-3/4 bg-slate-200 rounded"></div>
            <div className="h-3 w-1/2 bg-slate-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 animate-pulse">
      <div className="h-5 bg-slate-200 rounded w-1/4 mb-4"></div>
      {[...Array(rows)].map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <div className="h-10 w-10 bg-slate-200 rounded-lg shrink-0"></div>
          <div className="flex-1 space-y-1.5">
            <div className="h-3.5 bg-slate-200 rounded w-1/3"></div>
            <div className="h-2.5 bg-slate-200 rounded w-1/4"></div>
          </div>
          <div className="h-6 w-16 bg-slate-200 rounded"></div>
        </div>
      ))}
    </div>
  );
}
