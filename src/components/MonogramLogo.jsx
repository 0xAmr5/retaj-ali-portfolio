import React from "react";

export const BrandMarkSvg = ({ className = "w-10 h-10" }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="raNavyGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#163A69" />
        <stop offset="100%" stopColor="#09192F" />
      </linearGradient>
    </defs>

    <rect width="80" height="80" rx="20" fill="url(#raNavyGrad)" />
    <rect
      x="5.5"
      y="5.5"
      width="69"
      height="69"
      rx="15.5"
      stroke="#93C5FD"
      strokeWidth="1.5"
      strokeOpacity="0.45"
    />

    <path
      d="M20 56V26H31.5C36.8 26 40 28.9 40 33.5C40 37.9 36.9 40.7 32 41H20"
      stroke="#FFFFFF"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <path
      d="M31.5 41L42 56"
      stroke="#93C5FD"
      strokeWidth="3.6"
      strokeLinecap="round"
    />

    <path
      d="M44 56L52.5 29L61 56"
      stroke="#FFFFFF"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <path
      d="M47 47H58"
      stroke="#93C5FD"
      strokeWidth="3"
      strokeLinecap="round"
    />

    <path
      d="M54.5 22.5H61.5V29.5"
      stroke="#93C5FD"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M51.5 32.5L61.5 22.5"
      stroke="#93C5FD"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </svg>
);

const MonogramLogo = () => {
  return (
    <div dir="ltr" className="flex items-center gap-2.5 select-none">
      <BrandMarkSvg className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 shadow-xs rounded-xl" />
      <div className="text-start leading-none">
        <div className="font-display text-sm sm:text-base font-extrabold text-[var(--text-primary)] tracking-tight">
          Retaj Ali
        </div>
        <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent-warm)] mt-1">
          Media Buyer
        </div>
      </div>
    </div>
  );
};

export default MonogramLogo;