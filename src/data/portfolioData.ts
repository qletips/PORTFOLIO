export interface N8nProofCase {
  id: 'leads' | 'coach' | 'content';
  kicker: string;
  title: string;
  previewSummary: string;
  fullDescription: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  flowSummary: string;
}

export interface LiveShowcase {
  id: 'terroir' | 'status' | 'dashboard';
  kicker: string;
  title: string;
  statusLabel: string;
  previewSummary: string;
  fullDescription: string;
  liveUrl: string;
  ctaLabel: string;
  previewHint: string;
}

export interface MethodStep {
  index: string;
  key: 'audit' | 'scenario' | 'security' | 'handover';
  title: string;
  headline: string;
  summary: string;
  deliverable: string;
}

export interface ToolGroup {
  role: string;
  description: string;
  items: { name: string; purpose: string }[];
}

export interface TimelineEntry {
  period: string;
  category: string;
  title: string;
  detail: string;
  statusNote?: string;
}

export const CONTACT_EMAIL = 'benbalona0@gmail.com';
export const WHATSAPP_NUMBER = '2290159322110';
export const WHATSAPP_DISPLAY = '+229 0159322110';

export const HERO_INTRO = {
  eyebrow: 'Ben Balona · Automatisation n8n & sites web',
  headlineStart: 'Ne perdez plus de clients',
  rotatingLines: [
    'faute de suivi rapide.',
    'par manque de réponse.',
    'sur des tâches manuelles.',
    'à cause d’un tri lent.',
    'faute d’outils connectés.',
  ],
  subtitle:
    'Des scénarios n8n fiables et des sites web clairs pour répondre vite, trier vos demandes et garder le contrôle.',
  capabilities: [
    'Scénarios n8n avec filet de sécurité',
    'Sites web clairs & rapides',
    'Diagnostic direct sur WhatsApp',
  ],
  monolithFlow: [
    { label: 'Entrée', detail: 'Formulaire ou message client' },
    { label: 'Tri', detail: 'Lecture et priorité automatique' },
    { label: 'Action', detail: 'Alerte utile & suivi préparé' },
    { label: 'Garde-fou', detail: 'Aucun contact perdu en silence' },
  ],
};

export interface GuaranteeItem {
  title: string;
  description: string;
}

export const GUARANTEES: GuaranteeItem[] = [
  {
    title: 'Comptes 100 % à vous',
    description:
      'Tout est livré dans vos propres comptes : aucune dépendance cachée.',
  },
  {
    title: 'Filet de sécurité intégré',
    description:
      'Une alerte Telegram ou email vous prévient en cas d’imprévu. Aucun contact perdu.',
  },
  {
    title: 'Passation simple et claire',
    description:
      'Une vue lisible et une explication directe pour garder la main sur les validations.',
  },
];

export interface QuickNeedPreset {
  label: string;
  prompt: string;
}

export const QUICK_NEED_PRESETS: QuickNeedPreset[] = [
  {
    label: 'Trier mes demandes',
    prompt: 'Je veux trier mes demandes entrantes et être alerté dès qu’un prospect prioritaire écrit.',
  },
  {
    label: 'Automatiser un suivi',
    prompt: 'Je veux automatiser le suivi après un formulaire ou un appel sans oublier de relancer.',
  },
  {
    label: 'Créer un site web',
    prompt: 'Je veux un site web clair, rapide et prêt pour mobile pour présenter mon activité.',
  },
];

/**
 * RAPPEL DE FLOUTAGE (confidentialité) :
 * Avant de publier de nouvelles captures issues de comptes clients réels,
 * flouter impérativement les adresses email, identifiants Telegram, URLs privées,
 * noms de clients finaux et éventuels jetons ou clés visibles.
 */
export const N8N_PROOF_CASES: N8nProofCase[] = [
  {
    id: 'leads',
    kicker: 'Qualification commerciale · n8n',
    title: 'Machine à qualifier les leads high-ticket',
    previewSummary:
      'Score automatique sur 100 et alerte immédiate du closer pour les profils chauds.',
    fullDescription:
      'Chaque formulaire est nettoyé, noté sur 100 et orienté selon son urgence : alerte Telegram pour les prospects chauds, suivi adapté pour les autres et secours humain en cas d’erreur.',
    highlights: [
      'Filtrage des demandes invalides dès l’entrée',
      'Notation structurée sur 100 et tri chaud / tiède / froid',
      'Alerte Telegram, suivi Gmail et mise à jour Google Sheets',
      'Filet de sécurité actif si une étape échoue',
    ],
    imageSrc: '/assets/aistudio/Capture_d__cran_2026-12-29_235912_4a9163b0.png',
    imageAlt:
      'Capture n8n du scénario Machine à qualifier les leads high-ticket : capture, cerveau IA, routage intelligent et filet de sécurité',
    flowSummary: 'Capture → Score IA /100 → Routage → Filet de sécurité',
  },
  {
    id: 'coach',
    kicker: 'Suivi d’équipe de vente · n8n',
    title: 'Coach IA pour closers',
    previewSummary:
      'Analyse d’appel, score dans Sheets, alerte manager et brouillon Gmail prêt à relire.',
    fullDescription:
      'À la fin d’un appel, la transcription est évaluée et notée. Le manager est prévenu sous 60/100 et le closer reçoit un brouillon Gmail prêt à relire avant envoi.',
    highlights: [
      'Écarte automatiquement les appels trop courts',
      'Analyse découverte, objections et closing (note /100)',
      'Historique Google Sheets et alerte manager ciblée',
      'Brouillon Gmail relu avant envoi + alerte Telegram',
    ],
    imageSrc: '/assets/aistudio/Capture_d__cran_2026-12-30_000145_9f691d34.png',
    imageAlt:
      'Capture n8n du scénario Coach IA pour closers : réception de l’appel, analyse IA, action immédiate et filet de sécurité',
    flowSummary: 'Appel → Score & conseil → Alerte + brouillon Gmail → Filet de sécurité',
  },
  {
    id: 'content',
    kicker: 'Production éditoriale · n8n',
    title: 'Usine à contenu : 1 idée → 3 publications',
    previewSummary:
      'Post LinkedIn, newsletter et script vidéo soumis à votre clic de validation.',
    fullDescription:
      'Une note ou un vocal devient trois formats prêts à relire. Rien n’est classé sans votre accord en un clic sur Telegram, puis tout est rangé dans Google Sheets.',
    highlights: [
      'Départ depuis une note, une idée ou un vocal retranscrit',
      'Rédaction simultanée LinkedIn, newsletter et vidéo courte',
      'Validation humaine sur Telegram avant toute suite',
      'Classement automatique entre validés et brouillons',
    ],
    imageSrc: '/assets/aistudio/Capture_d__cran_2026-12-30_000406_8a64ff08.png',
    imageAlt:
      'Capture n8n du scénario Usine à contenu : idée, trois rédacteurs IA, validation humaine sur Telegram et classement éditorial',
    flowSummary: 'Idée brute → 3 formats → Validation Telegram → Classement Sheets',
  },
];

