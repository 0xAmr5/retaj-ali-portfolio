import React from "react";
import { mraDevelopersList } from "../data/portfolioData";

const MraAgencySection = ({ content }) => {
  const { mraPage } = content;

  return (
    <section className="py-12 sm:py-20 animate-page">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="p-6 sm:p-10 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)]">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[var(--border-color)]">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
                {mraPage.eyebrow}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] mt-2">
                {mraPage.title}
              </h1>
              <p className="text-sm font-semibold text-[var(--text-secondary)] mt-1">
                {mraPage.role}
              </p>
            </div>
            <span className="px-4 py-2 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--border-color)] text-xs font-bold">
              {mraPage.duration}
            </span>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-6 leading-relaxed max-w-4xl">
            {mraPage.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {mraPage.highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] text-xs sm:text-sm font-medium text-[var(--text-primary)]"
              >
                <span className="text-[var(--accent-primary)] font-bold me-2">✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-10 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)]">
          <div className="mb-8">
            <span className="inline-block px-3 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)] text-xs font-bold uppercase tracking-wider mb-2">
              {mraPage.developersBadge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              {mraPage.developersTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-2">
              {mraPage.developersSubtitle}
            </p>
          </div>

          <div
            dir="ltr"
            className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 border-t border-l border-[var(--border-color)]"
          >
            {mraDevelopersList.map((devName, index) => (
              <div
                key={index}
                className="h-20 px-2 flex items-center justify-center text-center border-r border-b border-[var(--border-color)] hover:bg-[var(--accent-soft)] transition-colors group"
              >
                <span className="font-display text-[11px] sm:text-xs font-extrabold tracking-wider uppercase text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {devName}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MraAgencySection;