'use client';

import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Sparkles, Check, AlertCircle } from 'lucide-react';

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  presetCategory?: 'banner' | 'category' | 'cuisine' | 'restaurant' | 'offer';
  required?: boolean;
}

const PRESETS: Record<string, Array<{ label: string; url: string }>> = {
  banner: [
    {
      label: 'Biryani Special',
      url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
    },
    {
      label: 'Artisan Burger & Fries',
      url: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80',
    },
    {
      label: 'Woodfired Pizza Feast',
      url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
    },
    {
      label: 'Indian Thali Delicacy',
      url: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  category: [
    {
      label: 'Biryani',
      url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80',
    },
    {
      label: 'Pizza',
      url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
    },
    {
      label: 'Burgers',
      url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80',
    },
    {
      label: 'North Indian',
      url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80',
    },
    {
      label: 'South Indian',
      url: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&q=80',
    },
    {
      label: 'Chinese',
      url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=400&q=80',
    },
    {
      label: 'Desserts',
      url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=400&q=80',
    },
    {
      label: 'Beverages',
      url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=400&q=80',
    },
  ],
  cuisine: [
    {
      label: 'Hyderabadi',
      url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    },
    {
      label: 'Italian',
      url: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80',
    },
    {
      label: 'Pan-Asian',
      url: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80',
    },
    {
      label: 'Mughlai',
      url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    },
  ],
  restaurant: [
    {
      label: 'Fine Dining Kitchen',
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    },
    {
      label: 'Bistro & Grill',
      url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
    },
  ],
  offer: [
    {
      label: 'Flat 50% Off Banner',
      url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    },
    {
      label: 'Combo Saver Offer',
      url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    },
  ],
};

export function ImageUploader({
  label,
  value,
  onChange,
  presetCategory = 'banner',
  required = false,
}: ImageUploaderProps) {
  const [activeMode, setActiveMode] = useState<'url' | 'upload' | 'preset'>('url');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setErrorMessage('Image exceeds maximum allowed size of 5 MB');
      return;
    }

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
    if (!validTypes.includes(file.type)) {
      setErrorMessage('Unsupported file format. Please use JPG, PNG, WEBP, or SVG.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read image file');
    };
    reader.readAsDataURL(file);
  };

  const presets = PRESETS[presetCategory] || PRESETS.banner;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-700">
          {label} {required && <span className="text-[#FF294B]">*</span>}
        </label>
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-md">
          <button
            type="button"
            onClick={() => setActiveMode('url')}
            className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
              activeMode === 'url' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            URL
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('upload')}
            className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
              activeMode === 'upload' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Upload
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('preset')}
            className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
              activeMode === 'preset' ? 'bg-white text-[#FF294B] shadow-2xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Presets
          </button>
        </div>
      </div>

      {activeMode === 'url' && (
        <div className="relative">
          <input
            type="url"
            value={value}
            onChange={(e) => {
              setErrorMessage(null);
              onChange(e.target.value);
            }}
            placeholder="https://example.com/image.jpg"
            className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] focus:ring-1 focus:ring-[#FF294B] bg-white text-slate-800"
          />
        </div>
      )}

      {activeMode === 'upload' && (
        <div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex items-center justify-center gap-2 p-4 rounded-lg border border-dashed border-slate-300 hover:border-[#FF294B] hover:bg-rose-50/20 text-slate-600 transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-semibold">Choose image file (Max 5MB • JPG, PNG, WEBP, SVG)</span>
          </button>
        </div>
      )}

      {activeMode === 'preset' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          {presets.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                onChange(p.url);
                setErrorMessage(null);
              }}
              className={`p-1.5 rounded-lg border text-left flex items-center gap-2 transition-all cursor-pointer ${
                value === p.url
                  ? 'border-[#FF294B] bg-rose-50/40 ring-1 ring-[#FF294B]'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <img src={p.url} alt={p.label} className="w-8 h-8 rounded object-cover shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-slate-800 truncate">{p.label}</p>
                <span className="text-[9px] text-slate-400">HD Asset</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {errorMessage && (
        <div className="flex items-center gap-1.5 text-xs text-rose-600 pt-0.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Visual Preview */}
      {value && (
        <div className="relative mt-2 rounded-lg overflow-hidden border border-slate-200 bg-slate-50 group aspect-video max-h-36">
          <img
            src={value}
            alt="Preview"
            className="w-full h-full object-cover"
            onError={() => setErrorMessage('Failed to load image preview from provided URL')}
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-1.5 right-1.5 p-1 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white transition-opacity cursor-pointer shadow-sm"
            title="Remove image"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="absolute bottom-1.5 left-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-medium backdrop-blur-xs flex items-center gap-1">
            <Check className="w-3 h-3 text-emerald-400" />
            <span>Image verified</span>
          </div>
        </div>
      )}
    </div>
  );
}
