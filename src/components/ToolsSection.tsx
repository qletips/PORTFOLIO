import React from 'react';
import { TOOL_GROUPS } from '../data/portfolioData';

export const ToolsSection: React.FC = () => {
  return (
    <section
      id="outils"
      className="relative scroll-mt-20 py-24 sm:py-32 px-4 sm:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <p className="text-xs sm:text-sm font-medium text-cyanlaser tracking-wide mb-3">
            Outils maîtrisés
          </p>
          <h2 className="text-balance text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-offwhite leading-[1.08]">
            Des outils choisis pour leur fiabilité au quotidien.
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed mt-5">
            Pas d’empilement technique : uniquement des briques éprouvées, regroupées par rôle pour rester compréhensibles et durables.
          </p>
        </div>

        <div className="divide-y divide-white/[0.09] border-t border-b border-white/[0.09]">
          {TOOL_GROUPS.map((group, groupIndex) => (
            <div
              key={group.role}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-cyanlaser tabular-nums mb-2">
                  0{groupIndex + 1}
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-offwhite">
                  {group.role}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mt-3 max-w-sm">
                  {group.description}
                </p>
              </div>

              <div className="lg:col-span-8">
                <dl className="divide-y divide-white/[0.06]">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-8"
                    >
                      <dt className="text-base font-medium text-offwhite shrink-0 sm:w-52">
                        {item.name}
                      </dt>
                      <dd className="text-sm text-zinc-300 leading-relaxed sm:text-right lg:text-left flex-1">
                        {item.purpose}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
