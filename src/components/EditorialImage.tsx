import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle = 'Highlooks · DHA Phase 1',
  className = '',
  imgClassName = '',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-[#0F0F11] via-[#1C1814] to-[#D4AF7A]/35 flex flex-col justify-end p-6 ${className}`}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 75% 25%, rgba(212, 175, 122, 0.28), transparent 55%)',
          }}
        />
        <div className="relative z-10 border-t border-[#D4AF7A]/30 pt-4">
          <p className="text-xs tracking-[0.16em] text-[#D4AF7A]">{fallbackSubtitle}</p>
          <p className="font-display text-2xl text-[#F6F3EE] mt-1">{fallbackTitle}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#16161A] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`object-cover w-full h-full transition-transform duration-500 ease-out ${imgClassName}`}
      />
    </div>
  );
}
