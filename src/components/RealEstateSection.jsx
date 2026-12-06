import React from "react";

const RealEstateSection = ({ content }) => {
  const { realEstatePage } = content;

  return (
    <section className="py-12 sm:py-20 animate-page">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
            {realEstatePage.eyebrow}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] mt-2">
            {realEstatePage.title}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2 max-w-2xl">
            {realEstatePage.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {realEstatePage.companies.map((comp) => (
            <div
              key={comp.id}
              className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="inline-block px-3.5 py-1.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)] text-xs font-bold mb-4">
                  {comp.duration}
                </span>
                <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                  {comp.name}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] mt-1 mb-6">
                  {comp.role} • {comp.sector}
                </p>

                <ul className="space-y-3.5 text-sm text-[var(--text-secondary)]">
                  {comp.achievements.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 leading-relaxed">
                      <span className="text-[var(--accent-primary)] font-bold mt-0.5">●</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RealEstateSection;