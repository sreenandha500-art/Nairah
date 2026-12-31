import { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ProductImage({
  src,
  alt,
  fallbackTitle,
  className = 'h-full w-full object-cover',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-[#F3EEE5] p-6 text-center text-[#5C554D]"
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#4A5D4E]"
        >
          <path
            d="M11 8h10M12 8v3.5c0 .9-.4 1.8-1 2.4l-1.3 1.4A4 4 0 0 0 8.5 18v7a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-7a4 4 0 0 0-1.2-2.7L21 13.9a3.4 3.4 0 0 1-1-2.4V8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 19h14"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-display text-sm text-[#1E1B18]">{fallbackTitle}</span>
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
      loading="lazy"
    />
  );
}
