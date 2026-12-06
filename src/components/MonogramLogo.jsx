import React from "react";

const BrandMarkSvg = ({ className = "w-10 h-10" }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="raBgGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2D5A4C" />
        <stop offset="100%" stopColor="#18332B" />
      </linearGradient>
      <linearGradient id="raGoldGrad" x1="15" y1="15" x2="68" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#DFC4A8" />
        <stop offset="100%" stopColor="#A68263" />
      </linearGradient>
    </defs>

    <rect width="80" height="80" rx="20" fill="url(#raBgGrad)" />
    <rect
      x="5.5"
      y="5.5"
      width="69"
      height="69"
      rx="15.5"
      stroke="url(#raGoldGrad)"
      strokeWidth="1.5"
      strokeOpacity="0.65"
    />

    <circle cx="14" cy="14" r="1.5" fill="#C7A98E" fillOpacity="0.6" />
    <circle cx="66" cy="66" r="1.5" fill="#C7A98E" fillOpacity="0.6" />

    <path
      d="M20 56V26H31.5C36.8 26 40 28.9 40 33.5C40 37.9 36.9 40.7 32 41H20"
      stroke="#FAF8F5"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <path
      d="M31.5 41L42 56"
      stroke="url(#raGoldGrad)"
      strokeWidth="3.6"
      strokeLinecap="round"
    />

    <path
      d="M44 56L52.5 29L61 56"
      stroke="#FAF8F5"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <path
      d="M47 47H58"
      stroke="url(#raGoldGrad)"
      strokeWidth="3"
      strokeLinecap="round"
    />

    <path
      d="M54.5 22.5H61.5V29.5"
      stroke="url(#raGoldGrad)"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M51.5 32.5L61.5 22.5"
      stroke="url(#raGoldGrad)"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </svg>
);

const MonogramLogo = ({ compact = false }) => {
  if (compact) {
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
  }

  return (
    <div
      dir="ltr"
      className="relative p-6 sm:p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-col items-center justify-center text-center shadow-xs overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[var(--accent-warm)]/60 to-transparent" />

      <div className="relative">
        <div className="absolute -inset-2 rounded-3xl border border-[var(--accent-warm)]/25 pointer-events-none" />
        <BrandMarkSvg className="w-24 h-24 sm:w-28 sm:h-28 shadow-md rounded-2xl" />
      </div>

      <div className="mt-5">
        <div className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] tracking-[0.08em]">
          RETAJ ALI
        </div>

        <div className="flex items-center justify-center gap-2.5 mt-2">
          <span className="h-[1px] w-6 bg-[var(--accent-warm)]/70" />
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--accent-warm)]">
            Media Buyer
          </span>
          <span className="h-[1px] w-6 bg-[var(--accent-warm)]/70" />
        </div>

        <p className="text-[11px] text-[var(--text-secondary)] font-medium mt-2">
          Meta • TikTok • Snapchat Ads
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[var(--border-color)] w-full flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          Performance & Paid Growth
        </span>
      </div>
    </div>
  );
};

export default MonogramLogo;