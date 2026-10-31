'use client';

import React from 'react';

interface YotersLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  showMascot?: boolean;
  darkTagline?: boolean;
  className?: string;
}

export function YotersLogo({
  size = 'md',
  showTagline = true,
  showMascot = true,
  darkTagline = false,
  className = '',
}: YotersLogoProps) {
  const sizeMap = {
    sm: { mascot: 28, title: 'text-base', tagline: 'text-[7.5px]', gap: 'gap-2' },
    md: { mascot: 38, title: 'text-xl', tagline: 'text-[8.5px]', gap: 'gap-2.5' },
    lg: { mascot: 52, title: 'text-3xl', tagline: 'text-[10px]', gap: 'gap-3' },
    xl: { mascot: 68, title: 'text-4xl', tagline: 'text-xs', gap: 'gap-3.5' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center ${currentSize.gap} ${className}`}>
      {/* Penguin Chef Mascot SVG */}
      {showMascot && (
        <div
          className="relative shrink-0 flex items-center justify-center"
          style={{ width: currentSize.mascot, height: currentSize.mascot }}
        >
          <svg
            viewBox="0 0 160 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-sm"
          >
            {/* Chef Hat */}
            <path
              d="M52 48 C50 36, 60 28, 70 32 C75 22, 92 22, 96 32 C104 28, 115 36, 112 48 C118 54, 114 64, 105 65 L60 65 C50 64, 46 54, 52 48 Z"
              fill="#181e28"
            />
            <rect x="56" y="62" width="52" height="6" rx="3" fill="#2c3545" />

            {/* Penguin Body (Dark Slate Charcoal) */}
            <path
              d="M50 82 C46 62, 60 52, 75 52 C88 52, 106 60, 106 82 C106 98, 118 108, 118 124 C118 142, 102 148, 80 148 C58 148, 44 140, 44 122 C44 104, 52 94, 50 82 Z"
              fill="#181e28"
            />

            {/* Penguin White Belly & Shirt Front */}
            <path
              d="M72 82 C68 94, 66 112, 72 138 C75 140, 85 140, 88 138 C94 112, 92 94, 88 82 Z"
              fill="#ffffff"
            />

            {/* Tuxedo Bowtie (Yoters Crimson Red) */}
            <path
              d="M74 86 L80 90 L74 94 Z M86 86 L80 90 L86 94 Z"
              fill="#ff334b"
            />
            <circle cx="80" cy="90" r="1.5" fill="#ffffff" />

            {/* Tuxedo Buttons */}
            <circle cx="80" cy="100" r="1.2" fill="#181e28" />
            <circle cx="80" cy="108" r="1.2" fill="#181e28" />
            <circle cx="80" cy="116" r="1.2" fill="#181e28" />

            {/* Penguin Eye */}
            <circle cx="88" cy="68" r="3" fill="#ffffff" />
            <circle cx="89" cy="68" r="1.5" fill="#181e28" />

            {/* Penguin Beak */}
            <path d="M96 68 L108 73 L96 76 Z" fill="#ff9900" />

            {/* Penguin Feet */}
            <ellipse cx="64" cy="148" rx="8" ry="4" fill="#ff9900" />
            <ellipse cx="94" cy="148" rx="8" ry="4" fill="#ff9900" />

            {/* Penguin Wing Holding the Serving Tray */}
            <path
              d="M92 96 C105 96, 122 88, 128 80 C126 84, 116 106, 92 108 Z"
              fill="#181e28"
            />

            {/* Serving Platter / Tray */}
            <rect x="105" y="77" width="45" height="4" rx="2" fill="#2c3545" />

            {/* Noodle Bowl */}
            <path
              d="M110 76 C111 64, 143 64, 144 76 Z"
              fill="#181e28"
              stroke="#2c3545"
              strokeWidth="1.5"
            />

            {/* Steaming Noodles */}
            <path
              d="M114 64 Q127 52 140 64"
              stroke="#ff334b"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M118 64 Q127 56 136 64"
              stroke="#ff334b"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M121 64 Q127 60 133 64"
              stroke="#ff334b"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Chopsticks */}
            <line x1="130" y1="50" x2="148" y2="68" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            <line x1="134" y1="48" x2="146" y2="64" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />

            {/* Steam Wisps */}
            <path
              d="M124 50 Q122 44 126 38"
              stroke="#ff334b"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.8"
            />
          </svg>
        </div>
      )}

      {/* Typography: Yoters + SKIP THE QUEUE */}
      <div className="flex flex-col select-none">
        <span
          className={`font-serif font-extrabold tracking-tight ${currentSize.title} text-[#ff334b] leading-none drop-shadow-sm`}
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          Yoters
        </span>
        {showTagline && (
          <span
            className={`font-sans font-bold tracking-[0.24em] ${
              darkTagline ? 'text-slate-700' : 'text-slate-300'
            } ${currentSize.tagline} uppercase mt-1 leading-none`}
          >
            SKIP THE QUEUE
          </span>
        )}
      </div>
    </div>
  );
}
