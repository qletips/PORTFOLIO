export interface PipelineStage {
  index: string;
  key: 'trigger' | 'process' | 'agent' | 'output';
  title: string;
  summary: string;
  latency: string;
  impact: string;
  stack: string;
}

export interface CaseStudy {
  id: 'amelie' | 'momo' | 'agent';
  sector: string;
  clientContext: string;
  title: string;
  summary: string;
  highlightMetric: string;
  highlightLabel: string;
  secondaryMetric: string;
  secondaryLabel: string;
  stackLine: string;
  architectureOverview: string;
  roiSummary: string;
  latencyTotal: string;
  reliability: string;
  nodes: {
    step: string;
    name: string;
    detail: string;
    latency: string;
  }[];
}

export const CONTACT_EMAIL = 'contact@benbalona.dev';

export const HERO_METRICS = [
  { value: '99.98%', label: 'Fiabilité observée' },
  { value: '< 120 ms', label: 'Latence API moyenne' },
  { value: '42 h+', label: 'Économisées chaque mois' },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    index: '01',
    key: 'trigger',
    title: 'Webhook sécurisé',
    summary:
      'Capture instantanée de chaque réservation, paiement ou formulaire avec vérification de signature cryptographique.',
    latency: '18 ms',
    impact: 'Zéro perte d’événement',
    stack: 'HMAC-SHA256 · Idempotence',
  },
  {
    index: '02',
    key: 'process',
    title: 'API & Python',
    summary:
      'Nettoyage strict des données, déduplication, enrichissement et files d’attente à reprise automatique sur incident.',
    latency: '42 ms',
    impact: '0 saisie manuelle',
    stack: 'n8n · FastAPI · Auto-retry',
  },
  {
    index: '03',
    key: 'agent',
    title: 'Agent IA contextuel',
    summary:
      'Classification d’intention, scoring structuré en JSON et rédaction ciblée adaptée à votre ton métier.',
    latency: '190 ms',
    impact: '3,4× plus rapide',
    stack: 'LLM · JSON Schema strict',
  },
  {
    index: '04',
    key: 'output',
    title: 'Confirmation & CRM',
    summary:
      'Synchronisation fiable de vos outils, envoi des confirmations clients et notifications prioritaires à vos équipes.',
    latency: '64 ms',
    impact: '100 % traçable',
    stack: 'Email · CRM · Alerting',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'amelie',
    sector: 'Hospitalité · Le Comptoir d’Amélie',
    clientContext: 'Restauration indépendante à fort trafic week-end',
    title: 'Réservations & confirmations automatisées',
    summary:
      'Orchestration n8n connectée au formulaire web pour vérifier les créneaux, éliminer les doublons et confirmer chaque table en moins de 10 secondes.',
    highlightMetric: '< 10 s',
    highlightLabel: 'Délai de confirmation',
    secondaryMetric: '0 %',
    secondaryLabel: 'Double réservation',
    stackLine: 'n8n · Webhooks · Netlify · Email transactionnel',
    architectureOverview:
      'Conçu pour absorber les pics de demandes du vendredi et du samedi soir sans aucune saisie manuelle ni perte de réservation.',
    roiSummary:
      'Environ 14 heures par mois rendues à l’équipe de salle et taux de réponse immédiat porté à 100 %.',
    latencyTotal: '314 ms',
    reliability: '100 % sur 90 j',
    nodes: [
      {
        step: '01',
        name: 'Formulaire Web → Webhook',
        detail: 'Validation des champs côté client puis envoi signé vers l’instance n8n dédiée.',
        latency: '18 ms',
      },
      {
        step: '02',
        name: 'Contrôle anti-conflit',
        detail: 'Vérification atomique de la jauge disponible et blocage des doublons de téléphone/email.',
        latency: '42 ms',
      },
      {
        step: '03',
        name: 'Confirmation personnalisée',
        detail: 'Génération et expédition d’un email HTML clair incluant récapitulatif et gestion des allergènes.',
        latency: '190 ms',
      },
      {
        step: '04',
        name: 'Notification équipe salle',
        detail: 'Synthèse structurée transmise instantanément au responsable de service.',
        latency: '64 ms',
      },
    ],
  },
  {
    id: 'momo',
    sector: 'FinTech & E-commerce',
    clientContext: 'Checkout Mobile Money asynchrone multi-opérateurs',
    title: 'Résilience paiements & redirections',
    summary:
      'Pipeline transactionnel durci face aux lenteurs opérateurs : résolution des redirections, validation des callbacks et file d’auto-retry idempotente.',
    highlightMetric: '0 erreur',
    highlightLabel: 'Écart de réconciliation',
    secondaryMetric: '24/7',
    secondaryLabel: 'Auto-retry idempotent',
    stackLine: 'Webhooks · Python · FastAPI · Railway',
    architectureOverview:
      'Élimine les commandes bloquées « en attente » grâce à un mécanisme de reprise exponentielle et une validation cryptographique systématique.',
    roiSummary:
      'Récupération automatique de 99,4 % des transactions temporairement interrompues et suppression du rapprochement manuel.',
    latencyTotal: '428 ms',
    reliability: '99,98 % uptime',
    nodes: [
      {
        step: '01',
        name: 'Initiation & jeton idempotent',
        detail: 'Création d’une clé unique de transaction avant redirection vers l’opérateur Mobile Money.',
        latency: '24 ms',
      },
      {
        step: '02',
        name: 'Réception callback asynchrone',
        detail: 'Vérification HMAC de l’émetteur et rapprochement du montant exact et de la devise.',
        latency: '58 ms',
      },
      {
        step: '03',
        name: 'File de résilience & retry',
        detail: 'Reprise automatique à backoff exponentiel en cas de timeout 504 ou de latence réseau.',
        latency: '272 ms',
      },
      {
        step: '04',
        name: 'Mise à jour ERP & reçu',
        detail: 'Clôture comptable immédiate, déblocage de la redirection client et émission du reçu.',
        latency: '74 ms',
      },
    ],
  },
  {
    id: 'agent',
    sector: 'Agents IA & Pipelines Webhooks',
    clientContext: 'Qualification commerciale multi-canaux B2B',
    title: 'Qualification autonome & routage CRM',
    summary:
      'Pipeline d’ingestion qui enrichit chaque prospect, évalue son intention par modèle structuré et déclenche un routage prioritaire vers le CRM.',
    highlightMetric: '-42 h',
    highlightLabel: 'Gagnées par mois',
    secondaryMetric: '3,4×',
    secondaryLabel: 'Vitesse de réponse',
    stackLine: 'OpenAI API · n8n · Python · Webhooks',
    architectureOverview:
      'Remplace le tri quotidien manuel des demandes entrantes par une chaîne déterministe encadrée par des schémas JSON stricts.',
    roiSummary:
      '42 heures mensuelles réallouées au closing et premiers retours personnalisés envoyés en moins d’une minute.',
    latencyTotal: '386 ms',
    reliability: '99,95 % succès',
    nodes: [
      {
        step: '01',
        name: 'Ingestion multi-canaux',
        detail: 'Normalisation des payloads provenant des formulaires web, webhooks CRM et emails.',
        latency: '16 ms',
      },
      {
        step: '02',
        name: 'Enrichissement & déduplication',
        detail: 'Extraction des données clés de l’entreprise et fusion propre avec les fiches existantes.',
        latency: '92 ms',
      },
      {
        step: '03',
        name: 'Scoring LLM contraint',
        detail: 'Classification de priorité via JSON Schema avec bascule automatique si limite API 429.',
        latency: '218 ms',
      },
      {
        step: '04',
        name: 'Orchestration CRM & alerte',
        detail: 'Mise à jour du pipeline commercial et notification ciblée avec synthèse actionnable.',
        latency: '60 ms',
      },
    ],
  },
];
