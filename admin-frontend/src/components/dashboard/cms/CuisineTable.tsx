'use client';

import React from 'react';
import {
  ChevronUp,
  ChevronDown,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  Soup,
} from 'lucide-react';

export interface CuisineItem {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
  description?: string | null;
  displayOrder: number;
  isActive: boolean;
  isPublished: boolean;
  createdAt: string;
}

interface CuisineTableProps {
  cuisines: CuisineItem[];
  onEdit: (cuisine: CuisineItem) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
}

export function CuisineTable({
  cuisines,
  onEdit,
  onDelete,
  onToggleStatus,
  onMoveUp,
  onMoveDown,
}: CuisineTableProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/60 text-slate-500 font-bold uppercase tracking-wider">
              <th className="py-3 px-3 w-16 text-center">Order</th>
              <th className="py-3 px-4">Image</th>
              <th className="py-3 px-4">Cuisine Name</th>
              <th className="py-3 px-4">Description</th>
              <th className="py-3 px-4 text-center">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {cuisines.map((c, idx) => (
              <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                <td className="py-2.5 px-3 text-center">
                  <div className="flex items-center justify-center gap-0.5">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => onMoveUp(idx)}
                      className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-20 cursor-pointer"
                      title="Move up"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === cuisines.length - 1}
                      onClick={() => onMoveDown(idx)}
                      className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-20 cursor-pointer"
                      title="Move down"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                  </div>
                </td>

                <td className="py-2.5 px-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
                    {c.imageUrl ? (
                      <img src={c.imageUrl} alt={c.name} className="w-full h-full object-cover" />
                    ) : (
                      <Soup className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </td>

                <td className="py-2.5 px-4">
                  <div className="font-bold text-slate-900">{c.name}</div>
                  <div className="font-mono text-slate-400 text-[10px]">{c.slug}</div>
                </td>

                <td className="py-2.5 px-4 text-slate-500 max-w-xs truncate">
                  {c.description || '—'}
                </td>

                <td className="py-2.5 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => onToggleStatus(c.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                      c.isActive
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                        : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {c.isActive ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                    <span>{c.isActive ? 'Active' : 'Disabled'}</span>
                  </button>
                </td>

                <td className="py-2.5 px-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit(c)}
                      className="p-1.5 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 bg-white transition-colors cursor-pointer"
                      title="Edit Cuisine"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(c.id)}
                      className="p-1.5 rounded-lg border border-slate-200 hover:border-rose-300 text-slate-600 hover:text-rose-600 bg-white transition-colors cursor-pointer"
                      title="Delete Cuisine"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
