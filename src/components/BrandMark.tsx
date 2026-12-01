import React from 'react';

interface BrandMarkProps {
  className?: string;
  size?: 'header' | 'footer';
  accentColor?: string;
}

/**
 * Official YadaLearn logo retrieved directly from the YadaLearn repository (`/public/yadalearn-logo.png`).
 * Placed unboxed on the page exactly like the reference brand mark, transitioning smoothly in color with scroll sections.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  size = 'header',
  accentColor = '#2668fd',
}) => {
  if (size === 'footer') {
    return (
      <div className={`select-none flex items-center gap-[1.125rem] lg:gap-[1.75rem] ${className}`}>
        <img
          src="/yadalearn-logo.png"
          alt="YadaLearn official emblem"
          className="w-[4.25rem] h-[4.25rem] sm:w-[5.25rem] sm:h-[5.25rem] lg:w-[7.5rem] lg:h-[7.5rem] object-contain shrink-0 rounded-full"
        />
        <span
          className="font-extrabold tracking-[-0.03em] leading-none"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(2.5rem, 6.4vw, 6.2rem)',
            color: accentColor,
          }}
        >
          YadaLearn
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-[0.625rem] select-none ${className}`}>
      <img
        src="/yadalearn-logo.png"
        alt="YadaLearn official emblem"
        className="w-auto h-[1.9375rem] lg:h-[2.625rem] object-contain shrink-0 rounded-full"
      />
      <span
        className="text-[1.35rem] lg:text-[1.75rem] font-extrabold tracking-[-0.03em] leading-none whitespace-nowrap transition-colors duration-500"
        style={{
          fontFamily: 'var(--font-sans)',
          color: accentColor,
        }}
      >
        YadaLearn
      </span>
    </div>
  );
};
