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
  const manualTargetRef = useRef<{ idx: number; until: number } | null>(null);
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
      const lock = manualTargetRef.current;
      if (lock) {
        if (nextChapter === lock.idx || Date.now() >= lock.until) {
          manualTargetRef.current = null;
        } else {
          return;
        }
      }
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
      {/* Desktop pinned split stage driven by --sc-p */}
      <div
        ref={trackRef}
        className="hidden lg:block relative min-h-[260vh]"
        style={{ '--sc-p': 0 } as React.CSSProperties}
      >
        <div className="sticky top-0 h-screen flex items-center px-8">
          <div className="max-w-6xl mx-auto w-full grid grid-cols-12 gap-12 items-center">
            <div className="col-span-5 pr-4">
              <p className="text-sm font-medium text-accent-soft mb-4">
                Comment je travaille
              </p>
              <h2
                id="methode-heading"
                className="font-display text-5xl xl:text-[3.25rem] font-bold tracking-[-0.03em] leading-[1.08] text-ink text-balance"
              >
                Quatre temps, sans zone grise.
              </h2>
              <p className="sc-body text-base text-ink-muted mt-5">
                Du diagnostic à la passation, vous gardez une vue claire sur chaque étape.
              </p>

              <div className="mt-8 flex flex-col gap-1.5" role="group" aria-label="Étapes de la méthode">
                {METHOD_STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={step.key}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        manualTargetRef.current = { idx, until: Date.now() + 900 };
                        setActiveIndex(idx);
                        const track = trackRef.current;
                        if (!track) return;
                        const rect = track.getBoundingClientRect();
                        const absTop = window.scrollY + rect.top;
                        const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
                        const targetRatio = (idx + 0.18) / METHOD_STEPS.length;
                        window.scrollTo({
                          top: absTop + scrollable * targetRatio,
                          behavior: 'smooth',
                        });
                      }}
                      className={`text-left flex items-center gap-4 min-h-[44px] px-3 -ml-3 rounded-r-lg transition-colors duration-150 cursor-pointer border-l-2 ${
                        isActive
                          ? 'text-ink bg-ink/[0.04] border-accent-soft'
                          : 'text-ink-muted/80 border-transparent hover:text-ink hover:bg-ink/[0.03]'
                      }`}
                    >
                      <span
                        className={`text-sm font-semibold tabular-nums w-6 shrink-0 ${
                          isActive ? 'text-accent-soft' : 'text-ink-muted/60'
                        }`}
                      >
                        {step.index}
                      </span>
                      <span className="text-sm font-medium">
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cobalt scroll-linked progress rail */}
            <div className="col-span-1 flex justify-center h-[360px]">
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

            <div className="col-span-6">
              <div
                key={activeStep.key}
                data-testid="method-active-stage"
                className="sc-phrase-in py-6"
              >
                <div className="flex items-center gap-3 text-accent-soft mb-5">
                  <ActiveIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-base font-medium">
                    Temps {activeStep.index}
                  </span>
                </div>

                <h3 className="font-display text-4xl xl:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-ink">
                  {activeStep.title}
                </h3>

                <p className="text-xl xl:text-2xl font-medium text-ink/90 mt-4 leading-snug">
                  {activeStep.headline}
                </p>

                <p className="sc-body text-base xl:text-lg text-ink-muted mt-5">
                  {activeStep.summary}
                </p>

                <div className="mt-8 pt-6 border-t border-ink/12 flex items-center justify-between gap-4">
                  <span className="text-sm text-ink-muted">
                    Résultat concret
                  </span>
                  <span className="text-sm font-semibold text-accent-soft">
                    {activeStep.deliverable}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet sequence */}
      <div className="lg:hidden py-20 sm:py-24 px-4 sm:px-8">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm font-medium text-accent-soft mb-3">
            Comment je travaille
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.1] text-ink">
            Quatre temps, sans zone grise.
          </h2>
          <p className="sc-body text-base text-ink-muted mt-4 mb-8">
            Du diagnostic à la passation, vous gardez une vue claire sur chaque étape.
          </p>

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
                <article key={step.key} className="py-8">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-sm font-medium text-accent-soft">
                      Temps {step.index}
                    </span>
                    <Icon className="w-4 h-4 text-accent-soft/80 shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                    {step.title}
                  </h3>
                  <p className="text-base font-medium text-ink/90 mt-2">
                    {step.headline}
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed mt-3">
                    {step.summary}
                  </p>
                  <p className="text-xs font-semibold text-accent-soft mt-4">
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
