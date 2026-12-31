import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Eye, Globe, ImageOff, Maximize2, MessageCircle } from 'lucide-react';
import {
  LIVE_SHOWCASES,
  N8N_PROOF_CASES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  type LiveShowcase,
  type N8nProofCase,
} from '../data/portfolioData';
import { buildWhatsAppHref } from '../utils/contactForm';
import { ProofLightbox } from './ProofLightbox';
import { ShowcasePreviewModal } from './ShowcasePreviewModal';

type ProjectFilter = 'all' | 'n8n' | 'web';

interface ProofCardProps {
  proof: N8nProofCase;
  featured?: boolean;
  onExpand: (proof: N8nProofCase) => void;
}

const N8nProofCard: React.FC<ProofCardProps> = ({ proof, featured = false, onExpand }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      data-testid={`proof-card-${proof.id}`}
      className={`sc-plate rounded-2xl flex flex-col justify-between h-full ${
        featured ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:gap-8 p-5 sm:p-7' : 'p-5 sm:p-6'
      }`}
    >
      {/* Aperçu de la première partie de la capture n8n */}
      {/* Rappel floutage : avant de remplacer par une capture client en production, flouter les emails, IDs Telegram, URLs privées et jetons. */}
      <div className={featured ? 'lg:col-span-7 flex flex-col' : ''}>
        <button
          type="button"
          onClick={() => onExpand(proof)}
          aria-label={`Aperçu complet : ${proof.title}`}
          className={`group relative block w-full rounded-xl overflow-hidden bg-[#F4F2EE] border border-ink/10 cursor-pointer text-left ${
            featured ? 'h-56 sm:h-72 lg:h-full lg:min-h-[280px]' : 'h-52 sm:h-56'
          }`}
        >
          {imgFailed ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-surface text-ink-muted p-6">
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
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ground/80 via-ground/25 to-transparent pointer-events-none"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ground/90 text-ink text-xs font-medium backdrop-blur-sm">
            <Maximize2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>Agrandir</span>
          </span>
        </button>
      </div>

      <div
        className={`flex flex-col justify-between ${
          featured ? 'lg:col-span-5 mt-5 lg:mt-0 lg:py-2' : 'mt-5 flex-1'
        }`}
      >
        <div>
          <p className="text-xs font-medium tracking-[0.06em] uppercase text-accent mb-2">
            {proof.kicker}
          </p>
          <h3
            className={`font-display text-balance font-semibold tracking-[-0.02em] text-ink leading-[1.15] ${
              featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {proof.title}
          </h3>
          <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
            {proof.previewSummary}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-ink/10 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onExpand(proof)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink/[0.08] hover:bg-accent hover:text-ink-dark text-ink text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Aperçu complet</span>
          </button>
        </div>
      </div>
    </article>
  );
};

interface ShowcaseCardProps {
  project: LiveShowcase;
  onPreview: (project: LiveShowcase) => void;
}

const LiveShowcaseCard: React.FC<ShowcaseCardProps> = ({ project, onPreview }) => {
  const hostLabel = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <article
      data-testid={`showcase-card-${project.id}`}
      className="sc-plate rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full"
    >
      <div>
        <div className="flex items-center justify-between gap-3 pb-5 mb-5 border-b border-ink/10">
          <div className="flex items-center gap-3 min-w-0">
            <Globe className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span className="text-xs text-ink-muted truncate">{hostLabel}</span>
          </div>
          <span className="text-xs font-medium text-whatsapp shrink-0">
            {project.statusLabel}
          </span>
        </div>

        <p className="text-xs font-medium tracking-[0.06em] uppercase text-accent mb-2">
          {project.kicker}
        </p>
        <h3 className="font-display text-balance text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink leading-[1.15]">
          {project.title}
        </h3>
        <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
          {project.previewSummary}
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-ink/10 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onPreview(project)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-ink/[0.08] hover:bg-ink/[0.15] text-ink font-semibold text-sm transition-colors duration-200 cursor-pointer whitespace-nowrap"
        >
          <Eye className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          <span>Aperçu complet</span>
        </button>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-ink-dark font-bold text-sm hover:brightness-105 transition-all duration-200 whitespace-nowrap"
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
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [selectedProof, setSelectedProof] = useState<N8nProofCase | null>(null);
  const [selectedShowcase, setSelectedShowcase] = useState<LiveShowcase | null>(null);

  const showN8n = projectFilter === 'all' || projectFilter === 'n8n';
  const showWeb = projectFilter === 'all' || projectFilter === 'web';
  const similarProjectHref = buildWhatsAppHref(
    WHATSAPP_NUMBER,
    'Bonjour Ben, j’ai vu vos réalisations et j’aimerais discuter d’un projet similaire.'
  );

  const filterOptions: Array<{ id: ProjectFilter; label: string; count: number }> = [
    { id: 'all', label: 'Tous', count: N8N_PROOF_CASES.length + LIVE_SHOWCASES.length },
    { id: 'n8n', label: 'Scénarios n8n', count: N8N_PROOF_CASES.length },
    { id: 'web', label: 'Sites web', count: LIVE_SHOWCASES.length },
  ];

  return (
    <section
      id="projets"
      className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 px-4 sm:px-8 bg-ground"
    >
      <div className="max-w-6xl mx-auto">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-ink-muted hover:text-accent transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Retour à l’accueil</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-[0.08em] uppercase text-accent mb-3">
              Onglet Projets
            </p>
            <h1 className="font-display text-balance text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-ink leading-[1.05]">
              Scénarios n8n &amp; <em className="italic font-normal text-accent">sites web</em> réalisés.
            </h1>
          </div>
          <p className="text-sm sm:text-base text-ink-muted max-w-sm leading-relaxed">
            Aperçu rapide de la première partie sur chaque carte. Cliquez sur « Aperçu complet » pour afficher la version intégrale.
          </p>
        </div>

        {/* Underline editorial filters (zero pill clutter) */}
        <div
          role="group"
          aria-label="Filtrer les projets"
          className="flex flex-wrap items-center gap-6 mb-12 border-b border-ink/12"
        >
          {filterOptions.map((opt) => {
            const isActive = projectFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setProjectFilter(opt.id)}
                className={`relative inline-flex items-baseline gap-2 pb-3.5 text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap border-b-2 -mb-px ${
                  isActive
                    ? 'text-ink border-accent'
                    : 'text-ink-muted border-transparent hover:text-ink'
                }`}
              >
                <span>{opt.label}</span>
                <span className="text-xs font-normal tabular-nums text-ink-muted">
                  {opt.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3 captures réelles n8n (grille asymétrique éditoriale) */}
        {showN8n && (
          <div data-testid="projects-section-n8n">
            <p className="text-xs uppercase tracking-[0.08em] text-ink-muted mb-6">
              Automatisations réalisées sur n8n
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {N8N_PROOF_CASES.map((proof, idx) => (
                <N8nProofCard
                  key={proof.id}
                  proof={proof}
                  featured={idx === 0}
                  onExpand={setSelectedProof}
                />
              ))}
            </div>
          </div>
        )}

        {/* Sites web réalisés : Terroir & Braise + Status */}
        {showWeb && (
          <div
            data-testid="projects-section-web"
            className={showN8n ? 'mt-16 pt-12 border-t border-ink/12' : ''}
          >
            <p className="text-xs uppercase tracking-[0.08em] text-ink-muted mb-6">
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
        )}

        {/* CTA diagnostic direct */}
        <div
          data-testid="projects-cta-strip"
          className="mt-16 pt-10 border-t border-ink/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div className="max-w-lg">
            <p className="text-xs uppercase tracking-[0.08em] text-accent mb-2">
              Un besoin similaire ?
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-ink">
              Décrivez-moi votre tâche répétitive ou votre idée de site.
            </h2>
            <p className="text-sm text-ink-muted mt-2 leading-relaxed">
              Réponse directe sur WhatsApp au {WHATSAPP_DISPLAY}, sans engagement.
            </p>
          </div>
          <a
            href={similarProjectHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-accent text-ink-dark font-bold text-sm hover:brightness-105 transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Écrire sur WhatsApp</span>
          </a>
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
