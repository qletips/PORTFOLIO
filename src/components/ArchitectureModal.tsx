import React, { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { CaseStudy } from '../data/portfolioData';

interface ArchitectureModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ study, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!study) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/82 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="arch-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-reveal relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl optical-surface p-5 sm:p-7 border border-cyanlaser/30">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer l’inspecteur d’architecture"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-zinc-200 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <p className="text-xs font-medium text-cyanlaser tracking-wide mb-1.5 pr-12">
          {study.sector}
        </p>
        <h3
          id="arch-modal-title"
          className="text-xl sm:text-2xl font-bold tracking-tight text-offwhite pr-10"
        >
          {study.title}
        </h3>
        <p className="text-sm text-zinc-300 leading-relaxed mt-2.5">
          {study.architectureOverview}
        </p>

        {/* Résumé chiffré */}
        <div className="grid grid-cols-3 gap-4 py-4 my-4 border-y border-white/10">
          <div>
            <div className="font-mono text-lg font-semibold text-cyanlaser tabular-nums">
              {study.highlightMetric}
            </div>
            <div className="text-xs text-zinc-400 mt-0.5">{study.highlightLabel}</div>
          </div>
          <div>
            <div className="font-mono text-lg font-semibold text-offwhite tabular-nums">
              {study.latencyTotal}
            </div>
            <div className="text-xs text-zinc-400 mt-0.5">Exécution totale</div>
          </div>
          <div>
            <div className="font-mono text-lg font-semibold text-offwhite tabular-nums">
              {study.reliability}
            </div>
            <div className="text-xs text-zinc-400 mt-0.5">Fiabilité mesurée</div>
          </div>
        </div>

        {/* Topologie du pipeline */}
        <div className="space-y-3">
          <div className="text-xs font-medium text-zinc-400">
            Câblage technique et latence par nœud
          </div>

          <ol className="space-y-2.5">
            {study.nodes.map((node) => (
              <li
                key={node.step}
                className="relative flex items-start justify-between gap-4 pb-2.5 border-b border-white/[0.06] last:border-b-0 last:pb-0"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="font-mono text-xs text-cyanlaser tabular-nums pt-0.5 shrink-0">
                    {node.step}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-offwhite">{node.name}</div>
                    <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-zinc-300 tabular-nums shrink-0 pt-0.5">
                  {node.latency}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mt-4 pt-4 border-t border-white/10">
          <strong className="text-offwhite font-semibold">Impact métier : </strong>
          {study.roiSummary}
        </p>

        <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-zinc-400 truncate">
            {study.stackLine}
          </span>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-offwhite text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Fermer
            </button>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyanlaser text-obsidian text-sm font-bold hover:brightness-105 transition-colors whitespace-nowrap"
            >
              <span>Discuter d’un cas</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
