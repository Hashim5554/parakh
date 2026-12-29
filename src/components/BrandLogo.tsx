import React from 'react';
import { PARAKH_LOGO_PATH } from '../data/parakhData';

interface BrandLogoProps {
  variant?: 'header' | 'full';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header' }) => {
  if (variant === 'full') {
    return (
      <div className="inline-flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl border border-[var(--line)] bg-white p-1">
        <img
          src={PARAKH_LOGO_PATH}
          alt="PARAKH"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
      <span
        className="inline-block h-7 w-7 shrink-0 overflow-hidden rounded-md bg-white"
        aria-hidden="true"
      >
        <img
          src={PARAKH_LOGO_PATH}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="text-[16px] font-bold tracking-[-0.02em] text-[var(--ink)]">
        PARAK<span className="text-[var(--accent)]">H</span>
      </span>
    </span>
  );
};
