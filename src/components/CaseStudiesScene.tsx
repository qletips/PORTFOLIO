import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { computeTiltAndSpecular } from '../utils/workflowEngine';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ArchitectureModal } from './ArchitectureModal';

interface SpecularCardProps {
  study: CaseStudy;
  isFeatured?: boolean;
  onInspect: (study: CaseStudy) => void;
}

const SpecularCaseCard: React.FC<SpecularCardProps> = ({
  study,
  isFeatured = false,
  onInspect,
}) => {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el || reducedMotion) return;
    const rect = el.getBoundingClientRect();
    const { rotateX, rotateY, sheenX, sheenY } = computeTiltAndSpecular(
      e.clientX,
      e.clientY,
      rect,
      5.5
    );
    el.style.setProperty('--sheen-x', `${sheenX}%`);
    el.style.setProperty('--sheen-y', `${sheenY}%`);
    el.style.setProperty('--sheen-opacity', '1');
    el.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--sheen-opacity', '0');
    el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`specular-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between h-full will-change-transform ${
        isFeatured ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      <div className="relative z-10">
        <p className="text-xs font-medium text-cyanlaser tracking-wide mb-3">
          {study.sector}
        </p>

        <h3
          className={`font-bold tracking-[-0.025em] text-offwhite leading-[1.15] ${
            isFeatured ? 'text-2xl sm:text-3xl max-w-xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {study.title}
        </h3>

        <p
          className={`text-sm sm:text-base text-zinc-300 leading-relaxed mt-3.5 ${
            isFeatured ? 'max-w-2xl' : ''
          }`}
        >
          {study.summary}
        </p>

        {/* Aperçu rapide du flux sur la carte vedette */}
        {isFeatured && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-7 pt-6 border-t border-white/[0.08]">
            {study.nodes.map((node) => (
              <div key={node.step}>
                <div className="font-mono text-[11px] text-cyanlaser tabular-nums">
                  {node.step} · {node.latency}
                </div>
                <div className="text-xs font-medium text-offwhite mt-1 truncate">
                  {node.name}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-10 mt-8 pt-6 border-t border-white/[0.08]">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-6">
          <div className="flex items-baseline gap-7">
            <div>
              <div className="font-mono text-2xl font-semibold text-cyanlaser tabular-nums">
                {study.highlightMetric}
              </div>
              <div className="text-xs text-zinc-400 mt-1">{study.highlightLabel}</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-semibold text-offwhite tabular-nums">
                {study.secondaryMetric}
              </div>
              <div className="text-xs text-zinc-400 mt-1">{study.secondaryLabel}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onInspect(study)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.07] hover:bg-cyanlaser hover:text-obsidian text-offwhite font-semibold text-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <span>Voir l’architecture</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <p className="font-mono text-xs text-zinc-500">{study.stackLine}</p>
      </div>
    </article>
  );
};

export const CaseStudiesScene: React.FC = () => {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  return (
    <section
      id="projets"
      className="relative scroll-mt-20 py-24 sm:py-32 px-4 sm:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-18">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-cyanlaser tracking-wide mb-3">
              02. Études de cas orientées ROI
            </p>
            <h2 className="text-balance text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-offwhite leading-[1.08]">
              Systèmes déployés en production.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-sm leading-relaxed">
            Survolez une carte pour observer l’éclairage spéculaire et ouvrez l’inspecteur pour examiner chaque nœud.
          </p>
        </div>

        {/* Grille Bento asymétrique : vedette 2 cols + 2 cartes compactes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <SpecularCaseCard
            study={CASE_STUDIES[0]}
            isFeatured
            onInspect={setSelectedStudy}
          />
          <SpecularCaseCard
            study={CASE_STUDIES[1]}
            onInspect={setSelectedStudy}
          />
          <SpecularCaseCard
            study={CASE_STUDIES[2]}
            onInspect={setSelectedStudy}
          />
        </div>
      </div>

      <ArchitectureModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />
    </section>
  );
};
