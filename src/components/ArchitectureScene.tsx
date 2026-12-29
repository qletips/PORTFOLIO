import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Cpu, GitBranch, Zap } from 'lucide-react';
import { PIPELINE_STAGES, type PipelineStage } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const STAGE_ICONS: Record<PipelineStage['key'], React.FC<{ className?: string }>> = {
  trigger: Zap,
  process: GitBranch,
  agent: Cpu,
  output: CheckCircle2,
};

const CUMULATIVE_LATENCIES = [18, 60, 250, 314];

export const ArchitectureScene: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const tracePathRef = useRef<SVGPathElement | null>(null);
  const traceGlowRef = useRef<SVGPathElement | null>(null);
  const headDotRef = useRef<SVGCircleElement | null>(null);

  const [scrollRatio, setScrollRatio] = useState(reducedMotion ? 1 : 0);

  useEffect(() => {
    const section = sectionRef.current;
    const pathEl = tracePathRef.current;
    const glowEl = traceGlowRef.current;
    const headEl = headDotRef.current;
    if (!section || !pathEl || !glowEl || !headEl) return;

    const totalLength = pathEl.getTotalLength();

    if (reducedMotion) {
      pathEl.style.strokeDasharray = `${totalLength}`;
      pathEl.style.strokeDashoffset = '0';
      glowEl.style.strokeDasharray = `${totalLength}`;
      glowEl.style.strokeDashoffset = '0';
      headEl.setAttribute('cx', '1060');
      setScrollRatio(1);
      return;
    }

    pathEl.style.strokeDasharray = `${totalLength}`;
    pathEl.style.strokeDashoffset = `${totalLength}`;
    glowEl.style.strokeDasharray = `${totalLength}`;
    glowEl.style.strokeDashoffset = `${totalLength}`;

    const ctx = gsap.context(() => {
      const triggerObj = ScrollTrigger.create({
        trigger: section,
        start: 'top 76%',
        end: 'bottom 78%',
        scrub: 0.65,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));
          const offset = totalLength * (1 - p);
          pathEl.style.strokeDashoffset = `${offset}`;
          glowEl.style.strokeDashoffset = `${offset}`;

          const point = pathEl.getPointAtLength(totalLength * p);
          headEl.setAttribute('cx', String(point.x));
          headEl.setAttribute('cy', String(point.y));
          headEl.style.opacity = p > 0.02 ? '1' : '0';

          setScrollRatio(p);
        },
      });

      return () => {
        triggerObj.kill();
      };
    }, section);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  const activeStageIndex = reducedMotion
    ? 3
    : Math.min(3, Math.floor(scrollRatio * 4.05));
  const cumulativeMs = reducedMotion
    ? 314
    : Math.round(scrollRatio * 314);

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative scroll-mt-20 py-24 sm:py-32 px-4 sm:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-20">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-cyanlaser tracking-wide mb-3">
              01. Architecture &amp; exécution
            </p>
            <h2 className="text-balance text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-offwhite leading-[1.08]">
              Du signal brut à l’action autonome.
            </h2>
            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed mt-5">
              Chaque flux suit une chaîne déterministe où chaque étape affiche sa latence cible et son impact mesurable.
            </p>
          </div>

          {/* Lecture synthétique synchronisée au scroll */}
          <div className="flex items-center gap-8 border-t lg:border-t-0 lg:border-l border-white/10 pt-5 lg:pt-0 lg:pl-8 shrink-0">
            <div>
              <div
                data-testid="arch-cumulative-latency"
                className="font-mono text-2xl sm:text-3xl font-semibold text-cyanlaser tabular-nums"
              >
                {cumulativeMs} ms
              </div>
              <div className="text-xs text-zinc-400 mt-1">Latence cumulée</div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-offwhite tabular-nums">
                {activeStageIndex + 1}/4
              </div>
              <div className="text-xs text-zinc-400 mt-1">Étapes synchronisées</div>
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Tracé lumineux horizontal synchronisé GSAP ScrollTrigger */}
          <div className="hidden lg:block mb-7 px-2" aria-hidden="true">
            <svg className="w-full h-10 overflow-visible" viewBox="0 0 1200 40" fill="none">
              <defs>
                <filter id="beamBlur" x="-10%" y="-80%" width="120%" height="260%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
              </defs>
              {/* Rail passif */}
              <path
                d="M 140 20 L 1060 20"
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Halo doux */}
              <path
                ref={traceGlowRef}
                d="M 140 20 L 1060 20"
                stroke="#00F0FF"
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.35"
                filter="url(#beamBlur)"
              />
              {/* Tracé net principal */}
              <path
                ref={tracePathRef}
                d="M 140 20 L 1060 20"
                stroke="#00F0FF"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Marqueurs d'étape alignés sur les 4 colonnes */}
              {[140, 446, 753, 1060].map((cx, i) => {
                const isLit = reducedMotion || scrollRatio >= i * 0.28;
                return (
                  <g key={cx}>
                    <circle
                      cx={cx}
                      cy="20"
                      r={isLit ? 6 : 4}
                      fill={isLit ? '#050507' : '#131318'}
                      stroke={isLit ? '#00F0FF' : 'rgba(255,255,255,0.28)'}
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
              {/* Tête lumineuse mobile */}
              <circle
                ref={headDotRef}
                cx="140"
                cy="20"
                r="4.5"
                fill="#FFFFFF"
                style={{ opacity: reducedMotion ? 1 : 0 }}
              />
            </svg>
          </div>

          {/* 4 Étapes du pipeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PIPELINE_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.key];
              const isHighlighted = reducedMotion || scrollRatio >= idx * 0.24 - 0.02;
              return (
                <article
                  key={stage.key}
                  data-stage-active={isHighlighted ? 'true' : 'false'}
                  className={`arch-step-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[260px] transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-[#101016] border border-cyanlaser/35'
                      : 'bg-[#0C0C10] border border-white/[0.08]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors duration-300 ${
                          isHighlighted ? 'text-cyanlaser' : 'text-zinc-500'
                        }`}
                      >
                        Étape {stage.index}
                      </span>
                      <Icon
                        className={`w-5 h-5 transition-colors duration-300 ${
                          isHighlighted ? 'text-cyanlaser' : 'text-zinc-500'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-offwhite mb-2.5">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">{stage.summary}</p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-white/[0.08] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-400">Latence</span>
                      <span className="font-mono text-offwhite tabular-nums">
                        {stage.latency} <span className="text-zinc-500">({CUMULATIVE_LATENCIES[idx]} ms)</span>
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-400">Impact</span>
                      <span className={isHighlighted ? 'text-cyanlaser font-medium' : 'text-zinc-300'}>
                        {stage.impact}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-zinc-500 pt-1">{stage.stack}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
