import React from "react";
import { portfolioData } from "../data/portfolioData";

const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 sm:py-24 bg-[#FAF9F6] border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C2410C] mb-2">
              Capabilities
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-900 mb-6">
              Platforms & Core Skills
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {portfolioData.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2.5 bg-white border border-stone-200 text-xs sm:text-sm font-semibold text-zinc-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-2">
              Education & Training
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-900 mb-6">
              Specialized Courses
            </h3>
            <ul className="space-y-3">
              {portfolioData.courses.map((course, idx) => (
                <li
                  key={idx}
                  className="p-4 bg-white border border-stone-200 text-sm font-medium text-zinc-800 flex items-center justify-between"
                >
                  <span>{course}</span>
                  <span className="text-xs font-bold text-[#C2410C]">✓</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;