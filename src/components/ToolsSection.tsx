import React from 'react';
import { TOOL_GROUPS } from '../data/portfolioData';

export const ToolsSection: React.FC = () => {
  return (
    <section
      id="outils"
      className="relative scroll-mt-24 py-24 sm:py-32 px-4 sm:px-8 bg-ground"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14 sm:mb-16" data-sc-reveal>
          <p className="text-xs sm:text-sm font-medium tracking-[0.08em] uppercase text-accent mb-4">
            Outils maîtrisés
          </p>
          <h2 className="font-display text-balance text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-ink leading-[1.08]">
            Des outils choisis pour leur{' '}
            <em className="italic font-normal text-accent">fiabilité</em> au quotidien.
          </h2>
          <p className="sc-body text-base sm:text-lg text-ink-muted mt-5">
            Pas d’empilement technique : uniquement des briques éprouvées, regroupées par rôle pour rester compréhensibles et durables.
          </p>
        </div>

        <div className="divide-y divide-ink/12 border-t border-b border-ink/12">
          {TOOL_GROUPS.map((group) => (
            <div
              key={group.role}
              data-sc-reveal
              className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-ink">
                  {group.role}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mt-3 max-w-sm">
                  {group.description}
                </p>
              </div>

              <div className="lg:col-span-8">
                <dl className="divide-y divide-ink/[0.08]">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="group py-4 sm:py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-8 transition-colors"
                    >
                      <dt className="text-base font-semibold text-ink group-hover:text-accent transition-colors shrink-0 sm:w-52">
                        {item.name}
                      </dt>
                      <dd className="text-sm sm:text-base text-ink-muted leading-relaxed sm:text-right lg:text-left flex-1">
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
