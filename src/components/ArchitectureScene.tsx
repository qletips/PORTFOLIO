import React, { useEffect, useRef, useState } from 'react';
import { ClipboardCheck, Compass, Handshake, ShieldCheck } from 'lucide-react';
import { METHOD_STEPS, type MethodStep } from '../data/portfolioData';
import { computeActiveChapter, computeSectionScrollProgress } from '../utils/scrollCraft';
import { useReducedMotion } from '../hooks/useReducedMotion';

const METHOD_ICONS: Record<MethodStep['key'], React.FC<{ className?: string }>> = {
  audit: ClipboardCheck,
  scenario: Compass,
  security: ShieldCheck,
  handover: Handshake,
};

export const ArchitectureScene: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const mobileBarRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (reducedMotion) {
      if (railFillRef.current) railFillRef.current.style.transform = 'scaleY(1)';
      if (mobileBarRef.current) mobileBarRef.current.style.transform = 'scaleX(1)';
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = track.getBoundingClientRect();
      const progress = computeSectionScrollProgress(rect.top, rect.height, window.innerHeight);

      track.style.setProperty('--sc-p', progress.toFixed(4));
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${Math.max(0.06, progress).toFixed(4)})`;
      }
      if (mobileBarRef.current) {
        mobileBarRef.current.style.transform = `scaleX(${Math.max(0.08, progress).toFixed(4)})`;
      }

      const nextChapter = computeActiveChapter(progress, METHOD_STEPS.length);
      setActiveIndex((prev) => (prev === nextChapter ? prev : nextChapter));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reducedMotion]);

  const activeStep = METHOD_STEPS[activeIndex] ?? METHOD_STEPS[0];
  const ActiveIcon = METHOD_ICONS[activeStep.key];

  return (
    <section
      id="methode"
      className="relative scroll-mt-24 bg-ground"
      aria-labelledby="methode-heading"
    >
      {/* Desktop engineered peak: true pinned split stage driven by --sc-p */}
      <div
        ref={trackRef}
        className="hidden lg:block relative min-h-[260vh]"
        style={{ '--sc-p': 0 } as React.CSSProperties}
      >
        <div className="sticky top-0 h-screen flex items-center px-8">
          <div className="max-w-6xl mx-auto w-full grid grid-cols-12 gap-12 items-center">
            {/* Left pinned editorial anchor */}
            <div className="col-span-5 pr-4">
              <p className="text-xs font-medium tracking-[0.08em] uppercase text-accent mb-5">
                Comment je travaille
              </p>
              <h2
                id="methode-heading"
                className="font-display text-5xl xl:text-[3.4rem] font-semibold tracking-[-0.03em] leading-[1.06] text-ink text-balance"
              >
                Quatre temps, sans <em className="italic font-normal text-accent">zone grise</em>.
              </h2>
              <p className="sc-body text-base text-ink-muted mt-6">
                Du diagnostic à la reprise en main, vous savez exactement ce qui est construit, sécurisé et sous votre contrôle.
              </p>

              {/* Chapter index rail (clickable jump buttons) */}
              <div className="mt-10 flex flex-col gap-3">
                {METHOD_STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={step.key}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        const track = trackRef.current;
                        if (!track) return;
                        const rect = track.getBoundingClientRect();
                        const absTop = window.scrollY + rect.top;
                        const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
                        const targetRatio = (idx + 0.15) / METHOD_STEPS.length;
                        window.scrollTo({
                          top: absTop + scrollable * targetRatio,
                          behavior: 'smooth',
                        });
                      }}
                      className={`text-left flex items-baseline gap-4 py-1 transition-colors duration-200 cursor-pointer ${
                        isActive ? 'text-ink' : 'text-ink-muted/65 hover:text-ink-muted'
                      }`}
                    >
                      <span
                        className={`font-display italic text-sm w-6 shrink-0 ${
                          isActive ? 'text-accent' : 'text-ink-muted/50'
                        }`}
                      >
                        {step.index}
                      </span>
                      <span className="text-sm font-medium tracking-wide">
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Signature Move: Vertical optical scroll-rail */}
            <div className="col-span-1 flex justify-center h-[380px]">
              <div
                aria-hidden="true"
                className="relative w-px h-full bg-ink/12 rounded-full overflow-hidden"
              >
                <div
                  ref={railFillRef}
                  data-testid="method-scroll-rail"
                  className="absolute inset-x-0 top-0 bottom-0 bg-accent origin-top will-change-transform"
                  style={{ transform: 'scaleY(0.08)' }}
                />
              </div>
            </div>

            {/* Right stage: active chapter locks in monumental Fraunces focus */}
            <div className="col-span-6">
              <div
                key={activeStep.key}
                data-testid="method-active-stage"
                className="sc-phrase-in py-6"
              >
                <div className="flex items-center gap-3 text-accent mb-6">
                  <ActiveIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="font-display italic text-xl">
                    Temps {activeStep.index}
                  </span>
                </div>

                <h3 className="font-display text-4xl xl:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-ink">
                  {activeStep.title}
                </h3>

                <p className="font-display italic text-xl xl:text-2xl text-ink/90 mt-4 leading-snug">
                  {activeStep.headline}
                </p>

                <p className="sc-body text-base xl:text-lg text-ink-muted mt-6">
                  {activeStep.summary}
                </p>

                <div className="mt-8 pt-6 border-t border-ink/12 flex items-center justify-between gap-4">
                  <span className="text-xs uppercase tracking-[0.08em] text-ink-muted">
                    Résultat concret
                  </span>
                  <span className="text-sm font-semibold text-accent">
                    {activeStep.deliverable}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet separately art-directed editorial sequence */}
      <div className="lg:hidden py-20 sm:py-24 px-4 sm:px-8">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-medium tracking-[0.08em] uppercase text-accent mb-4">
            Comment je travaille
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.08] text-ink">
            Quatre temps, sans <em className="italic font-normal text-accent">zone grise</em>.
          </h2>
          <p className="sc-body text-base text-ink-muted mt-4 mb-8">
            Du diagnostic à la reprise en main, vous savez exactement ce qui est construit, sécurisé et sous votre contrôle.
          </p>

          {/* Compact horizontal progress hairline */}
          <div
            aria-hidden="true"
            className="w-full h-px bg-ink/12 overflow-hidden mb-10"
          >
            <div
              ref={mobileBarRef}
              className="h-full w-full bg-accent origin-left will-change-transform"
              style={{ transform: 'scaleX(0.25)' }}
            />
          </div>

          <div className="divide-y divide-ink/12 border-t border-b border-ink/12">
            {METHOD_STEPS.map((step) => {
              const Icon = METHOD_ICONS[step.key];
              return (
                <article key={step.key} data-sc-reveal className="py-8">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="font-display italic text-base text-accent">
                      Temps {step.index}
                    </span>
                    <Icon className="w-4 h-4 text-accent/80 shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                    {step.title}
                  </h3>
                  <p className="font-display italic text-base text-ink/90 mt-2">
                    {step.headline}
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed mt-3">
                    {step.summary}
                  </p>
                  <p className="text-xs font-semibold text-accent mt-4">
                    {step.deliverable}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
