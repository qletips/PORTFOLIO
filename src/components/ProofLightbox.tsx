import React, { useEffect, useRef } from 'react';
import { Check, Mail, MessageCircle, X } from 'lucide-react';
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  type N8nProofCase,
} from '../data/portfolioData';
import { buildWhatsAppHref } from '../utils/contactForm';

interface ProofLightboxProps {
  proof: N8nProofCase | null;
  onClose: () => void;
}

export const ProofLightbox: React.FC<ProofLightboxProps> = ({ proof, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!proof) return;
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
  }, [proof, onClose]);

  if (!proof) return null;

  const whatsappHref = buildWhatsAppHref(
    WHATSAPP_NUMBER,
    `Bonjour Ben, j’aimerais discuter d’un projet similaire à "${proof.title}".`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ground/92 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-reveal relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl sc-plate p-5 sm:p-8 border border-accent-soft/30">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer l’aperçu complet"
          className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-ink/10 hover:bg-ink/20 flex items-center justify-center text-ink transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <p className="text-xs font-medium text-accent-soft mb-2 pr-12">
          {proof.kicker}
        </p>
        <h3 id="lightbox-title" className="font-display text-2xl sm:text-3xl font-bold text-ink pr-12">
          {proof.title}
        </h3>
        <p className="sc-body text-sm sm:text-base text-ink-muted mt-3 mb-6">
          {proof.fullDescription}
        </p>

        {/* Rappel de floutage : masquer emails, identifiants et clés avant publication de captures clients réels */}
        <div className="rounded-xl overflow-hidden bg-band border border-ink/10">
          <img
            src={proof.imageSrc}
            alt={proof.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-auto block"
          />
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-5 border-t border-ink/10">
          {proof.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-ink/90">
              <Check className="w-4 h-4 text-accent-soft shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-6 pt-5 border-t border-ink/10">
          <p className="text-xs text-ink-muted">{proof.flowSummary}</p>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-whatsapp text-ink text-sm font-semibold hover:brightness-110 transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Projet similaire : ${proof.title}`)}`}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-ink/10 hover:bg-ink/20 text-ink text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-accent-soft shrink-0" aria-hidden="true" />
              <span>Email</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-lg border border-ink/15 hover:border-ink/35 text-ink-muted hover:text-ink text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
