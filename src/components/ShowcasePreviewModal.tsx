import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Mail, MessageCircle, X } from 'lucide-react';
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  type LiveShowcase,
} from '../data/portfolioData';
import { buildWhatsAppHref } from '../utils/contactForm';

interface ShowcasePreviewModalProps {
  project: LiveShowcase | null;
  onClose: () => void;
}

export const ShowcasePreviewModal: React.FC<ShowcasePreviewModalProps> = ({
  project,
  onClose,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  const whatsappHref = buildWhatsAppHref(
    WHATSAPP_NUMBER,
    `Bonjour Ben, j’aimerais discuter d’un site similaire à "${project.title}".`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ground/92 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="showcase-preview-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-reveal relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl sc-plate p-5 sm:p-8 border border-accent/30">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer l’aperçu du site"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-ink/10 hover:bg-ink/20 flex items-center justify-center text-ink transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <p className="text-xs uppercase tracking-[0.08em] font-medium text-accent mb-2 pr-12">
          {project.statusLabel} · {project.kicker}
        </p>
        <h3
          id="showcase-preview-title"
          className="font-display text-2xl sm:text-3xl font-semibold text-ink pr-12"
        >
          {project.title}
        </h3>
        <p className="sc-body text-sm sm:text-base text-ink-muted mt-3 mb-5">
          {project.fullDescription}
        </p>

        <div className="rounded-xl overflow-hidden border border-ink/15 bg-ground">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-surface border-b border-ink/10 text-xs">
            <span className="text-ink-muted truncate">{project.liveUrl}</span>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-accent hover:text-ink font-medium whitespace-nowrap"
            >
              <span>Ouvrir dans un nouvel onglet</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <iframe
            src={project.liveUrl}
            title={`Aperçu complet : ${project.title}`}
            className="w-full h-[58vh] min-h-[420px] bg-white"
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        </div>

        <p className="text-xs text-ink-muted mt-3">
          Si l’aperçu intégré est restreint par votre navigateur, utilisez le bouton « Ouvrir le site ».
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-5 border-t border-ink/10">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-ink-dark text-sm font-bold hover:brightness-105 transition-all whitespace-nowrap"
            >
              <span>{project.ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-whatsapp text-ink text-sm font-semibold hover:brightness-105 transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp ({WHATSAPP_DISPLAY})</span>
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Projet web : ${project.title}`)}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink/10 hover:bg-ink/20 text-ink text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-ink/15 hover:border-ink/35 text-ink-muted hover:text-ink text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
