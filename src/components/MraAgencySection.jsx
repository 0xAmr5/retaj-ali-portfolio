import React, { useState } from "react";
import { mraDevelopersList } from "../data/portfolioData";

const renderLogoMark = (name, index) => {
  const key = name.toUpperCase();

  if (key.includes("TATWEER")) {
    return (
      <span className="font-serif text-lg sm:text-xl font-black tracking-tighter text-[var(--accent-primary)] leading-none">
        T<span className="text-[var(--accent-warm)]">.</span>
      </span>
    );
  }

  if (key === "360") {
    return (
      <span className="font-display text-base sm:text-lg font-black tracking-tight text-[var(--accent-primary)] leading-none">
        36<span className="text-[var(--accent-warm)]">0</span>
      </span>
    );
  }

  if (key === "MG") {
    return (
      <div className="px-2 py-0.5 border-2 border-[var(--accent-primary)] font-display text-xs font-black tracking-tighter text-[var(--accent-primary)] leading-none">
        MG
      </div>
    );
  }

  if (key === "VAI" || key === "TVL" || key === "DED" || key === "RUD" || key === "SKI" || key === "OME") {
    return (
      <span className="font-serif text-base sm:text-lg font-bold tracking-widest text-[var(--accent-primary)] leading-none">
        {key}
      </span>
    );
  }

  if (key === "REXFORD") {
    return (
      <span className="font-display text-base font-black tracking-tighter text-[var(--accent-primary)] leading-none">
        R<span className="text-[var(--accent-warm)]">x</span>
      </span>
    );
  }

  const markType = index % 8;

  switch (markType) {
    case 0:
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--accent-primary)]" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M6 26V12L16 5L26 12V26" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 26V16H20V26" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--accent-primary)]" fill="none" stroke="currentColor" strokeWidth="2.2">
          <rect x="6" y="6" width="8" height="8" rx="1.5" fill="currentColor" fillOpacity="0.2" />
          <rect x="18" y="6" width="8" height="8" rx="1.5" />
          <rect x="6" y="18" width="8" height="8" rx="1.5" />
          <rect x="18" y="18" width="8" height="8" rx="1.5" fill="currentColor" fillOpacity="0.2" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--accent-primary)]" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M9 27V9L16 5V27" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 12L23 15V27" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 27H27" strokeLinecap="round" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--accent-primary)]" fill="none" stroke="currentColor" strokeWidth="2.2">
          <polygon points="16,4 27,16 16,28 5,16" strokeLinejoin="round" />
          <polygon points="16,10 21,16 16,22 11,16" fill="currentColor" fillOpacity="0.2" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--accent-primary)]" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M16 4L26 9V17C26 22.5 21.5 26.5 16 28C10.5 26.5 6 22.5 6 17V9L16 4Z" strokeLinejoin="round" />
          <path d="M12 16L15 19L21 13" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--accent-primary)]" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M6 22L10 11L16 16L22 11L26 22H6Z" strokeLinejoin="round" />
          <path d="M6 25H26" strokeLinecap="round" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--accent-primary)]" fill="none" stroke="currentColor" strokeWidth="2.2">
          <circle cx="16" cy="16" r="10" />
          <path d="M16 6V16L23 21" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--accent-primary)]" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M7 25L16 7L25 25" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11 19H21" strokeLinecap="round" />
        </svg>
      );
  }
};

const MraAgencySection = ({ content }) => {
  const { mraPage, dir } = content;
  const [showAll, setShowAll] = useState(false);

  const visibleDevelopers = showAll ? mraDevelopersList : mraDevelopersList.slice(0, 12);

  return (
    <section className="py-8 sm:py-16 animate-page">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 space-y-6 sm:space-y-10">
        <div className="p-4 sm:p-10 rounded-2xl sm:rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)]">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-[var(--border-color)]">
            <div>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
                {mraPage.eyebrow}
              </span>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] mt-1.5">
                {mraPage.title}
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] mt-1">
                {mraPage.role}
              </p>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-warm)] border border-[var(--border-color)] text-[11px] sm:text-xs font-bold">
              {mraPage.duration}
            </span>
          </div>

          <p className="text-xs sm:text-base text-[var(--text-secondary)] mt-5 leading-relaxed max-w-4xl">
            {mraPage.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mt-5">
            {mraPage.highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-color)] text-xs sm:text-sm font-medium text-[var(--text-primary)] leading-snug"
              >
                <span className="text-[var(--accent-warm)] font-bold me-2">✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-10 rounded-2xl sm:rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)]">
          <div className="mb-5 sm:mb-8">
            <span className="inline-block px-3 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent-warm)] text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2">
              {mraPage.developersBadge}
            </span>
            <h2 className="font-display text-lg sm:text-3xl font-extrabold text-[var(--text-primary)]">
              {mraPage.developersTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              {mraPage.developersSubtitle}
            </p>
          </div>

          <div
            dir="ltr"
            className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 border-t border-l border-[var(--border-color)] rounded-2xl overflow-hidden"
          >
            {visibleDevelopers.map((dev, index) => (
              <div
                key={index}
                className="min-h-[84px] sm:min-h-[104px] px-2 py-3 flex flex-col items-center justify-center text-center border-r border-b border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--accent-soft)] transition-colors group"
              >
                <div className="mb-1.5 h-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {renderLogoMark(dev.name, index)}
                </div>
                <span className="font-display text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-tight">
                  {dev.name}
                </span>
                <span className="text-[8px] font-semibold tracking-[0.14em] uppercase text-[var(--text-secondary)] mt-0.5">
                  {dev.sub}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-xl bg-[var(--bg-subtle)] hover:bg-[var(--accent-primary)] text-[var(--text-primary)] hover:text-white border border-[var(--border-color)] text-xs font-bold transition-colors cursor-pointer"
            >
              {showAll
                ? dir === "rtl"
                  ? "عرض أقل ▴"
                  : "Show Less ▴"
                : dir === "rtl"
                ? `عرض جميع الشركات (${mraDevelopersList.length} شركة) ▾`
                : `View All ${mraDevelopersList.length} Developers ▾`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MraAgencySection;