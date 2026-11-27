import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
  sizes?: string;
  zoomOnGroupHover?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className = '',
  containerClassName = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 720px',
  zoomOnGroupHover = false,
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(priority);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#E6E4DD] ${containerClassName}`.trim()}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${zoomOnGroupHover ? 'media-zoom' : ''} ${className}`.trim()}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[#234232]/10 p-6 text-center text-[#4B524E]"
        >
          <span className="font-display text-xl text-[#181A19]">Layis Landscaping</span>
          <span className="mt-1 max-w-xs text-xs leading-relaxed text-[#4B524E]">{alt}</span>
        </div>
      )}
    </div>
  );
}
