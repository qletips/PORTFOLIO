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
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const draftRef = useRef<HTMLDivElement | null>(null);
  const monolithRef = useRef<HTMLDivElement | null>(null);

  const [phraseIndex, setPhraseIndex] = useState(0);

  // Rotation calme et éditoriale de la seconde ligne (Fraunces italic)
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

  // 4 plans de profondeur indépendants pilotés par scroll + pointeur fin (sans re-render React)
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
      const p0 = computeDepthOffset(pointer.x, scrollP, 12, 46);
      const p1 = computeDepthOffset(pointer.x, scrollP, 20, 82);
      const p2 = computeDepthOffset(pointer.x, scrollP, -24, 118);

      if (watermarkRef.current) {
        watermarkRef.current.style.transform = `translate3d(${p0.pointerPx}px, ${p0.scrollPx}px, 0)`;
      }
      if (draftRef.current) {
        draftRef.current.style.transform = `translate3d(${p1.pointerPx * 0.55}px, ${p1.scrollPx * 0.7}px, 0)`;
      }
      if (monolithRef.current) {
        const py = pointer.y * -14;
        const rotY = pointer.x * 4.5;
        const rotX = pointer.y * -3.5;
        monolithRef.current.style.transform = `perspective(1200px) translate3d(${p2.pointerPx * 0.45}px, ${p2.scrollPx * 0.52 + py}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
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
      {/* Plane 0: warm atmospheric glow & cropped serif monogram */}
      <div
        aria-hidden="true"
        className="sc-hero-atmosphere absolute inset-0 z-0 pointer-events-none"
      />
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="absolute -right-10 sm:right-6 top-16 sm:top-8 z-0 pointer-events-none select-none will-change-transform"
      >
        <span className="font-display italic font-semibold text-[clamp(14rem,30vw,28rem)] leading-none tracking-[-0.06em] text-ink/[0.028]">
          B
        </span>
      </div>

      {/* Plane 1: architectural drafting axis grid */}
      <div
        ref={draftRef}
        aria-hidden="true"
        className="sc-draft-lines absolute -inset-12 z-0 pointer-events-none will-change-transform"
      />

      {/* Asymmetric two-column editorial stage */}
      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Plane 3: Foreground editorial headline & CTA */}
        <div className="lg:col-span-7 text-left">
          <p className="text-xs sm:text-sm font-medium tracking-[0.06em] uppercase text-ink-muted mb-6 sm:mb-7">
            {HERO_INTRO.eyebrow}
          </p>

          <h1
            aria-label={`${HERO_INTRO.headlineStart} ${ROTATING_LINES[phraseIndex]}`}
            className="text-[clamp(2.2rem,4.25vw,3.85rem)] leading-[1.06] tracking-[-0.032em] text-ink"
          >
            <span className="block font-display font-semibold lg:whitespace-nowrap">
              {HERO_INTRO.headlineStart}
            </span>
            <span
              key={phraseIndex}
              aria-hidden="true"
              className="block font-display italic font-medium text-accent mt-1.5 min-h-[1.12em] sc-phrase-in"
            >
              {ROTATING_LINES[phraseIndex]}
            </span>
          </h1>

          <p className="sc-body text-base sm:text-lg text-ink-muted mt-7 sm:mt-8">
            {HERO_INTRO.subtitle}
          </p>

          <div className="mt-9 sm:mt-11 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <MagneticButton
              onClick={onOpenProjects}
              strength={0.2}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-accent text-ink-dark font-bold text-sm sm:text-base hover:brightness-105 transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              <span>Voir mes projets</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </MagneticButton>

            <a
              href="#contact"
              className="inline-flex items-center justify-center sm:justify-start py-3 text-sm sm:text-base font-medium text-ink border-b border-ink/30 hover:border-accent hover:text-accent transition-colors duration-200 whitespace-nowrap self-center sm:self-auto"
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

        {/* Plane 2: Independent focal slate monolith (structural diagram, zero fake data or project previews) */}
        <div className="lg:col-span-5 hidden sm:flex justify-center lg:justify-end">
          <div
            ref={monolithRef}
            aria-hidden="true"
            className="sc-plate w-full max-w-[390px] rounded-2xl p-7 will-change-transform"
          >
            <div className="flex items-center justify-between pb-5 border-b border-ink/10">
              <span className="font-display italic text-lg text-ink">
                Logique de fiabilité
              </span>
              <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
            </div>

            <ol className="divide-y divide-ink/[0.08] mt-1">
              {HERO_INTRO.monolithFlow.map((step, idx) => (
                <li
                  key={step.label}
                  className="py-4 flex items-baseline justify-between gap-4"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display italic text-sm text-accent tabular-nums w-4">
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

      {/* Bottom hairline seam into Act II */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ink/12 to-transparent"
      />
    </section>
  );
};
