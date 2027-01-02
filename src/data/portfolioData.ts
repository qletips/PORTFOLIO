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
    'Je conçois des scénarios fiables sur n8n et des sites web clairs pour répondre vite, trier vos demandes et garder le contrôle.',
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
      'Tout est livré directement dans vos propres outils et comptes : aucune dépendance cachée ni boîte noire.',
  },
  {
    title: 'Filet de sécurité intégré',
    description:
      'Chaque scénario n8n prévoit une alerte en cas d’imprévu (Telegram ou email) pour qu’aucune demande ne se perde en silence.',
  },
  {
    title: 'Passation simple et claire',
    description:
      'Vous repartez avec une vue lisible de votre parcours et une explication concrète pour garder la main sur les validations importantes.',
  },
];

export interface QuickNeedPreset {
  label: string;
  prompt: string;
}

export const QUICK_NEED_PRESETS: QuickNeedPreset[] = [
  {
    label: 'Trier mes demandes',
    prompt: 'Je veux trier automatiquement mes demandes entrantes et être alerté dès qu’un prospect prioritaire écrit.',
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
      'Capture des demandes, score automatique sur 100 et alerte immédiate du bon commercial.',
    fullDescription:
      'Dès qu’un formulaire arrive, les informations sont nettoyées, évaluées automatiquement sur 100 puis orientées selon le niveau d’urgence : alerte Telegram au closer pour les profils chauds, suivi adapté pour les autres, et alerte humaine si une étape échoue.',
    highlights: [
      'Filtrage des demandes invalides dès l’entrée',
      'Notation structurée sur 100 et tri chaud / tiède / froid',
      'Alerte Telegram instantanée, suivi Gmail et mise à jour Google Sheets',
      'Filet de sécurité actif pour prévenir un humain en cas d’imprévu',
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
      'Chaque appel de vente est analysé, noté avec un conseil concret et suivi d’un brouillon Gmail.',
    fullDescription:
      'À la fin de chaque appel, le scénario évalue la transcription, enregistre le score dans Google Sheets, prévient le manager si la note passe sous 60 et prépare un brouillon de suivi dans Gmail prêt à être relu par le closer avant envoi.',
    highlights: [
      'Tri automatique des appels trop courts ou non exploitables',
      'Analyse découverte, objections et closing avec note sur 100',
      'Historique centralisé dans Google Sheets et alerte manager ciblée',
      'Brouillon Gmail relu avant envoi et filet de sécurité Telegram',
    ],
    imageSrc: '/assets/aistudio/Capture_d__cran_2026-12-30_000145_9f691d34.png',
    imageAlt:
      'Capture n8n du scénario Coach IA pour closers : réception de l’appel, analyse IA, action immédiate et filet de sécurité',
    flowSummary: 'Réception de l’appel → Analyse & score → Alerte + brouillon Gmail → Filet de sécurité',
  },
  {
    id: 'content',
    kicker: 'Production éditoriale · n8n',
    title: 'Usine à contenu : 1 idée → 3 publications',
    previewSummary:
      'Une idée brute génère un post LinkedIn, une newsletter et un script vidéo soumis à votre validation.',
    fullDescription:
      'À partir d’une note, d’un vocal retranscrit ou d’un extrait de formation, trois formats complémentaires sont préparés. Rien n’est classé ni diffusé sans votre accord en un clic sur Telegram, puis chaque pack est rangé dans Google Sheets.',
    highlights: [
      'Départ depuis une idée brute, une note ou un vocal retranscrit',
      'Rédaction simultanée LinkedIn, newsletter et vidéo courte',
      'Validation humaine sur Telegram avant toute suite',
      'Classement automatique entre calendrier éditorial et brouillons',
    ],
    imageSrc: '/assets/aistudio/Capture_d__cran_2026-12-30_000406_8a64ff08.png',
    imageAlt:
      'Capture n8n du scénario Usine à contenu : idée, trois rédacteurs IA, validation humaine sur Telegram et classement éditorial',
    flowSummary: 'Idée brute → 3 formats rédigés → Validation Telegram → Classement Sheets',
  },
];

export const LIVE_SHOWCASES: LiveShowcase[] = [
  {
    id: 'terroir',
    kicker: 'Vitrine restaurant · Netlify',
    title: 'Terroir & Braise : Cuisine au feu de bois',
    statusLabel: 'En ligne',
    previewSummary:
      'Site vitrine chaleureux et direct conçu pour guider les convives vers la réservation.',
    fullDescription:
      'Vitrine en ligne réalisée pour présenter l’univers culinaire au feu de bois et permettre aux visiteurs de passer facilement à la réservation depuis ordinateur ou mobile.',
    liveUrl: 'https://gentle-stroopwafel-35a43e.netlify.app/',
    ctaLabel: 'Voir le site',
    previewHint: 'Déployé sur Netlify',
  },
  {
    id: 'status',
    kicker: 'Application d’apprentissage · Cloudflare Workers',
    title: 'Status : Anglais de la statistique & planification',
    statusLabel: 'En ligne',
    previewSummary:
      'Application interactive pour apprendre l’anglais de la statistique et de la planification, quelques minutes par jour.',
    fullDescription:
      'Application web déployée sur Cloudflare Workers dédiée à l’apprentissage progressif de l’anglais de la statistique et de la planification. Ouvrez l’aperçu complet ou visitez le site en direct.',
    liveUrl: 'https://status.benbalona0.workers.dev/',
    ctaLabel: 'Voir le site',
    previewHint: 'Déployé sur Cloudflare Workers',
  },
  {
    id: 'dashboard',
    kicker: 'Tableau de bord commerce · Cloudflare Workers',
    title: 'Boutique Étoile : Tableau de bord e-commerce',
    statusLabel: 'En ligne',
    previewSummary:
      'Suivi des ventes, priorités du jour, canaux de vente, catégories de produits et relances WhatsApp.',
    fullDescription:
      'Tableau de bord déployé sur Cloudflare Workers pour piloter les revenus par période, suivre les canaux de vente et les produits, gérer les priorités quotidiennes et les relances WhatsApp. Ouvrez l’aperçu complet ou visitez le site en direct.',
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
    headline: 'Identifier où le temps et les demandes se perdent.',
    summary:
      'On passe en revue vos demandes entrantes, vos tâches répétitives et vos points de friction pour cibler ce qui apporte un soulagement immédiat.',
    deliverable: 'Priorités claires avant de démarrer',
  },
  {
    index: 'II',
    key: 'scenario',
    title: 'Scénario',
    headline: 'Dessiner un parcours simple, lisible et validé avec vous.',
    summary:
      'Chaque étape répond à un besoin métier concret, sans détour inutile ni jargon technique. Vous validez la logique avant toute mise en place.',
    deliverable: 'Parcours validé ensemble',
  },
  {
    index: 'III',
    key: 'security',
    title: 'Sécurisation',
    headline: 'Prévoir l’imprévu avant le premier client réel.',
    summary:
      'Chaque scénario est éprouvé avec des garde-fous et une alerte immédiate en cas de blocage afin qu’aucun contact ne passe à la trappe.',
    deliverable: 'Filet de sécurité actif',
  },
  {
    index: 'IV',
    key: 'handover',
    title: 'Passation',
    headline: 'Reprendre la main sans dépendance inutile.',
    summary:
      'Je vous explique le fonctionnement en clair et vous laisse le contrôle sur les validations importantes directement dans vos propres comptes.',
    deliverable: 'Reprise en main sereine',
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    role: 'Orchestration',
    description: 'Assembler vos étapes dans un scénario lisible et fiable, avec validation humaine quand il le faut.',
    items: [
      { name: 'n8n', purpose: 'Scénarios visuels, alertes et suivi bout en bout' },
      { name: 'Filets de sécurité', purpose: 'Signalement immédiat si une étape échoue' },
    ],
  },
  {
    role: 'Connexions & Données',
    description: 'Relier vos outils du quotidien pour centraliser l’information au bon endroit sans ressaisie.',
    items: [
      { name: 'Google Sheets', purpose: 'Historique clair des demandes, scores et plannings' },
      { name: 'Gmail', purpose: 'Réponses automatiques et brouillons prêts à relire' },
      { name: 'Telegram', purpose: 'Alertes instantanées et validation depuis le téléphone' },
      { name: 'OpenRouter (IA)', purpose: 'Analyse de demandes et rédaction encadrée par vos règles' },
    ],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    period: 'En cours',
    category: 'Projets auto-édités · BalBenLabs',
    title: 'Conception de scénarios métiers sur n8n & vitrines web',
    detail:
      'Création de démonstrations orientées vente et contenu et déploiement de sites web comme Terroir & Braise et Status (accessibles dans l’onglet Projets).',
  },
];
