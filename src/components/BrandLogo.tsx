import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: number;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-9 h-9', size = 36 }) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_0_12px_rgba(6,182,212,0.6)]"
      >
        <defs>
          <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <radialGradient id="lightBeam" cx="50%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#00F2FE" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#0891B2" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0891B2" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Light Beam Halo */}
        <circle cx="24" cy="22" r="20" fill="url(#lightBeam)" />

        {/* Outer Shield / Pin Contour */}
        <path
          d="M24 4C14.0589 4 6 12.0589 6 22C6 32.5 24 44 24 44C24 44 42 32.5 42 22C42 12.0589 33.9411 4 24 4Z"
          stroke="url(#glowGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-90"
        />

        {/* S-curved Illuminated Walking Path */}
        <path
          d="M17 32C19 28 22 26 24 24C26 22 29 20 31 16"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Light Beam / Lantern Center */}
        <circle cx="24" cy="18" r="4.5" fill="#00F2FE" />
        <circle cx="24" cy="18" r="2" fill="#FFFFFF" />

        {/* Radiating Light Beams */}
        <path d="M24 10V8" stroke="#00F2FE" strokeWidth="2" strokeLinecap="round" />
        <path d="M30 13L32 11" stroke="#00F2FE" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 13L16 11" stroke="#00F2FE" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
};

