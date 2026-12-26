import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackAspectClass?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackAspectClass = 'aspect-[16/9]',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full ${fallbackAspectClass} bg-surface-container-high border border-outline-variant rounded-sm flex flex-col items-center justify-center gap-3 p-6 text-center text-on-surface-variant`}
      >
        <ImageOff className="w-7 h-7 text-outline" aria-hidden="true" />
        <span className="font-body text-body-sm text-on-surface-variant max-w-xs">
          {fallbackLabel || alt}
        </span>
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
