import React, { useState } from "react";

const EducationSection = ({ content }) => {
  const { educationPage } = content;
  const { saudiClient, egyptClient } = educationPage;
  const [zoomDashboard, setZoomDashboard] = useState(false);

  return (
    <section className="py-10 sm:py-16 animate-page">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
            {educationPage.eyebrow}
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] mt-2">
            {educationPage.title}
          </h1>
          <p className="text-xs sm:text-base text-[var(--text-secondary)] mt-2 max-w-2xl">
            {educationPage.subtitle}
          </p>
        </div>

        <div className="p-5 sm:p-10 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)]">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[var(--border-color)]">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-[var(--accent-primary)] text-white text-xs font-bold">
                  {saudiClient.market}
                </span>
                <span className="px-3 py-1 rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)] text-xs font-semibold">
                  Freelance • {saudiClient.duration}
                </span>
              </div>
              <h2 className="font-display text-xl sm:text-3xl font-extrabold text-[var(--text-primary)] mt-2">
                {saudiClient.name}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[var(--accent-primary)] mt-1">
                {saudiClient.role}
              </p>
            </div>

            <a
              href={saudiClient.url}
              target="_blank"
              rel="noreferrer"
              className="self-start px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white text-xs font-bold transition-colors"
            >
              {saudiClient.visitBtn} ↗
            </a>
          </div>

          <p className="text-xs sm:text-base text-[var(--text-secondary)] mt-5 mb-7 leading-relaxed max-w-3xl">
            {saudiClient.description}
          </p>

          <div className="mb-8 p-4 sm:p-6 rounded-2xl bg-[#181715] text-white">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="font-display text-sm sm:text-lg font-bold">
                  {saudiClient.dashboardTitle}
                </h3>
                <p className="text-[11px] sm:text-xs text-stone-400 mt-0.5">
                  {saudiClient.dashboardSub}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-[11px] sm:text-xs">
                <div className="px-2.5 py-1.5 rounded-lg bg-stone-800 border border-stone-700">
                  <strong className="text-emerald-400">
                    {saudiClient.dashboardProof.totalLeads}
                  </strong>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-stone-800 border border-stone-700">
                  <strong className="text-emerald-400">
                    {saudiClient.dashboardProof.avgCpl}
                  </strong>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-stone-800 border border-stone-700">
                  <strong className="text-white">
                    {saudiClient.dashboardProof.totalSpent}
                  </strong>
                </div>
              </div>
            </div>

            <div
              onClick={() => setZoomDashboard(true)}
              className="cursor-pointer rounded-xl overflow-hidden border border-stone-700 bg-white group"
            >
              <img
                src={saudiClient.dashboardProof.image}
                alt="Saudi Market Meta Ads Manager Results"
                className="w-full h-auto object-contain group-hover:opacity-95 transition-opacity"
              />
            </div>
          </div>

          <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-primary)] mb-4">
            {saudiClient.projectsTitle}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {saudiClient.projects.map((proj, idx) => (
              <a
                key={idx}
                href={proj.url}
                target="_blank"
                rel="noreferrer"
                className="p-4 sm:p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] hover:border-[var(--accent-primary)] transition-all flex items-center justify-between gap-3 group"
              >
                <div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-[var(--accent-primary)] uppercase">
                    {proj.tag}
                  </span>
                  <h4 className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors mt-1">
                    {proj.name}
                  </h4>
                </div>
                <span className="text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] font-bold text-base shrink-0">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-[var(--accent-warm)] text-white text-xs font-bold">
                {egyptClient.market}
              </span>
              <span className="px-3 py-1 rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)] text-xs font-semibold">
                Freelance • {egyptClient.sector}
              </span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-1">
              {egyptClient.name}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-2 max-w-2xl leading-relaxed">
              {egyptClient.description}
            </p>
          </div>

          <a
            href={egyptClient.url}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 px-5 py-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-color)] text-[var(--text-primary)] text-xs font-bold hover:border-[var(--accent-primary)] transition-colors"
          >
            {egyptClient.visitBtn} ↗
          </a>
        </div>
      </div>

      {zoomDashboard && (
        <div
          onClick={() => setZoomDashboard(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[var(--bg-card)] max-w-5xl w-full p-3 sm:p-4 rounded-2xl border border-[var(--border-color)]"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-display font-bold text-xs sm:text-base text-[var(--text-primary)]">
                {saudiClient.name} — Meta Ads Manager
              </h4>
              <button
                onClick={() => setZoomDashboard(false)}
                className="px-3 py-1.5 rounded-lg bg-[var(--accent-primary)] text-white text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <img
              src={saudiClient.dashboardProof.image}
              alt="Saudi Meta Ads Full Table"
              className="w-full max-h-[80vh] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default EducationSection;