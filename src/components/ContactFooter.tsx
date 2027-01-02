import React, { useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Mail, MessageCircle, RotateCcw, Send } from 'lucide-react';
import {
  CONTACT_EMAIL,
  QUICK_NEED_PRESETS,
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
import type { ActiveTab, HomeSectionId } from './Navbar';
import { MagneticButton } from './MagneticButton';

interface ContactFooterProps {
  onSelectTab: (tab: ActiveTab, sectionId?: HomeSectionId) => void;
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
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const needInputRef = useRef<HTMLTextAreaElement | null>(null);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = CONTACT_EMAIL;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleChange =
    (field: keyof ContactFormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = e.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.name) {
        nameInputRef.current?.focus();
      } else if (validationErrors.email) {
        emailInputRef.current?.focus();
      } else if (validationErrors.need) {
        needInputRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setSubmittedName(values.name.trim());
    setSubmittedHref(buildMailtoHref(CONTACT_EMAIL, values));
    setSubmittedWhatsAppHref(
      buildWhatsAppHref(
        WHATSAPP_NUMBER,
        `Bonjour Ben, je suis ${values.name.trim()} (${values.email.trim()}).\n\nMon besoin : ${values.need.trim()}`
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
      className="relative scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 border-t border-ink/10 bg-[#0D131B]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-accent-soft mb-4">
              Contact
            </p>

            <h2 className="font-display text-balance text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-ink leading-[1.08]">
              Parlons de votre prochain projet.
            </h2>

            <p className="sc-body text-ink-muted text-base sm:text-lg mt-5">
              Écrivez-moi sur WhatsApp ou par email pour discuter de votre besoin.
            </p>

            <div className="mt-9 flex flex-col items-stretch sm:items-start gap-3.5">
              <MagneticButton
                href={directWhatsAppHref}
                strength={0.18}
                className="inline-flex w-full sm:w-[292px] min-h-[50px] items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-whatsapp text-ink font-semibold text-sm sm:text-base hover:brightness-110 transition-all duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
              </MagneticButton>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex w-full sm:w-[292px] min-h-[50px] items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-ink text-ground font-semibold text-sm sm:text-base hover:bg-accent hover:text-ink transition-colors duration-150 whitespace-nowrap"
              >
                <span>M’écrire par email</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                data-testid="copy-email-btn"
                aria-label={`Copier l'adresse email ${CONTACT_EMAIL}`}
                className={`inline-flex w-full sm:w-[292px] items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg text-sm font-medium tabular-nums transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap min-h-[50px] ${
                  copied
                    ? 'bg-whatsapp/15 border border-whatsapp/50 text-ink'
                    : 'sc-plate text-ink hover:border-accent-soft/45'
                }`}
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400 check-pop shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4 text-accent-soft shrink-0" aria-hidden="true" />
                )}
                <span aria-live="polite">
                  {copied ? 'Email copié' : CONTACT_EMAIL}
                </span>
              </button>
            </div>

            <p className="text-xs text-ink-muted mt-5">
              Réponse claire sur la faisabilité, sans engagement.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="sc-plate rounded-2xl p-6 sm:p-9">
              {submittedHref && submittedWhatsAppHref ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="contact-confirmation"
                  className="py-4"
                >
                  <div className="w-11 h-11 rounded-lg bg-whatsapp/15 border border-whatsapp/40 flex items-center justify-center mb-5">
                    <Check className="w-5 h-5 text-emerald-400 check-pop" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                    Merci {submittedName}, votre message est prêt.
                  </h3>
                  <p className="sc-body text-sm sm:text-base text-ink-muted mt-3">
                    Choisissez comment l’envoyer vers <span className="text-ink font-medium">{CONTACT_EMAIL}</span> ou WhatsApp <span className="text-ink font-medium tabular-nums">{WHATSAPP_DISPLAY}</span>.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={submittedWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-whatsapp text-ink text-sm font-semibold hover:brightness-110 transition-all"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Envoyer sur WhatsApp</span>
                    </a>
                    <a
                      href={submittedHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-accent text-ink text-sm font-semibold hover:brightness-110 transition-all"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Ouvrir dans ma messagerie</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] rounded-lg border border-ink/15 hover:border-ink/35 text-ink-muted hover:text-ink text-sm font-medium transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Nouveau message</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                      Préparer votre demande en 30 secondes
                    </h3>
                    <p className="text-sm text-ink-muted mt-1.5">
                      Envoyez ensuite votre demande par email ou directement sur WhatsApp.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-ink/90 mb-2">
                        Nom
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={handleChange('name')}
                        placeholder="Votre prénom ou nom"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="w-full min-h-[46px] rounded-lg bg-ground/80 border border-ink/15 focus:border-accent-soft px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 outline-none transition-colors"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="text-xs text-accent-soft mt-1.5">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-ink/90 mb-2">
                        Email
                      </label>
                      <input
                        ref={emailInputRef}
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={handleChange('email')}
                        placeholder="vous@entreprise.fr"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="w-full min-h-[46px] rounded-lg bg-ground/80 border border-ink/15 focus:border-accent-soft px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 outline-none transition-colors"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="text-xs text-accent-soft mt-1.5">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-col gap-2.5 mb-2.5">
                      <label htmlFor="contact-need" className="block text-xs font-medium text-ink/90">
                        Votre besoin en une phrase
                      </label>
                      <div className="flex flex-wrap gap-2" role="group" aria-label="Exemples de besoins">
                        {QUICK_NEED_PRESETS.map((preset) => {
                          const isSelected = values.need.trim() === preset.prompt.trim();
                          return (
                            <button
                              key={preset.label}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => {
                                setValues((prev) => ({ ...prev, need: preset.prompt }));
                                if (errors.need) {
                                  setErrors((prev) => ({ ...prev, need: undefined }));
                                }
                              }}
                              className={`text-xs font-medium min-h-[36px] px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-accent/20 border-accent-soft/70 text-ink'
                                  : 'bg-ink/[0.04] border-ink/12 hover:bg-ink/[0.09] hover:border-ink/25 text-ink-muted hover:text-ink'
                              }`}
                            >
                              {preset.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <textarea
                      ref={needInputRef}
                      id="contact-need"
                      name="need"
                      rows={3}
                      value={values.need}
                      onChange={handleChange('need')}
                      placeholder="Ex. : Créer un site web clair ou automatiser le tri de mes demandes..."
                      aria-invalid={Boolean(errors.need)}
                      aria-describedby={errors.need ? 'contact-need-error' : undefined}
                      className="w-full rounded-lg bg-ground/80 border border-ink/15 focus:border-accent-soft px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 outline-none transition-colors resize-none"
                    />
                    {errors.need && (
                      <p id="contact-need-error" className="text-xs text-accent-soft mt-1.5">
                        {errors.need}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-accent text-ink font-semibold text-sm hover:brightness-110 transition-all duration-150 cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Préparer mon message</span>
                    </button>
                    <span className="text-xs text-ink-muted">
                      Aucune donnée stockée sur ce site.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-ink/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <div>© 2026 Ben Balona · Automatisation métier &amp; sites web</div>
          <nav aria-label="Navigation pied de page" className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onSelectTab('home', 'hero')}
              className="py-1.5 hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              Accueil
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('projects')}
              className="py-1.5 hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              Projets
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('home', 'methode')}
              className="py-1.5 hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              Méthode
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('home', 'outils')}
              className="py-1.5 hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              Outils
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('home', 'parcours')}
              className="py-1.5 hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
            >
              Parcours
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
};
