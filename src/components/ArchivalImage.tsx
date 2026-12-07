import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  caption?: string;
  archiveNumber?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
}

export function ArchivalImage({
  src,
  alt,
  caption,
  archiveNumber,
  aspectClass = 'aspect-[3/4]',
  className = '',
  imgClassName = '',
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden border border-[#B5A791] bg-[#DFD4BF] p-1.5 sm:p-2 ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover archival-photo ${imgClassName}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#DDD0B8] px-4 text-center text-[#3F3530]">
            <ImageOff className="mb-2 h-6 w-6 text-[#5B1214]" aria-hidden="true" />
            <p className="font-serif text-sm font-semibold text-[#1C1613]">{alt}</p>
            {archiveNumber && (
              <p className="mt-1 font-mono text-xs text-[#685B52]">{archiveNumber}</p>
            )}
          </div>
        )}
      </div>
      {(caption || archiveNumber) && (
        <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs leading-snug text-[#4E423B]">
          {caption && <span className="italic">{caption}</span>}
          {archiveNumber && (
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#5B1214] tabular-nums">
              {archiveNumber}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
