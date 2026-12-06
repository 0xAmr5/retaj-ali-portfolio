import React, { useState, useEffect } from "react";
import { portfolioContent } from "./data/portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MraAgencySection from "./components/MraAgencySection";
import RealEstateSection from "./components/RealEstateSection";
import EducationSection from "./components/EducationSection";
import ServiceRequestForm from "./components/ServiceRequestForm";
import Footer from "./components/Footer";

function App() {
  const [activePage, setActivePage] = useState("overview");
  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => setTheme(e.matches ? "dark" : "light");
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const currentContent = portfolioContent[lang];

  return (
    <div
      dir={currentContent.dir}
      className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)] transition-colors duration-300"
    >
      <Navbar
        content={currentContent}
        activePage={activePage}
        setActivePage={setActivePage}
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="flex-1">
        {activePage === "overview" && (
          <Hero content={currentContent} setActivePage={setActivePage} />
        )}
        {activePage === "mra" && <MraAgencySection content={currentContent} />}
        {activePage === "real-estate" && (
          <RealEstateSection content={currentContent} />
        )}
        {activePage === "education" && (
          <EducationSection content={currentContent} />
        )}

        <ServiceRequestForm content={currentContent} lang={lang} />
      </main>

      <Footer content={currentContent} />
    </div>
  );
}

export default App;