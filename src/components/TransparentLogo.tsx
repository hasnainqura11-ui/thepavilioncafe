import React, { useEffect, useState } from 'react';
import { CAFE_INFO } from '../data/cafeData';

interface TransparentLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  alt?: string;
}

const processedCache = new Map<string, string>();

export const TransparentLogo: React.FC<TransparentLogoProps> = ({
  variant = 'dark',
  className = 'h-12 w-auto',
  alt = 'The Pavilion Cafe Logo',
}) => {
  const cacheKey = `${CAFE_INFO.logoPath}-${variant}`;
  const [srcUrl, setSrcUrl] = useState<string>(
    () => processedCache.get(cacheKey) || CAFE_INFO.logoPath
  );
  const [isProcessed, setIsProcessed] = useState<boolean>(() =>
    processedCache.has(cacheKey)
  );

  useEffect(() => {
    const cached = processedCache.get(cacheKey);
    if (cached) {
      setSrcUrl(cached);
      setIsProcessed(true);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = CAFE_INFO.logoPath;

    img.onload = () => {
      if (cancelled) return;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 200;
        canvas.height = img.naturalHeight || 200;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxChannel = Math.max(r, g, b);
          const minChannel = Math.min(r, g, b);
          const chroma = maxChannel - minChannel;

          // Remove near-white background with smooth anti-aliased feathering
          if (r > 234 && g > 234 && b > 234 && chroma < 24) {
            data[i + 3] = 0;
          } else if (r > 205 && g > 205 && b > 205 && chroma < 22) {
            const whiteness = (r + g + b) / 3;
            const alpha = Math.max(0, Math.min(255, ((242 - whiteness) / 37) * 255));
            data[i + 3] = Math.round(alpha);
          }

          // For dark header/footer surfaces, tint dark charcoal text to warm ivory while preserving brown coffee ring
          if (variant === 'light' && data[i + 3] > 20) {
            const isNeutralDark = r < 80 && g < 80 && b < 80 && chroma < 25;
            if (isNeutralDark) {
              data[i] = 251;
              data[i + 1] = 243;
              data[i + 2] = 230;
            } else if (chroma >= 20) {
              // Warm up the golden coffee stain slightly on dark backgrounds
              data[i] = Math.min(255, Math.round(r * 1.28 + 20));
              data[i + 1] = Math.min(255, Math.round(g * 1.25 + 14));
              data[i + 2] = Math.min(255, Math.round(b * 1.15 + 8));
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const pngDataUrl = canvas.toDataURL('image/png');
        processedCache.set(cacheKey, pngDataUrl);
        if (!cancelled) {
          setSrcUrl(pngDataUrl);
          setIsProcessed(true);
        }
      } catch {
        // Fallback gracefully if canvas is tainted
      }
    };

    return () => {
      cancelled = true;
    };
  }, [cacheKey, variant]);

  return (
    <img
      src={srcUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`${className} object-contain select-none transition-opacity duration-200 ${
        !isProcessed && variant === 'dark' ? 'mix-blend-multiply' : ''
      }`}
    />
  );
};
