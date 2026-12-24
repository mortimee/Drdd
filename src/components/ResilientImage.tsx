import { useState } from 'react';
import { Sun } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-amber-50/60 to-slate-200 px-6 py-10 text-center text-slate-700 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-amber-700 shadow-xs">
          <Sun className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-display text-base font-semibold text-slate-900">
          {fallbackTitle}
        </p>
        <p className="mt-1 text-xs text-slate-500">Kitale, Kenya</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
