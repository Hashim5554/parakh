import React, { useState } from 'react';
import { PackageCheck } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  fallbackLabel = 'PARAKH Verified Hardware',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[var(--bg-surface-muted)] text-[var(--text-muted)] ${className}`}
        role="img"
        aria-label={alt}
      >
        <PackageCheck className="h-8 w-8 text-[var(--accent-verify)] opacity-80" strokeWidth={1.6} />
        <span className="px-4 text-center text-xs font-medium tracking-tight">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[var(--bg-media)] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover transition-transform duration-300 ${imgClassName}`}
      />
    </div>
  );
};
