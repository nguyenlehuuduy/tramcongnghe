import React from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  showTagline = false,
  size = 'md',
}) => {
  const dimensionClass =
    size === 'sm'
      ? 'h-10 w-10'
      : size === 'lg'
        ? 'h-14 w-14'
        : 'h-11 w-11 sm:h-12 sm:w-12';

  const pixelSize = size === 'sm' ? 40 : size === 'lg' ? 56 : 48;

  const titleColor = variant === 'dark' ? 'text-white' : 'text-[#16324F]';
  const subtitleColor = variant === 'dark' ? 'text-[#BFDFFF]' : 'text-[#4C6A87]';
  const ringStyle =
    variant === 'dark'
      ? 'ring-2 ring-[#BFDFFF]/35 shadow-md shadow-black/25'
      : 'ring-2 ring-[#BFDFFF] shadow-sm shadow-[#1F4E79]/15';

  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#16324F] ${dimensionClass} ${ringStyle}`}
      >
        <picture>
          <source srcSet={SITE_CONFIG.brand.logoWebp} type="image/webp" />
          <img
            src={SITE_CONFIG.brand.logoPng}
            alt="Biểu trưng chính thức của Trạm Hỗ Trợ Công Nghệ Số"
            width={pixelSize}
            height={pixelSize}
            className="h-full w-full object-cover"
            decoding="async"
          />
        </picture>
      </span>
      <span className="flex flex-col text-left leading-tight">
        <span
          className={`font-bold tracking-tight ${
            size === 'lg' ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
          } ${titleColor}`}
        >
          {SITE_CONFIG.brand.officialName}
        </span>
        {showTagline ? (
          <span className={`mt-0.5 text-xs font-medium ${subtitleColor}`}>
            {SITE_CONFIG.brand.mission}
          </span>
        ) : null}
      </span>
    </span>
  );
};
