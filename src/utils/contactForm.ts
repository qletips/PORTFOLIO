export interface ContactFormValues {
  name: string;
  email: string;
  need: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  need?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates the short contact form without substituting fallback values.
 */
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Indiquez votre prénom ou votre nom.';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Indiquez une adresse email valide.';
  }

  if (values.need.trim().length < 10) {
    errors.need = 'Décrivez brièvement votre besoin (10 caractères minimum).';
  }

  return errors;
}

/**
 * Builds a clean pre-filled mailto link for direct follow-up.
 */
export function buildMailtoHref(
  recipient: string,
  values: ContactFormValues
): string {
  const cleanName = values.name.trim();
  const cleanEmail = values.email.trim();
  const cleanNeed = values.need.trim();

  const subject = `Demande de contact — ${cleanName}`;
  const body = [
    `Nom : ${cleanName}`,
    `Email : ${cleanEmail}`,
    '',
    'Besoin :',
    cleanNeed,
  ].join('\n');

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Builds a clean WhatsApp link (wa.me) stripping non-digits from the phone number.
 */
export function buildWhatsAppHref(
  phone: string,
  message?: string
): string {
  const digits = phone.replace(/\D/g, '');
  if (!message || !message.trim()) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message.trim())}`;
}

