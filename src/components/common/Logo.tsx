import React from 'react';

export const Logo: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#18253A] text-[#D4A85C] ring-1 ring-[#B58A45]/40 shadow-sm dark:bg-[#192332]">
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="#B58A45" strokeWidth="1.2" strokeDasharray="2 1.5" />
          <path
            d="M16 6.5C17.2 10.5 20.5 13.8 24.5 15C20.5 16.2 17.2 19.5 16 23.5C14.8 19.5 11.5 16.2 7.5 15C11.5 13.8 14.8 10.5 16 6.5Z"
            fill="#B58A45"
            fillOpacity="0.28"
            stroke="#D4A85C"
            strokeWidth="1.3"
          />
          <circle cx="16" cy="15" r="1.6" fill="#FAF7F0" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-serif-display text-xl font-semibold tracking-wide text-[#18253A] dark:text-[#FAF7F0]">
            Gita<span className="text-[#B58A45]">Verse</span>
          </span>
          <span className="text-[10px] tracking-[0.18em] uppercase text-[#665E52] dark:text-[#A9B4C4]">
            श्रीमद्भगवद्गीता
          </span>
        </span>
      )}
    </span>
  );
};
