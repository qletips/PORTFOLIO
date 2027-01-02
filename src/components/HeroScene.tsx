import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { HERO_INTRO } from '../data/portfolioData';
import { computeDepthOffset, computeSectionScrollProgress } from '../utils/scrollCraft';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MagneticButton } from './MagneticButton';

interface HeroSceneProps {
  onOpenProjects: () => void;
}

const ROTATING_LINES = HERO_INTRO.rotatingLines;

export const HeroScene: React.FC<HeroSceneProps> = ({ onOpenProjects }) => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const draftRef = useRef<HTMLDivElement | null>(null);
  const monolithRef = useRef<HTMLDivElement | null>(null);

  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion || ROTATING_LINES.length < 2) return;

    let isHeroVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    const intervalId = window.setInterval(() => {
      if (!isHeroVisible || document.hidden) return;
      setPhraseIndex((prev) => (prev + 1) % ROTATING_LINES.length);
    }, 3200);

    return () => {
      window.clearInterval(intervalId);
      observer.disconnect();
    };
  }, [reducedMotion]);

  // Independent depth response on fine-pointer + scroll (zero React churn)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    let scrollP = 0;
    let rafId = 0;
    let isVisible = true;
    const supportsFinePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: fine)').matches;

    const applyTransforms = () => {
      const p1 = computeDepthOffset(pointer.x, scrollP, 16, 68);
      const p2 = computeDepthOffset(pointer.x, scrollP, -18, 96);

      if (draftRef.current) {
        draftRef.current.style.transform = `translate3d(${p1.pointerPx * 0.55}px, ${p1.scrollPx * 0.65}px, 0)`;
      }
      if (monolithRef.current) {
        const py = pointer.y * -10;
        const rotY = pointer.x * 3.5;
        const rotX = pointer.y * -2.5;
        monolithRef.current.style.transform = `perspective(1200px) translate3d(${p2.pointerPx * 0.35}px, ${p2.scrollPx * 0.42 + py}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }
    };

    const tick = () => {
      rafId = 0;
      if (!isVisible) return;
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      applyTransforms();
      if (
        Math.abs(pointer.targetX - pointer.x) > 0.004 ||
        Math.abs(pointer.targetY - pointer.y) > 0.004
      ) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId && isVisible) rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      scrollP = computeSectionScrollProgress(rect.top, Math.max(rect.height, window.innerHeight * 1.4), window.innerHeight);
      scheduleTick();
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!supportsFinePointer) return;
      pointer.targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      scheduleTick();
    };

    const onMouseLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
      scheduleTick();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) scheduleTick();
      },
      { threshold: 0.02 }
    );
    observer.observe(section);

    window.addEventListener('scroll', onScroll, { passive: true });
    if (supportsFinePointer) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      window.addEventListener('mouseleave', onMouseLeave);
    }

    onScroll();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[96svh] flex items-center overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-8 bg-ground"
    >
      {/* Cool atmospheric wash + quiet architectural grid */}
      <div
        aria-hidden="true"
        className="sc-hero-atmosphere absolute inset-0 z-0 pointer-events-none"
      />
      <div
        ref={draftRef}
        aria-hidden="true"
        className="sc-draft-lines absolute -inset-12 z-0 pointer-events-none will-change-transform"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-7 text-left">
          <p className="text-sm font-medium text-ink-muted mb-5 sm:mb-6">
            {HERO_INTRO.eyebrow}
          </p>

          <h1
            aria-label={`${HERO_INTRO.headlineStart} ${ROTATING_LINES[phraseIndex]}`}
            className="text-[clamp(2.2rem,4.2vw,3.8rem)] leading-[1.08] tracking-[-0.03em] text-ink font-display font-bold"
          >
            <span className="block lg:whitespace-nowrap">
              {HERO_INTRO.headlineStart}
            </span>
            <span
              key={phraseIndex}
              aria-hidden="true"
              className="block text-accent-soft mt-1 min-h-[1.12em] sc-phrase-in"
            >
              {ROTATING_LINES[phraseIndex]}
            </span>
          </h1>

          <p className="sc-body text-base sm:text-lg text-ink-muted mt-7 sm:mt-8">
            {HERO_INTRO.subtitle}
          </p>

          <div className="mt-9 sm:mt-11 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
            <MagneticButton
              onClick={onOpenProjects}
              strength={0.18}
              className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 rounded-lg bg-accent text-ink font-semibold text-sm sm:text-base hover:brightness-110 transition-all duration-150 whitespace-nowrap cursor-pointer"
            >
              <span>Voir mes projets</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </MagneticButton>

            <a
              href="#contact"
              className="inline-flex items-center justify-center sm:justify-start min-h-[44px] py-2 text-sm sm:text-base font-medium text-ink underline underline-offset-8 decoration-ink/30 hover:decoration-accent-soft hover:text-accent-soft transition-colors duration-150 whitespace-nowrap self-center sm:self-auto"
            >
              Discuter de mon besoin
            </a>
          </div>

          <p className="mt-10 sm:mt-12 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-ink-muted">
            {HERO_INTRO.capabilities.map((cap, idx) => (
              <React.Fragment key={cap}>
                {idx > 0 && (
                  <span className="text-ink/25" aria-hidden="true">
                    ·
                  </span>
                )}
                <span>{cap}</span>
              </React.Fragment>
            ))}
          </p>
        </div>

        {/* Right focal plate: existing 4-step reliability flow */}
        <div className="lg:col-span-5 hidden sm:flex justify-center lg:justify-end">
          <div
            ref={monolithRef}
            aria-hidden="true"
            className="sc-plate w-full max-w-[390px] rounded-2xl p-7 will-change-transform"
          >
            <div className="flex items-center justify-between pb-5 border-b border-ink/10">
              <span className="font-display text-lg font-semibold text-ink">
                Logique de fiabilité
              </span>
              <ShieldCheck className="w-4 h-4 text-accent-soft shrink-0" />
            </div>

            <ol className="divide-y divide-ink/[0.08] mt-1">
              {HERO_INTRO.monolithFlow.map((step, idx) => (
                <li
                  key={step.label}
                  className="py-4 flex items-baseline justify-between gap-4"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm font-semibold text-accent-soft tabular-nums w-4">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-ink">
                      {step.label}
                    </span>
                  </div>
                  <span className="text-xs text-ink-muted text-right leading-snug">
                    {step.detail}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-5 pt-4 border-t border-ink/10 flex items-center justify-between text-xs text-ink-muted">
              <span>Conçu sur n8n</span>
              <span className="text-ink font-medium">Contrôle humain gardé</span>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-ink/10"
      />
    </section>
  );
};
