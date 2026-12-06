import React from "react";
import { portfolioData } from "../data/portfolioData";

const StatsBanner = () => {
  return (
    <section className="bg-zinc-900 text-white border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-zinc-800">
          {portfolioData.highlights.map((item, idx) => (
            <div key={idx} className="pt-4 sm:pt-0 sm:px-6 first:pl-0">
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 mt-1.5 font-medium">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBanner;