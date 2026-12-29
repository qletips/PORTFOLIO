export type ScenarioId = 'reservation' | 'mobile_money' | 'ai_lead_agent';

export type NodeExecutionState = 'idle' | 'running' | 'retrying' | 'error' | 'done';

export interface WorkflowStepSpec {
  id: number;
  label: string;
  subtitle: string;
  endpoint: string;
  durationMs: number;
  latencyLabel: string;
  logMessage: string;
  shouldSimulateRetry?: boolean;
  retryErrorMessage?: string;
  retryBackoffMs?: number;
  retrySuccessMessage?: string;
  isFinal?: boolean;
}

export interface WorkflowScenario {
  id: ScenarioId;
  name: string;
  shortLabel: string;
  summary: string;
  minutesSavedPerRun: number;
  totalLatencyBudget: string;
  steps: WorkflowStepSpec[];
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success';
  nodeId: number | null;
  message: string;
}

export interface SimulationStats {
  totalRuns: number;
  successfulRuns: number;
  recoveredRetries: number;
  minutesSaved: number;
  latencyHistoryMs: number[];
}

export const INITIAL_SIMULATION_STATS: SimulationStats = {
  totalRuns: 0,
  successfulRuns: 0,
  recoveredRetries: 0,
  minutesSaved: 0,
  latencyHistoryMs: [],
};

export const WORKFLOW_SCENARIOS: WorkflowScenario[] = [
  {
    id: 'reservation',
    name: 'Réservation & confirmation instantanée',
    shortLabel: 'Réservations',
    summary: 'Formulaire client → contrôle de disponibilité → confirmation email & alerte salle.',
    minutesSavedPerRun: 8,
    totalLatencyBudget: '314 ms',
    steps: [
      {
        id: 1,
        label: 'Webhook entrant',
        subtitle: 'Réception HMAC-SHA256',
        endpoint: 'POST /v1/reservations/hook',
        durationMs: 420,
        latencyLabel: '18 ms',
        logMessage: 'POST /v1/reservations/hook — signature HMAC vérifiée (payload 1.4 KB).',
      },
      {
        id: 2,
        label: 'Validation Python',
        subtitle: 'Contrôle créneaux & dédoublon',
        endpoint: 'py.validate_slot()',
        durationMs: 560,
        latencyLabel: '42 ms',
        logMessage: 'Service Python : 4 couverts validés, zéro conflit de table sur le créneau 20h30.',
        shouldSimulateRetry: true,
        retryErrorMessage: 'Lock base SQLite transitoire (HTTP 503) — mise en attente backoff 240 ms.',
        retryBackoffMs: 520,
        retrySuccessMessage: 'Retry #1 réussi — créneau verrouillé de manière atomique.',
      },
      {
        id: 3,
        label: 'Orchestration IA',
        subtitle: 'Personnalisation du message',
        endpoint: 'llm.format_confirmation',
        durationMs: 680,
        latencyLabel: '190 ms',
        logMessage: 'Agent IA : note allergènes structurée et email personnalisé prêt (JSON valide).',
      },
      {
        id: 4,
        label: 'Confirmation envoyée',
        subtitle: 'Email client & alerte équipe',
        endpoint: 'smtp + slack.notify',
        durationMs: 480,
        latencyLabel: '64 ms',
        logMessage: 'Email transactionnel livré (200 OK) et alerte salle transmise en 314 ms total.',
        isFinal: true,
      },
    ],
  },
  {
    id: 'mobile_money',
    name: 'Paiement Mobile Money résilient',
    shortLabel: 'Paiements',
    summary: 'Callback asynchrone → vérification crypto → file d’auto-retry → réconciliation.',
    minutesSavedPerRun: 14,
    totalLatencyBudget: '428 ms',
    steps: [
      {
        id: 1,
        label: 'Callback paiement',
        subtitle: 'Capture asynchrone sécurisée',
        endpoint: 'POST /v1/momo/callback',
        durationMs: 420,
        latencyLabel: '24 ms',
        logMessage: 'POST /v1/momo/callback — référence TXN-88412 reçue avec jeton idempotent.',
      },
      {
        id: 2,
        label: 'Contrôle Python',
        subtitle: 'Signature & montant exact',
        endpoint: 'py.verify_settlement()',
        durationMs: 540,
        latencyLabel: '58 ms',
        logMessage: 'Vérification cryptographique confirmée, devise et montant rapprochés sans écart.',
      },
      {
        id: 3,
        label: 'Réconciliation API',
        subtitle: 'Résolution redirection & statut',
        endpoint: 'PUT /orders/88412/paid',
        durationMs: 650,
        latencyLabel: '272 ms',
        logMessage: 'Statut commande passé à PAYÉE et redirection client débloquée.',
        shouldSimulateRetry: true,
        retryErrorMessage: 'Timeout passerelle partenaire (HTTP 504) — file auto-retry activée (backoff 320 ms).',
        retryBackoffMs: 580,
        retrySuccessMessage: 'Retry #1 accepté — transaction idempotente confirmée sans double débit.',
      },
      {
        id: 4,
        label: 'Livre comptable',
        subtitle: 'Écriture & reçu client',
        endpoint: 'erp.sync + receipt',
        durationMs: 460,
        latencyLabel: '74 ms',
        logMessage: 'Écriture comptable synchronisée et reçu numérique envoyé au client (428 ms total).',
        isFinal: true,
      },
    ],
  },
  {
    id: 'ai_lead_agent',
    name: 'Qualification de leads par Agent IA',
    shortLabel: 'Agent IA',
    summary: 'Prospect entrant → enrichissement multi-sources → scoring JSON → routage CRM.',
    minutesSavedPerRun: 12,
    totalLatencyBudget: '386 ms',
    steps: [
      {
        id: 1,
        label: 'Capture prospect',
        subtitle: 'Formulaire ou email entrant',
        endpoint: 'POST /v1/leads/ingest',
        durationMs: 390,
        latencyLabel: '16 ms',
        logMessage: 'Nouveau prospect ingéré depuis le formulaire B2B — source attribuée.',
      },
      {
        id: 2,
        label: 'Enrichissement',
        subtitle: 'Collecte contexte domaine',
        endpoint: 'py.enrich_company()',
        durationMs: 560,
        latencyLabel: '92 ms',
        logMessage: 'Données société normalisées, doublons CRM écartés avant analyse.',
      },
      {
        id: 3,
        label: 'Scoring Agent IA',
        subtitle: 'Qualification & brouillon',
        endpoint: 'llm.score_intent',
        durationMs: 700,
        latencyLabel: '218 ms',
        logMessage: 'Intention qualifiée (score priorité : 94/100) — réponse contextuelle générée.',
        shouldSimulateRetry: true,
        retryErrorMessage: 'Limite de cadence API LLM atteinte (HTTP 429) — bascule modèle secours.',
        retryBackoffMs: 540,
        retrySuccessMessage: 'Fallback exécuté — schéma JSON strict validé sans perte.',
      },
      {
        id: 4,
        label: 'Dispatch CRM',
        subtitle: 'Opportunité & alerte commerciale',
        endpoint: 'crm.upsert + notify',
        durationMs: 470,
        latencyLabel: '60 ms',
        logMessage: 'Fiche CRM créée et alerte prioritaire envoyée à l’équipe commerciale (386 ms).',
        isFinal: true,
      },
    ],
  },
];

