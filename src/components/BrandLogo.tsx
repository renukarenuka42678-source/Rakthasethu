import React from 'react';
import { useTheme } from '../context/ThemeContext';

interface BrandLogoProps {
  size?: number;
  variant?: 'mark' | 'wordmark';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 44, variant = 'mark' }) => {
  const { tokens } = useTheme();
  const isWordmark = variant === 'wordmark';
  const height = Math.round(size * (isWordmark ? 468 / 544 : 322 / 366));

  return (
    <img
      src={`${import.meta.env.BASE_URL}${isWordmark ? 'rakthasethu-logo.png' : 'rakthasethu-mark.png'}`}
      alt={isWordmark ? 'Rakthasethu — The Blood Bridge' : 'Rakthasethu'}
      width={size}
      height={height}
      draggable={false}
      className="shrink-0 object-contain"
      style={{
        width: isWordmark ? `min(${size}px, 82vw)` : size,
        height: isWordmark ? 'auto' : height,
        filter: `drop-shadow(0 0 16px color-mix(in srgb, ${tokens.accentCoral} 32%, transparent))`,
      }}
    />
  );
};
