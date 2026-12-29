import React, { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const input = document.createElement('textarea');
        input.value = CONTACT_EMAIL;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer
      id="contact"
      className="relative py-24 sm:py-32 px-4 sm:px-8 border-t border-white/10 bg-[#040406]"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs sm:text-sm font-medium text-cyanlaser tracking-wide mb-4">
          04. Contact &amp; audit offert
        </p>

        <h2 className="text-balance text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.035em] text-offwhite leading-[1.06]">
          Prêt à automatiser votre croissance ?
        </h2>

        <p className="text-zinc-300 text-base sm:text-lg max-w-xl mx-auto mt-6 mb-10 leading-relaxed">
          Échangeons sur vos processus manuels critiques. Un premier diagnostic technique permet d’identifier vos gains rapides en ROI.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <MagneticButton
            href={`mailto:${CONTACT_EMAIL}`}
            strength={0.22}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-offwhite text-obsidian font-bold text-sm sm:text-base hover:bg-cyanlaser transition-colors duration-150 whitespace-nowrap"
          >
            <span>Réserver un appel</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </MagneticButton>

          <button
            type="button"
            onClick={handleCopyEmail}
            data-testid="copy-email-btn"
            aria-label={`Copier l'adresse email ${CONTACT_EMAIL}`}
            className={`inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-mono text-sm transition-all duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap min-h-[56px] ${
              copied
                ? 'bg-emerald-400/12 border border-emerald-400/50 text-emerald-300'
                : 'optical-surface text-offwhite hover:border-cyanlaser/45'
            }`}
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-300 check-pop shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4 text-cyanlaser shrink-0" aria-hidden="true" />
            )}
            <span aria-live="polite">
              {copied ? 'Email copié' : CONTACT_EMAIL}
            </span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10 text-xs text-zinc-400">
          <div>© 2026 Ben Balona — Ingénierie d’automatisation &amp; Systèmes IA</div>
          <div className="flex items-center gap-6">
            <a href="#architecture" className="hover:text-offwhite transition-colors">
              Architecture
            </a>
            <a href="#projets" className="hover:text-offwhite transition-colors">
              Études de cas
            </a>
            <a href="#hero" className="hover:text-cyanlaser transition-colors">
              Haut de page
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
