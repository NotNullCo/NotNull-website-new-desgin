import React, { useId } from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  textSize?: string;
}

const Logo: React.FC<LogoProps> = ({
  className = 'w-10 h-10',
  showText = false,
  textSize = 'text-xl',
}) => {
  const gradId = useId();

  return (
    <div className="inline-flex items-center gap-3 group">
      <svg
        viewBox="0 0 160 280"
        aria-hidden="true"
        className={`${className} transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b8860b" />
            <stop offset="25%" stopColor="#f6e05e" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="75%" stopColor="#f6e05e" />
            <stop offset="100%" stopColor="#b8860b" />
          </linearGradient>
        </defs>

        <path
          d="M 115,20 L 45,90 L 115,160 L 45,230"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="miter"
        />

        <rect
          x="70"
          y="250"
          width="20"
          height="20"
          fill={`url(#${gradId})`}
          transform="rotate(45 80 260)"
        />

        <path
          d="M 115,20 L 45,90 L 115,160 L 45,230"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeOpacity="0.2"
          transform="translate(-3, 0)"
        />
      </svg>

      {showText && (
        <span
          dir="ltr"
          className={`font-serif-lux font-bold ${textSize} text-white uppercase tracking-[0.18em] group-hover:text-[#d4af37] transition-colors duration-300`}
        >
          Not Null
        </span>
      )}
    </div>
  );
};

export default Logo;
