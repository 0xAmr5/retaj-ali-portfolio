import React from "react";

const Footer = ({ content }) => {
  const { personalInfo, nav } = content;

  return (
    <footer className="bg-[var(--bg-card)] border-t border-[var(--border-color)]">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-8 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div>
          <h4 className="font-display text-lg sm:text-xl font-extrabold text-[var(--text-primary)]">
            {personalInfo.name}
            <span className="text-[var(--accent-primary)]">.</span>
          </h4>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            {personalInfo.title}
          </p>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            {personalInfo.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-bold w-full md:w-auto">
          <a
            href={`https://wa.me/${personalInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 sm:flex-none text-center px-4 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white transition-colors"
          >
            WhatsApp ({personalInfo.phone})
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex-1 sm:flex-none text-center px-4 py-2.5 rounded-xl bg-[var(--bg-main)] text-[var(--text-primary)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] transition-colors break-all"
          >
            {personalInfo.email}
          </a>
          <a
            href={personalInfo.cvUrl}
            download="Retaj_Ali_Media_Buyer_CV.pdf"
            className="w-full sm:w-auto text-center px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] transition-colors"
          >
            {nav.resume}
          </a>
        </div>
      </div>

      <div
        dir="ltr"
        className="border-t border-[var(--border-color)] bg-[var(--bg-main)]/60 py-4 px-3.5 sm:px-6"
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-[var(--text-secondary)]">
          <span>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-1.5">
            <span>Designed & Engineered by</span>
            <a
              href="https://amr-othman-portfolio.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="font-display font-extrabold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              Othman Ventures
            </a>
            <span>•</span>
            <a
              href="https://wa.me/201009694831"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[var(--accent-warm)] hover:underline"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;