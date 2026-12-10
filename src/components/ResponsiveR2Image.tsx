import { X } from 'lucide-react';
import { useEffect } from 'react';

const DEFAULT_WIDTHS = [480, 960, 1600, 2400] as const;

interface ResponsiveR2ImageProps {
  src: string;
  alt: string;
  sizes: string;
  widths?: readonly number[];
  defaultWidth?: number;
  className?: string;
  loading?: 'eager' | 'lazy';
  onClick?: () => void;
}

export function buildR2SrcSet(
  src: string,
  widths: readonly number[] = DEFAULT_WIDTHS,
): string {
  const sep = src.includes('?') ? '&' : '?';
  return widths.map((w) => `${src}${sep}w=${w} ${w}w`).join(', ');
}

export function ResponsiveR2Image({
  src,
  alt,
  sizes,
  widths = DEFAULT_WIDTHS,
  defaultWidth = 1600,
  className = '',
  loading = 'lazy',
  onClick,
}: ResponsiveR2ImageProps) {
  const sep = src.includes('?') ? '&' : '?';
  const fallbackSrc = `${src}${sep}w=${defaultWidth}`;
  const srcSet = buildR2SrcSet(src, widths);

  return (
    <img
      src={fallbackSrc}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={loading}
      decoding="async"
      onClick={onClick}
      className={className}
    />
  );
}

interface ImageLightboxProps {
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

export function ImageLightbox({ src, alt, caption, onClose }: ImageLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1320]/95 p-4 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close full-resolution view"
        className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
      >
        <X className="h-4 w-4" />
        Close
      </button>

      <img
        src={src}
        alt={alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] max-w-full rounded-lg object-contain shadow-2xl"
      />

      {caption && (
        <p className="mt-3 max-w-2xl text-center text-xs text-slate-300 sm:text-sm">
          {caption}
        </p>
      )}
    </div>
  );
}