export const LIVE_SHOWCASES: LiveShowcase[] = [
  {
    id: 'terroir',
    kicker: 'Vitrine restaurant · Netlify',
    title: 'Terroir & Braise : Cuisine au feu de bois',
    statusLabel: 'En ligne',
    previewSummary:
      'Site vitrine direct qui guide les convives vers la réservation, sur mobile et bureau.',
    fullDescription:
      'Vitrine culinaire au feu de bois conçue pour une prise de réservation simple et rapide depuis ordinateur ou mobile.',
    liveUrl: 'https://gentle-stroopwafel-35a43e.netlify.app/',
    ctaLabel: 'Voir le site',
    previewHint: 'Déployé sur Netlify',
  },
  {
    id: 'status',
    kicker: 'Apprentissage · Cloudflare Workers',
    title: 'Status : Anglais de la statistique & planification',
    statusLabel: 'En ligne',
    previewSummary:
      'Application interactive pour réviser l’anglais de la statistique quelques minutes par jour.',
    fullDescription:
      'Application web interactive dédiée à l’apprentissage progressif de l’anglais de la statistique et de la planification.',
    liveUrl: 'https://status.benbalona0.workers.dev/',
    ctaLabel: 'Voir le site',
    previewHint: 'Déployé sur Cloudflare Workers',
  },
  {
    id: 'dashboard',
    kicker: 'Tableau de bord · Cloudflare Workers',
    title: 'Boutique Étoile : Tableau de bord e-commerce',
    statusLabel: 'En ligne',
    previewSummary:
      'Revenus, canaux de vente, priorités du jour et relances WhatsApp au même endroit.',
    fullDescription:
      'Pilotage e-commerce clair : revenus par période, produits, priorités quotidiennes et relances WhatsApp centralisées.',
    liveUrl: 'https://dasboard.qletips.workers.dev/',
    ctaLabel: 'Voir le site',
    previewHint: 'Déployé sur Cloudflare Workers',
  },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    index: 'I',
    key: 'audit',
    title: 'Audit',
    headline: 'Repérer où le temps et les demandes se perdent.',
    summary:
      'On passe en revue vos demandes et tâches répétitives pour cibler ce qui soulage immédiatement.',
    deliverable: 'Priorités claires avant de démarrer',
  },
  {
    index: 'II',
    key: 'scenario',
    title: 'Scénario',
    headline: 'Dessiner un parcours simple et validé avec vous.',
    summary:
      'Chaque étape répond à un besoin concret, sans jargon. Vous validez la logique avant la mise en place.',
    deliverable: 'Parcours validé ensemble',
  },
  {
    index: 'III',
    key: 'security',
    title: 'Sécurisation',
    headline: 'Prévoir l’imprévu avant le premier client réel.',
    summary:
      'Des garde-fous et une alerte immédiate assurent qu’aucun contact ne passe à la trappe.',
    deliverable: 'Filet de sécurité actif',
  },
  {
    index: 'IV',
    key: 'handover',
    title: 'Passation',
    headline: 'Reprendre la main sans dépendance.',
    summary:
      'Explication claire du fonctionnement et contrôle des validations directement dans vos comptes.',
    deliverable: 'Reprise en main sereine',
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    role: 'Orchestration',
    description: 'Des scénarios lisibles et fiables, avec validation humaine quand il le faut.',
    items: [
      { name: 'n8n', purpose: 'Scénarios visuels, alertes et suivi bout en bout' },
      { name: 'Filets de sécurité', purpose: 'Signalement immédiat si une étape échoue' },
    ],
  },
  {
    role: 'Connexions & Données',
    description: 'Vos outils du quotidien reliés sans ressaisie manuelle.',
    items: [
      { name: 'Google Sheets', purpose: 'Historique clair des demandes, scores et plannings' },
      { name: 'Gmail', purpose: 'Réponses automatiques et brouillons prêts à relire' },
      { name: 'Telegram', purpose: 'Alertes instantanées et validation sur téléphone' },
      { name: 'OpenRouter (IA)', purpose: 'Analyse et rédaction encadrées par vos règles' },
    ],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    period: 'En cours',
    category: 'Projets auto-édités · BalBenLabs',
    title: 'Scénarios métiers sur n8n & sites web en ligne',
    detail:
      'Démonstrations vente/contenu et sites déployés (Terroir & Braise, Status, Boutique Étoile) dans l’onglet Projets.',
  },
];
