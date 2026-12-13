import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Steele & Jones Atelier',
  loading = 'lazy',
  fetchPriority = 'auto',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFECE5] via-[#E5DFD3] to-[#D8CFC0] dark:from-[#26211D] dark:via-[#1F1B18] dark:to-[#181512] text-[#4A3525] dark:text-[#D4C3A3] p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-8 h-8 mb-3 text-[#9E5834] dark:text-[#C97A50] stroke-[1.5]" aria-hidden="true" />
        <span className="font-serif text-base tracking-wide text-[#1C1B1A] dark:text-[#F2EFE9] text-center">
          {fallbackTitle}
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
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
    />
  );
};
