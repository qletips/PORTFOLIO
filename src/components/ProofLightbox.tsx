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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/90 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-reveal relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl optical-surface p-5 sm:p-8 border border-cyanlaser/30">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer l’aperçu complet"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.16] flex items-center justify-center text-offwhite transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <p className="text-xs font-medium text-cyanlaser mb-1 pr-12">{proof.kicker}</p>
        <h3 id="lightbox-title" className="text-2xl sm:text-3xl font-bold text-offwhite pr-12">
          {proof.title}
        </h3>
        <p className="text-sm sm:text-base text-zinc-300 mt-3 mb-6 leading-relaxed max-w-3xl">
          {proof.fullDescription}
        </p>

        {/* Rappel de floutage : masquer emails, identifiants et clés avant publication de captures clients réels */}
        <div className="rounded-2xl overflow-hidden bg-[#F4F4F5] border border-white/10">
          <img
            src={proof.imageSrc}
            alt={proof.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-auto block"
          />
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-5 border-t border-white/10">
          {proof.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
              <Check className="w-4 h-4 text-cyanlaser shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-6 pt-5 border-t border-white/10">
          <p className="text-xs text-zinc-400">{proof.flowSummary}</p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-400 text-obsidian text-sm font-semibold hover:brightness-105 transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp ({WHATSAPP_DISPLAY})</span>
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Projet similaire : ${proof.title}`)}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-offwhite text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-cyanlaser shrink-0" aria-hidden="true" />
              <span>Email</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-white/15 hover:border-white/30 text-zinc-200 hover:text-offwhite text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
