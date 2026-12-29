import React from 'react';
import { TIMELINE_ENTRIES } from '../data/portfolioData';

export const TimelineSection: React.FC = () => {
  return (
    <section
      id="parcours"
      className="relative scroll-mt-20 py-24 sm:py-32 px-4 sm:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <p className="text-xs sm:text-sm font-medium text-cyanlaser tracking-wide mb-3">
            Parcours &amp; formation
          </p>
          <h2 className="text-balance text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-offwhite leading-[1.08]">
            Une progression ancrée dans la pratique.
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed mt-5">
            Projets auto-édités, accompagnements terrain et formations validées réunis dans une frise claire.
          </p>
        </div>

        <ol className="relative border-l border-white/[0.12] ml-2 sm:ml-4 space-y-10 sm:space-y-12">
          {TIMELINE_ENTRIES.map((entry) => {
            const isCurrent = entry.period === 'En cours';
            return (
              <li key={`${entry.period}-${entry.category}`} className="relative pl-7 sm:pl-10">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[5px] top-2 w-[9px] h-[9px] rounded-full ${
                    isCurrent
                      ? 'bg-cyanlaser ring-4 ring-cyanlaser/15'
                      : 'bg-zinc-600 ring-4 ring-obsidian'
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 mb-2">
                  <span
                    className={`font-mono text-xs tracking-wide ${
                      isCurrent ? 'text-cyanlaser' : 'text-zinc-400'
                    }`}
                  >
                    {entry.period}
                  </span>
                  <span className="hidden sm:inline text-zinc-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-xs font-medium text-zinc-300">
                    {entry.category}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-offwhite">
                  {entry.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mt-3 max-w-2xl">
                  {entry.detail}
                </p>

                {entry.statusNote && (
                  <p className="text-xs text-zinc-400 italic mt-3 border-l-2 border-white/15 pl-3">
                    {entry.statusNote}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
