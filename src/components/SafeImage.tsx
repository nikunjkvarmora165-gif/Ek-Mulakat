import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#e8dfd2] via-[#f2ece2] to-[#e2d7c8] text-[#595148] px-6 text-center ${className}`}
      >
        <Coffee className="h-8 w-8 text-[#9f6249] mb-3" strokeWidth={1.5} />
        <p className="font-serif text-lg text-[#211c17]">
          {fallbackLabel || 'Mulakate'}
        </p>
        <p className="text-xs text-[#6d645b] mt-1 max-w-[220px]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
