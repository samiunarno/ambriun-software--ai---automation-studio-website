import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export function BrandMark({
  variant = 'light',
  compact = false,
  className = '',
}: BrandMarkProps) {
  const isDark = variant === 'dark';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="bbl-mark-grad" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FD7705" />
            <stop offset="55%" stopColor="#FC5200" />
            <stop offset="100%" stopColor="#E64601" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="28" height="28" rx="7" fill="url(#bbl-mark-grad)" />
        <path
          d="M10.5 9.5H17.2C19.6 9.5 21.2 10.9 21.2 13C21.2 14.3 20.5 15.3 19.3 15.8C20.9 16.3 21.9 17.5 21.9 19.2C21.9 21.5 20.1 22.8 17.4 22.8H10.5V9.5ZM13.6 14.8H16.6C17.6 14.8 18.2 14.3 18.2 13.4C18.2 12.6 17.6 12.1 16.6 12.1H13.6V14.8ZM13.6 20.2H17C18.1 20.2 18.7 19.6 18.7 18.7C18.7 17.8 18.1 17.2 17 17.2H13.6V20.2Z"
          fill="#FFFFFF"
        />
      </svg>
      {!compact && (
        <span
          className={`font-display text-[17px] tracking-[-0.03em] leading-none whitespace-nowrap ${
            isDark ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          <span className="font-medium">backbenchers</span>
          <span className="font-bold text-[#FC5200]">Lab</span>
        </span>
      )}
    </span>
  );
}
