import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Eye, Globe, ImageOff, Maximize2 } from 'lucide-react';
import {
  LIVE_SHOWCASES,
  N8N_PROOF_CASES,
  type LiveShowcase,
  type N8nProofCase,
} from '../data/portfolioData';
import { computeTiltAndSpecular } from '../utils/workflowEngine';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ProofLightbox } from './ProofLightbox';
import { ShowcasePreviewModal } from './ShowcasePreviewModal';

interface ProofCardProps {
  proof: N8nProofCase;
  onExpand: (proof: N8nProofCase) => void;
}

const N8nProofCard: React.FC<ProofCardProps> = ({ proof, onExpand }) => {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el || reducedMotion) return;
    const rect = el.getBoundingClientRect();
    const { rotateX, rotateY, sheenX, sheenY } = computeTiltAndSpecular(
      e.clientX,
      e.clientY,
      rect,
      4
    );
    el.style.setProperty('--sheen-x', `${sheenX}%`);
    el.style.setProperty('--sheen-y', `${sheenY}%`);
    el.style.setProperty('--sheen-opacity', '1');
    el.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--sheen-opacity', '0');
    el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-testid={`proof-card-${proof.id}`}
      className="specular-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between h-full will-change-transform"
    >
      <div className="relative z-10">
        {/* Aperçu de la première partie de la capture n8n */}
        {/* Rappel floutage : avant de remplacer par une capture client en production, flouter les emails, IDs Telegram, URLs privées et jetons. */}
        <button
          type="button"
          onClick={() => onExpand(proof)}
          aria-label={`Aperçu complet : ${proof.title}`}
          className="group relative block w-full h-52 sm:h-56 rounded-2xl overflow-hidden bg-[#F4F4F5] border border-white/15 cursor-pointer text-left"
        >
          {imgFailed ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#121218] text-zinc-400 p-6">
              <ImageOff className="w-6 h-6" aria-hidden="true" />
              <span className="text-xs text-center">{proof.title}</span>
            </div>
          ) : (
            <img
              src={proof.imageSrc}
              alt={proof.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-left-top block transition-transform duration-300 group-hover:scale-[1.03]"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian/80 via-obsidian/25 to-transparent pointer-events-none"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-obsidian/90 text-offwhite text-xs font-medium backdrop-blur-sm">
            <Maximize2 className="w-3.5 h-3.5 text-cyanlaser" aria-hidden="true" />
            <span>Agrandir</span>
          </span>
        </button>

        <div className="mt-5">
          <p className="text-xs font-medium text-cyanlaser tracking-wide mb-1.5">
            {proof.kicker}
          </p>
          <h3 className="text-balance text-xl font-bold tracking-[-0.02em] text-offwhite leading-[1.2]">
            {proof.title}
          </h3>
          <p className="text-sm text-zinc-300 mt-2.5 leading-relaxed">
            {proof.previewSummary}
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onExpand(proof)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.09] hover:bg-cyanlaser hover:text-obsidian text-offwhite text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
        >
          <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Aperçu complet</span>
        </button>
      </div>
    </article>
  );
};

interface ShowcaseCardProps {
  project: LiveShowcase;
  onPreview: (project: LiveShowcase) => void;
}

const LiveShowcaseCard: React.FC<ShowcaseCardProps> = ({ project, onPreview }) => {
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
      4.5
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

  const hostLabel = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-testid={`showcase-card-${project.id}`}
      className="specular-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between h-full will-change-transform"
    >
      <div className="relative z-10">
        {/* Bandeau compact aperçu site web */}
        <div className="rounded-2xl bg-[#0D0D13] border border-white/10 p-4 mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-cyanlaser/10 flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4 text-cyanlaser" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-mono text-zinc-200 truncate">{hostLabel}</p>
              <p className="text-[11px] text-zinc-400 mt-0.5">{project.previewHint}</p>
            </div>
          </div>
          <span className="text-xs font-medium text-emerald-300 shrink-0">
            {project.statusLabel}
          </span>
        </div>

        <p className="text-xs font-medium tracking-wide mb-1.5 text-cyanlaser">
          {project.kicker}
        </p>
        <h3 className="text-balance text-2xl font-bold tracking-[-0.025em] text-offwhite leading-[1.18]">
          {project.title}
        </h3>
        <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
          {project.previewSummary}
        </p>
      </div>

      <div className="relative z-10 mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onPreview(project)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/[0.09] hover:bg-white/[0.16] text-offwhite font-semibold text-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <Eye className="w-4 h-4 text-cyanlaser shrink-0" aria-hidden="true" />
          <span>Aperçu complet</span>
        </button>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cyanlaser text-obsidian font-semibold text-sm hover:brightness-105 cta-glow transition-colors duration-150 whitespace-nowrap"
        >
          <span>{project.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

interface CaseStudiesSceneProps {
  onBackHome: () => void;
}

export const CaseStudiesScene: React.FC<CaseStudiesSceneProps> = ({ onBackHome }) => {
  const [selectedProof, setSelectedProof] = useState<N8nProofCase | null>(null);
  const [selectedShowcase, setSelectedShowcase] = useState<LiveShowcase | null>(null);

  return (
    <section
      id="projets"
      className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 px-4 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-300 hover:text-cyanlaser transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Retour à l’accueil</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-cyanlaser tracking-wide mb-3">
              Onglet Projets
            </p>
            <h1 className="text-balance text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-offwhite leading-[1.08]">
              Scénarios n8n &amp; sites web réalisés.
            </h1>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-sm leading-relaxed">
            Aperçu rapide de la première partie sur chaque carte. Cliquez sur « Aperçu complet » pour afficher la version intégrale.
          </p>
        </div>

        {/* 3 captures réelles n8n (aperçu recadré → plein écran complet) */}
        <div>
          <p className="text-xs font-medium text-zinc-400 mb-5">
            Automatisations réalisées sur n8n
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {N8N_PROOF_CASES.map((proof) => (
              <N8nProofCard
                key={proof.id}
                proof={proof}
                onExpand={setSelectedProof}
              />
            ))}
          </div>
        </div>

        {/* Sites web réalisés : Terroir & Braise + Status */}
        <div className="mt-16 pt-12 border-t border-white/[0.08]">
          <p className="text-xs font-medium text-zinc-400 mb-5">
            Sites web en ligne
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {LIVE_SHOWCASES.map((project) => (
              <LiveShowcaseCard
                key={project.id}
                project={project}
                onPreview={setSelectedShowcase}
              />
            ))}
          </div>
        </div>
      </div>

      <ProofLightbox
        proof={selectedProof}
        onClose={() => setSelectedProof(null)}
      />
      <ShowcasePreviewModal
        project={selectedShowcase}
        onClose={() => setSelectedShowcase(null)}
      />
    </section>
  );
};
