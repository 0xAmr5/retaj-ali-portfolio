import React from "react";

const Hero = ({ content, setActivePage }) => {
  const {
    personalInfo,
    overviewCards,
    skillsTitle,
    skills,
    coursesTitle,
    courses,
    quickNavTitle,
    quickNavCards,
  } = content;

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="animate-page">
      <section className="py-8 sm:py-16 border-b border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            <div className="lg:col-span-8 min-w-0">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-primary)] mb-2">
                {personalInfo.title}
              </p>

              <h1 className="font-display text-2xl sm:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.18] mb-3.5">
                {personalInfo.name}
                <span className="block text-base sm:text-2xl font-bold text-[var(--text-secondary)] mt-1.5 leading-snug">
                  {personalInfo.aboutHeading}
                </span>
              </h1>

              <p className="text-[13px] sm:text-base text-[var(--text-secondary)] leading-relaxed mb-6 max-w-2xl">
                {personalInfo.summary}
              </p>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 mb-6">
                <a
                  href="#request-service"
                  className="min-h-[46px] flex items-center justify-center px-6 py-3 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white text-sm font-bold transition-colors"
                >
                  {personalInfo.ctaPrimary} ↓
                </a>
                <a
                  href={personalInfo.cvUrl}
                  download="Retaj_Ali_Media_Buyer_CV.pdf"
                  className="min-h-[46px] flex items-center justify-center px-6 py-3 rounded-xl bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] text-sm font-bold transition-colors"
                >
                  {personalInfo.ctaSecondary}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] sm:text-xs text-[var(--text-secondary)] pt-3.5 border-t border-[var(--border-color)] break-all sm:break-normal">
                <span>{personalInfo.location}</span>
                <span>•</span>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-[var(--accent-primary)]">
                  {personalInfo.email}
                </a>
                <span>•</span>
                <a href={`tel:${personalInfo.phone}`} className="hover:text-[var(--accent-primary)]">
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 max-w-[270px] sm:max-w-[310px] mx-auto w-full lg:max-w-none">
              <div className="relative p-2.5 rounded-3xl bg-[var(--bg-card)] border-2 border-[var(--accent-primary)]/20 shadow-md">
                <div className="overflow-hidden rounded-2xl bg-white aspect-[4/5]">
                  <img
                    src="/retaj-photo.jpeg"
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="mt-2.5 px-2 py-1.5 rounded-xl bg-[var(--accent-primary)] text-white text-center">
                  <div className="font-display text-sm font-extrabold tracking-wide">
                    {personalInfo.name}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-blue-200 font-semibold">
                    Media Buyer • Performance Specialist
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 mt-8 sm:mt-14">
            {overviewCards.map((card, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] min-w-0 shadow-2xs"
              >
                <div className="font-display text-lg sm:text-3xl font-extrabold text-[var(--accent-primary)]">
                  {card.value}
                </div>
                <div className="text-[11px] sm:text-sm font-bold text-[var(--text-primary)] mt-1 leading-snug">
                  {card.label}
                </div>
                <div className="text-[10px] sm:text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">
                  {card.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 border-b border-[var(--border-color)] bg-[var(--bg-subtle)]/50">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
            <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)]">
              <h2 className="font-display text-base sm:text-xl font-extrabold text-[var(--text-primary)] mb-3.5 sm:mb-5">
                {skillsTitle}
              </h2>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg sm:rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-color)] text-[11px] sm:text-xs font-semibold text-[var(--text-primary)] leading-snug"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)]">
              <h2 className="font-display text-base sm:text-xl font-extrabold text-[var(--text-primary)] mb-3.5 sm:mb-5">
                {coursesTitle}
              </h2>
              <ul className="space-y-2 sm:space-y-2.5">
                {courses.map((course, idx) => (
                  <li
                    key={idx}
                    className="p-2.5 sm:p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-color)] text-[11px] sm:text-sm font-medium text-[var(--text-primary)] flex items-center justify-between gap-2"
                  >
                    <span className="leading-snug">{course}</span>
                    <span className="text-[var(--accent-primary)] font-bold shrink-0">✓</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-16">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6">
          <h2 className="font-display text-lg sm:text-2xl font-extrabold text-[var(--text-primary)] mb-4 sm:mb-6">
            {quickNavTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
            {quickNavCards.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className="text-start p-4 sm:p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] transition-all group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] sm:text-xs font-bold text-[var(--accent-warm)]">
                    {item.tag}
                  </span>
                  <h3 className="font-display text-base sm:text-xl font-bold text-[var(--text-primary)] mt-1 group-hover:text-[var(--accent-primary)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span className="mt-4 inline-block text-xs font-bold text-[var(--accent-primary)]">
                  Explore →
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;