'use client';

import React from 'react';
import {
  GripVertical,
  ChevronUp,
  ChevronDown,
  Eye,
  EyeOff,
  Edit3,
  Trash2,
  Monitor,
  Smartphone,
  Laptop,
  Layers,
} from 'lucide-react';

export interface HomepageSectionItem {
  id: string;
  sectionId: string;
  title: string;
  sectionType: string;
  description?: string | null;
  displayOrder: number;
  isVisible: boolean;
  layoutStyle: string;
  deviceVisibility: string;
  config?: string | null;
}

interface DraggableSectionProps {
  section: HomepageSectionItem;
  index: number;
  total: number;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
  onToggleVisibility: (id: string) => void;
  onEdit: (section: HomepageSectionItem) => void;
  onDelete: (id: string) => void;
}

export function DraggableSection({
  section,
  index,
  total,
  onMoveUp,
  onMoveDown,
  onToggleVisibility,
  onEdit,
  onDelete,
}: DraggableSectionProps) {
  const layoutStyleLabels: Record<string, string> = {
    HORIZONTAL_SCROLL: 'Horizontal Scroll',
    GRID: 'Standard Grid',
    TWO_ROW_GRID: 'Two-Row Grid',
    CAROUSEL: 'Rotating Carousel',
    BANNER: 'Full-Width Banner',
  };

  const deviceIcons: Record<string, React.ReactNode> = {
    ALL: (
      <span className="flex items-center gap-1 text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
        <Laptop className="w-2.5 h-2.5" />
        <span>All Devices</span>
      </span>
    ),
    DESKTOP_ONLY: (
      <span className="flex items-center gap-1 text-[10px] text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">
        <Monitor className="w-2.5 h-2.5" />
        <span>Desktop Only</span>
      </span>
    ),
    MOBILE_ONLY: (
      <span className="flex items-center gap-1 text-[10px] text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">
        <Smartphone className="w-2.5 h-2.5" />
        <span>Mobile Only</span>
      </span>
    ),
  };

  return (
    <div
      className={`rounded-xl border transition-all p-3.5 shadow-2xs ${
        section.isVisible
          ? 'bg-white border-slate-200/90 hover:border-slate-300'
          : 'bg-slate-50/70 border-slate-200 opacity-60'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        {/* Left: Drag Handle, Ordering & Index */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex flex-col gap-0.5">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => onMoveUp(index)}
              className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-20 cursor-pointer"
              title="Move Up"
            >
              <ChevronUp className="w-3 h-3" />
            </button>
            <button
              type="button"
              disabled={index === total - 1}
              onClick={() => onMoveDown(index)}
              className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-20 cursor-pointer"
              title="Move Down"
            >
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>

          <span className="w-6 h-6 rounded-lg bg-slate-900 text-white text-[11px] font-extrabold flex items-center justify-center">
            {index + 1}
          </span>
        </div>

        {/* Center: Title & Config Badges */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-xs font-bold text-slate-900 truncate">{section.title}</h4>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 font-semibold shrink-0">
              {section.sectionType}
            </span>
          </div>

          {section.description && (
            <p className="text-[10px] text-slate-500 truncate mt-0.5">{section.description}</p>
          )}

          <div className="flex flex-wrap items-center gap-2 mt-1.5">
            <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
              Layout: {layoutStyleLabels[section.layoutStyle] || section.layoutStyle}
            </span>
            {deviceIcons[section.deviceVisibility] || deviceIcons.ALL}
          </div>
        </div>

        {/* Right: Quick Visibility Toggle & Actions */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onToggleVisibility(section.id)}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              section.isVisible
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                : 'bg-slate-100 border-slate-200 text-slate-400 hover:bg-slate-200'
            }`}
            title={section.isVisible ? 'Hide Section' : 'Show Section'}
          >
            {section.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => onEdit(section)}
            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
            title="Edit Section Configuration"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onDelete(section.id)}
            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-rose-600 hover:border-rose-300 transition-colors cursor-pointer"
            title="Remove Section"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
