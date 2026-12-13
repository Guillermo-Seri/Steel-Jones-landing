import React from 'react';
import crestLogoImg from '../assets/images/steele_jones_crest_final_1797039393422.jpg';

interface BrandLogoProps {
  variant?: 'auto' | 'on-dark' | 'watermark';
  sizeClass?: string;
  decorative?: boolean;
  alt?: string;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'auto',
  sizeClass = 'w-10 h-10',
  decorative = true,
  alt = 'Steele & Jones — Rosario · Buenos Aires, Argentina',
  className = '',
}) => {
  if (variant === 'watermark') {
    return (
      <div
        aria-hidden="true"
        className={`relative rounded-full select-none pointer-events-none shrink-0 mix-blend-multiply opacity-[0.075] dark:mix-blend-screen dark:opacity-[0.10] ${sizeClass} ${className}`}
      >
        <img
          src={crestLogoImg}
          alt=""
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-full object-contain rounded-full contrast-125 dark:invert dark:contrast-125"
        />
        <span className="dark:hidden absolute inset-0 rounded-full bg-[#4A3525] mix-blend-screen" />
        <span className="hidden dark:block absolute inset-0 rounded-full bg-[#D4C3A3] mix-blend-multiply" />
      </div>
    );
  }

  const blendClasses =
    variant === 'on-dark'
      ? 'invert contrast-150 mix-blend-screen opacity-95'
      : 'mix-blend-multiply contrast-125 dark:invert dark:contrast-150 dark:mix-blend-screen';

  return (
    <img
      src={crestLogoImg}
      alt={decorative ? '' : alt}
      aria-hidden={decorative ? true : undefined}
      referrerPolicy="no-referrer"
      draggable={false}
      className={`${sizeClass} rounded-full object-contain shrink-0 select-none ${blendClasses} ${className}`}
    />
  );
};

interface BrandWordmarkProps {
  variant?: 'auto' | 'on-dark';
  className?: string;
}

export const BrandWordmark: React.FC<BrandWordmarkProps> = ({
  variant = 'auto',
  className = '',
}) => {
  const colorClasses =
    variant === 'on-dark'
      ? 'text-[#F7F5F0]'
      : 'text-[#1C1B1A] dark:text-[#F2EFE9]';

  return (
    <span
      className={`font-brand font-bold uppercase leading-none tracking-[0.06em] whitespace-nowrap shrink-0 select-none ${colorClasses} ${className}`}
    >
      STEELE &amp; JONES
    </span>
  );
};

