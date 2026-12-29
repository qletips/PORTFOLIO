import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Mail, MessageCircle, RotateCcw, Send } from 'lucide-react';
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/portfolioData';
import {
  buildMailtoHref,
  buildWhatsAppHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/contactForm';
import type { ActiveTab } from './Navbar';
import { MagneticButton } from './MagneticButton';

interface ContactFooterProps {
  onSelectTab: (tab: ActiveTab, sectionId?: string) => void;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  need: '',
};

export const ContactFooter: React.FC<ContactFooterProps> = ({ onSelectTab }) => {
  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);
  const [submittedWhatsAppHref, setSubmittedWhatsAppHref] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string>('');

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

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedHref(null);
      setSubmittedWhatsAppHref(null);
      return;
    }

    setErrors({});
    const cleanName = values.name.trim();
    const cleanNeed = values.need.trim();
    setSubmittedName(cleanName);
    setSubmittedHref(buildMailtoHref(CONTACT_EMAIL, values));
    setSubmittedWhatsAppHref(
      buildWhatsAppHref(
        WHATSAPP_NUMBER,
        `Bonjour Ben, je suis ${cleanName} (${values.email.trim()}). Mon besoin : ${cleanNeed}`
      )
    );
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedHref(null);
    setSubmittedWhatsAppHref(null);
    setSubmittedName('');
  };

  const directWhatsAppHref = buildWhatsAppHref(
    WHATSAPP_NUMBER,
    'Bonjour Ben, j’aimerais discuter d’un projet.'
  );

  return (
    <footer
      id="contact"
      className="relative scroll-mt-20 py-24 sm:py-32 px-4 sm:px-8 border-t border-white/10 bg-[#040406]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          {/* Coordonnées directes : WhatsApp + Email */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-cyanlaser tracking-wide mb-4">
              Contact
            </p>

            <h2 className="text-balance text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-offwhite leading-[1.06]">
              Parlons de votre prochain projet.
            </h2>

            <p className="text-zinc-300 text-base sm:text-lg mt-6 leading-relaxed max-w-md">
              Contactez-moi directement sur WhatsApp ou par email pour discuter de votre besoin.
            </p>

            <div className="mt-9 flex flex-col items-stretch sm:items-start gap-3.5">
              <MagneticButton
                href={directWhatsAppHref}
                strength={0.22}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:min-w-[272px] rounded-2xl bg-emerald-400 text-obsidian font-bold text-sm sm:text-base hover:brightness-105 transition-all duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
              </MagneticButton>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:min-w-[272px] rounded-2xl bg-offwhite text-obsidian font-bold text-sm sm:text-base hover:bg-cyanlaser transition-colors duration-150 whitespace-nowrap"
              >
                <span>M’écrire par email</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                data-testid="copy-email-btn"
                aria-label={`Copier l'adresse email ${CONTACT_EMAIL}`}
                className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:min-w-[272px] rounded-2xl font-mono text-sm transition-all duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap min-h-[50px] ${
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
          </div>

          {/* Formulaire court */}
          <div className="lg:col-span-7">
            <div className="optical-surface rounded-3xl p-6 sm:p-9">
              {submittedHref && submittedWhatsAppHref ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="contact-confirmation"
                  className="py-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-emerald-400/12 border border-emerald-400/35 flex items-center justify-center mb-5">
                    <Check className="w-5 h-5 text-emerald-300 check-pop" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-offwhite">
                    Merci {submittedName}, votre message est prêt.
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mt-3 max-w-lg">
                    Choisissez comment l’envoyer vers <span className="text-offwhite font-mono">{CONTACT_EMAIL}</span> ou WhatsApp <span className="text-offwhite font-mono">{WHATSAPP_DISPLAY}</span>.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <a
                      href={submittedWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="whatsapp-launch-link"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-emerald-400 text-obsidian font-bold text-sm hover:brightness-105 transition-all"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Envoyer sur WhatsApp</span>
                    </a>
                    <a
                      href={submittedHref}
                      data-testid="mailto-launch-link"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-cyanlaser text-obsidian font-bold text-sm hover:bg-offwhite transition-colors"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Ouvrir dans ma messagerie</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-white/15 text-zinc-200 hover:text-offwhite hover:border-white/30 text-sm font-medium transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Nouveau message</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="mb-2">
                    <h3 className="text-lg sm:text-xl font-semibold text-offwhite">
                      Préparer votre demande en 30 secondes
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      Envoyez ensuite votre demande par email ou directement sur WhatsApp.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-200 mb-2"
                      >
                        Nom
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Votre prénom ou nom"
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={errors.name ? 'true' : 'false'}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full rounded-xl bg-[#0B0B10] border px-4 py-3 text-sm text-offwhite placeholder:text-zinc-500 focus:outline-none focus:ring-2 transition-colors ${
                          errors.name
                            ? 'border-rose-400/70 focus:ring-rose-400/30'
                            : 'border-white/12 focus:border-cyanlaser/60 focus:ring-cyanlaser/20'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="text-xs text-rose-300 mt-1.5">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-200 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="vous@entreprise.fr"
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full rounded-xl bg-[#0B0B10] border px-4 py-3 text-sm text-offwhite placeholder:text-zinc-500 focus:outline-none focus:ring-2 transition-colors ${
                          errors.email
                            ? 'border-rose-400/70 focus:ring-rose-400/30'
                            : 'border-white/12 focus:border-cyanlaser/60 focus:ring-cyanlaser/20'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="text-xs text-rose-300 mt-1.5">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-need"
                      className="block text-xs font-medium text-zinc-200 mb-2"
                    >
                      Votre besoin en une phrase
                    </label>
                    <textarea
                      id="contact-need"
                      name="need"
                      rows={4}
                      placeholder="Ex. : Créer un site web clair ou automatiser le tri de mes demandes..."
                      value={values.need}
                      onChange={(e) => handleFieldChange('need', e.target.value)}
                      aria-invalid={errors.need ? 'true' : 'false'}
                      aria-describedby={errors.need ? 'contact-need-error' : undefined}
                      className={`w-full rounded-xl bg-[#0B0B10] border px-4 py-3 text-sm text-offwhite placeholder:text-zinc-500 focus:outline-none focus:ring-2 transition-colors resize-y ${
                        errors.need
                          ? 'border-rose-400/70 focus:ring-rose-400/30'
                          : 'border-white/12 focus:border-cyanlaser/60 focus:ring-cyanlaser/20'
                      }`}
                    />
                    {errors.need && (
                      <p id="contact-need-error" className="text-xs text-rose-300 mt-1.5">
                        {errors.need}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-cyanlaser text-obsidian font-bold text-sm hover:bg-offwhite transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Préparer mon message</span>
                    </button>
                    <span className="text-xs text-zinc-400">
                      Aucune donnée n’est stockée sur ce site.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10 text-xs text-zinc-400">
          <div>© 2026 Ben Balona — Automatisation métier &amp; sites web</div>
          <nav aria-label="Navigation pied de page" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onSelectTab('home', 'hero')}
              className="hover:text-offwhite transition-colors cursor-pointer"
            >
              Accueil
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('projects')}
              className="hover:text-cyanlaser transition-colors cursor-pointer"
            >
              Projets
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('home', 'methode')}
              className="hover:text-offwhite transition-colors cursor-pointer"
            >
              Méthode
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('home', 'outils')}
              className="hover:text-offwhite transition-colors cursor-pointer"
            >
              Outils
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('home', 'parcours')}
              className="hover:text-offwhite transition-colors cursor-pointer"
            >
              Parcours
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
};
