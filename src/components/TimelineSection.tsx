import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/portfolioData';

interface TimelineSectionProps {
  onOpenProjects: () => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({ onOpenProjects }) => {
  return (
    <section
      id="parcours"
      className="relative scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 border-t border-ink/[0.08] bg-[#141C26]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-accent-soft mb-4">
            Parcours
          </p>
          <h2 className="font-display text-balance text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-ink leading-[1.08]">
            Une progression ancrée dans la pratique.
          </h2>
          <p className="sc-body text-base text-ink-muted mt-5">
            Des réalisations concrètes en automatisation métier et déploiement web.
          </p>
        </div>

        <div className="lg:col-span-7">
          {TIMELINE_ENTRIES.map((entry) => (
            <article
              key={`${entry.period}-${entry.category}`}
              className="border-t border-ink/15 pt-8"
            >
              <div className="flex flex-wrap items-baseline gap-2.5 text-sm mb-4">
                <span className="text-accent-soft font-semibold">{entry.period}</span>
                <span className="text-ink/25" aria-hidden="true">
                  ·
                </span>
                <span className="text-ink-muted font-medium">{entry.category}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-ink leading-snug">
                {entry.title}
              </h3>

              <p className="sc-body text-base text-ink-muted mt-4">
                {entry.detail}
              </p>

              <button
                type="button"
                onClick={onOpenProjects}
                className="mt-7 inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-ink border-b border-accent-soft/60 hover:text-accent-soft hover:border-accent-soft pb-1 transition-colors cursor-pointer"
              >
                <span>Découvrir les réalisations</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