/**
 * Formats a realistic monospace timestamp including milliseconds (HH:MM:SS.mmm).
 */
export function formatLogTimestamp(date: Date = new Date()): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  const ms = String(date.getMilliseconds()).padStart(3, '0');
  return `${hh}:${mm}:${ss}.${ms}`;
}

/**
 * Computes average latency and resilience percentage from simulation history.
 */
export function computeSimulationTotals(stats: SimulationStats): {
  averageLatencyMs: number;
  resilienceRate: string;
} {
  const averageLatencyMs =
    stats.latencyHistoryMs.length === 0
      ? 0
      : Math.round(
          stats.latencyHistoryMs.reduce((sum, v) => sum + v, 0) / stats.latencyHistoryMs.length
        );

  const resilienceRate =
    stats.totalRuns === 0
      ? '99.98%'
      : `${Math.min(100, (stats.successfulRuns / stats.totalRuns) * 100).toFixed(2)}%`;

  return { averageLatencyMs, resilienceRate };
}

/**
 * Computes the next stats state after a completed scenario run.
 */
export function applyCompletedRun(
  prev: SimulationStats,
  scenario: WorkflowScenario,
  hadRetry: boolean,
  measuredLatencyMs: number
): SimulationStats {
  return {
    totalRuns: prev.totalRuns + 1,
    successfulRuns: prev.successfulRuns + 1,
    recoveredRetries: prev.recoveredRetries + (hadRetry ? 1 : 0),
    minutesSaved: prev.minutesSaved + scenario.minutesSavedPerRun,
    latencyHistoryMs: [...prev.latencyHistoryMs, measuredLatencyMs].slice(-12),
  };
}

/**
 * Computes 3D tilt rotation and normalized specular sheen coordinates from cursor position.
 */
export function computeTiltAndSpecular(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxTiltDeg = 6.5
): { rotateX: number; rotateY: number; sheenX: number; sheenY: number } {
  const safeW = Math.max(rect.width, 1);
  const safeH = Math.max(rect.height, 1);
  const relX = Math.max(0, Math.min(1, (clientX - rect.left) / safeW));
  const relY = Math.max(0, Math.min(1, (clientY - rect.top) / safeH));

  const rotateY = (relX - 0.5) * 2 * maxTiltDeg;
  const rotateX = (0.5 - relY) * 2 * maxTiltDeg;

  return {
    rotateX: Number(rotateX.toFixed(2)),
    rotateY: Number(rotateY.toFixed(2)),
    sheenX: Math.round(relX * 100),
    sheenY: Math.round(relY * 100),
  };
}

/**
 * Computes clamped magnetic displacement for interactive CTA controls.
 */
export function computeMagneticOffset(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  strength = 0.22,
  maxOffsetPx = 12
): { x: number; y: number } {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const rawX = (clientX - centerX) * strength;
  const rawY = (clientY - centerY) * strength;

  return {
    x: Number(Math.max(-maxOffsetPx, Math.min(maxOffsetPx, rawX)).toFixed(2)),
    y: Number(Math.max(-maxOffsetPx, Math.min(maxOffsetPx, rawY)).toFixed(2)),
  };
}

const DECODE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-';

/**
 * Returns a deterministic character-decode frame for kinetic hero typography.
 */
export function computeDecodeFrame(
  target: string,
  progress: number,
  seed = 0
): string {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped >= 1) return target;

  const revealCount = Math.floor(clamped * target.length);
  return target
    .split('')
    .map((char, index) => {
      if (char === ' ' || char === '\'' || char === '.' || char === '’') return char;
      if (index < revealCount) return char;
      const glyphIndex = Math.abs(index * 7 + seed * 13 + Math.floor(clamped * 31)) % DECODE_GLYPHS.length;
      return DECODE_GLYPHS[glyphIndex];
    })
    .join('');
}

/**
 * Returns the scenario definition by id.
 */
export function getScenarioById(id: ScenarioId): WorkflowScenario {
  return WORKFLOW_SCENARIOS.find((s) => s.id === id) ?? WORKFLOW_SCENARIOS[0];
}
