import React, { useState } from "react";
import MonogramLogo from "./MonogramLogo";

const Navbar = ({ content, activePage, setActivePage, lang, setLang, theme, toggleTheme }) => {
  const { nav, personalInfo } = content;
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: "overview", label: nav.overview },
    { id: "mra", label: nav.mra },
    { id: "real-estate", label: nav.realEstate },
    { id: "education", label: nav.education },
  ];

  const handleSelectPage = (id) => {
    setActivePage(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[var(--bg-main)]/95 backdrop-blur-md border-b border-[var(--border-color)] transition-colors">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
          <button
            onClick={() => handleSelectPage("overview")}
            className="cursor-pointer focus:outline-none min-w-0"
          >
            <MonogramLogo compact />
          </button>

          <nav className="hidden lg:flex items-center gap-1 bg-[var(--bg-subtle)] p-1 rounded-xl border border-[var(--border-color)]">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelectPage(item.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activePage === item.id
                    ? "bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-xs"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="h-9 px-2.5 sm:px-3 rounded-lg text-xs font-bold border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
            >
              {lang === "en" ? "عربي" : "EN"}
            </button>

            <button
              onClick={toggleTheme}
              className="h-9 w-9 flex items-center justify-center rounded-lg text-xs font-bold border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>

            <a
              href={personalInfo.cvUrl}
              download="Retaj_Ali_Media_Buyer_CV.pdf"
              className="hidden md:inline-flex items-center h-9 px-3.5 rounded-lg text-xs font-bold border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
            >
              {nav.resume}
            </a>

            <a
              href="#request-service"
              className="hidden sm:inline-flex items-center h-9 px-4 rounded-lg text-xs font-bold bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white transition-colors"
            >
              {nav.contact}
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden h-9 w-9 flex items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] text-sm font-bold cursor-pointer"
              aria-label="Menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-[var(--bg-card)] border-b border-[var(--border-color)] px-3.5 py-4 space-y-3 shadow-lg">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelectPage(item.id)}
                  className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-bold text-center border transition-colors ${
                    activePage === item.id
                      ? "bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]"
                      : "bg-[var(--bg-main)] text-[var(--text-secondary)] border-[var(--border-color)]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-2.5 border-t border-[var(--border-color)] grid grid-cols-2 gap-2">
              <a
                href={personalInfo.cvUrl}
                download="Retaj_Ali_Media_Buyer_CV.pdf"
                onClick={() => setMenuOpen(false)}
                className="min-h-[42px] flex items-center justify-center rounded-xl text-xs font-bold border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-primary)]"
              >
                {nav.resume}
              </a>
              <a
                href="#request-service"
                onClick={() => setMenuOpen(false)}
                className="min-h-[42px] flex items-center justify-center rounded-xl text-xs font-bold bg-[var(--accent-primary)] text-white"
              >
                {nav.contact}
              </a>
            </div>
          </div>
        )}
      </header>

      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/25 lg:hidden"
        />
      )}
    </>
  );
};

export default Navbar;