import React from 'react';
import { GUARANTEES } from '../data/portfolioData';

export const GuaranteesSection: React.FC = () => {
  return (
    <section
      id="garanties"
      data-sc-band="light"
      className="relative bg-band text-ink-dark py-24 sm:py-32 px-4 sm:px-8"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left editorial manifesto */}
        <div className="lg:col-span-5" data-sc-reveal>
          <p className="text-xs sm:text-sm font-medium tracking-[0.08em] uppercase text-accent-dark mb-4">
            Engagements de livraison
          </p>
          <h2 className="font-display text-balance text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-ink-dark">
            Conçu pour durer,{' '}
            <em className="italic font-normal text-accent-dark">même sans moi</em>.
          </h2>
          <p className="sc-body text-base sm:text-lg text-ink-dark-muted mt-6">
            Les trois principes essentiels pour éviter les automatisations fragiles, les boîtes noires et les dépendances inutiles.
          </p>
        </div>

        {/* Right hairline-separated statements (no cards, no numeric badges) */}
        <div className="lg:col-span-7 divide-y divide-ink-dark/15 border-t border-b border-ink-dark/15">
          {GUARANTEES.map((item) => (
            <div key={item.title} data-sc-reveal className="py-8 sm:py-10">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-ink-dark mb-3">
                {item.title}
              </h3>
              <p className="sc-body text-base text-ink-dark-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
