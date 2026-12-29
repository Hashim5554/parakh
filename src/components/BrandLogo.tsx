import React from 'react';
import { PARAKH_LOGO_PATH } from '../data/parakhData';

interface BrandLogoProps {
  variant?: 'header' | 'full';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header' }) => {
  if (variant === 'full') {
    return (
      <div className="inline-flex h-28 w-28 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white p-1 shadow-sm">
        <img
          src={PARAKH_LOGO_PATH}
          alt="PARAKH — See It Work Before You Pay"
          referrerPolicy="no-referrer"
          className="h-full w-full scale-[1.35] object-contain"
        />
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className="relative inline-block h-[34px] w-[42px] shrink-0 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-white"
        aria-hidden="true"
      >
        <img
          src={PARAKH_LOGO_PATH}
          alt=""
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute max-w-none"
          style={{
            width: '100px',
            height: '100px',
            left: '-29px',
            top: '-24px',
          }}
        />
      </span>
      <span className="text-[19px] font-bold tracking-[-0.03em] text-[var(--text-primary)]">
        PARAK<span className="text-[var(--accent-action)]">H</span>
      </span>
    </span>
  );
};
