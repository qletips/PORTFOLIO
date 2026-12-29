export type ScenarioId = 'reservation' | 'mobile_money' | 'ai_lead_agent';

export type StepVisualState = 'idle' | 'running' | 'retrying' | 'error' | 'done';

export interface JourneyDemoStep {
  id: number;
  label: string;
  subtitle: string;
  durationMs: number;
  doneLabel: string;
  logMessage: string;
  canSimulateDelay?: boolean;
  delayWarningMessage?: string;
  delayWaitMs?: number;
  delayRecoveredMessage?: string;
  isFinal?: boolean;
}

export interface JourneyScenario {
  id: ScenarioId;
  name: string;
  shortLabel: string;
  headline: string;
  summary: string;
  steps: JourneyDemoStep[];
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success';
  stepId: number | null;
  message: string;
}

export interface SimulationStats {
  totalRuns: number;
  completedRuns: number;
  recoveredDelays: number;
}

export const INITIAL_SIMULATION_STATS: SimulationStats = {
  totalRuns: 0,
  completedRuns: 0,
  recoveredDelays: 0,
};

export const WORKFLOW_SCENARIOS: JourneyScenario[] = [
  {
    id: 'reservation',
    name: 'Réservations qui se confirment seules',
    shortLabel: 'Réservations',
    headline: 'Réservations qui se confirment seules',
    summary: 'Un client choisit son créneau → tout est vérifié → sa confirmation part aussitôt.',
    steps: [
      {
        id: 1,
        label: 'Demande reçue',
        subtitle: 'Le client choisit son horaire',
        durationMs: 420,
        doneLabel: 'Enregistrée',
        logMessage: 'Nouvelle demande de table reçue pour 4 personnes ce soir.',
      },
      {
        id: 2,
        label: 'Vérification',
        subtitle: 'Contrôle des places et doublons',
        durationMs: 560,
        doneLabel: 'Créneau libre',
        logMessage: 'Disponibilité confirmée, aucune demande en double détectée.',
        canSimulateDelay: true,
        delayWarningMessage: 'Réponse momentanément ralentie — nouvelle vérification lancée automatiquement.',
        delayWaitMs: 520,
        delayRecoveredMessage: 'Vérification reprise et validée sans rien perdre.',
      },
      {
        id: 3,
        label: 'Message préparé',
        subtitle: 'Confirmation claire et chaleureuse',
        durationMs: 650,
        doneLabel: 'Prêt à partir',
        logMessage: 'Confirmation personnalisée prête avec l’horaire et les précisions demandées.',
      },
      {
        id: 4,
        label: 'Client rassuré',
        subtitle: 'Confirmation envoyée et équipe prévenue',
        durationMs: 460,
        doneLabel: 'Confirmé',
        logMessage: 'Confirmation reçue par le client et rappel transmis à l’équipe en salle.',
        isFinal: true,
      },
    ],
  },
  {
    id: 'mobile_money',
    name: 'Encaissement sans friction',
    shortLabel: 'Encaissement',
    headline: 'Encaissement sans friction',
    summary: 'Le client valide son paiement → la commande est suivie → son reçu arrive aussitôt.',
    steps: [
      {
        id: 1,
        label: 'Commande validée',
        subtitle: 'Le client lance son règlement',
        durationMs: 420,
        doneLabel: 'Prise en compte',
        logMessage: 'Nouveau règlement initié depuis la page de commande.',
      },
      {
        id: 2,
        label: 'Montant contrôlé',
        subtitle: 'Vérification exacte de la somme',
        durationMs: 540,
        doneLabel: 'Exact',
        logMessage: 'Montant et référence de commande correspondent sans écart.',
      },
      {
        id: 3,
        label: 'Suivi du règlement',
        subtitle: 'Confirmation même en cas de lenteur',
        durationMs: 650,
        doneLabel: 'Validé',
        logMessage: 'Paiement confirmé sans blocage ni double encaissement.',
        canSimulateDelay: true,
        delayWarningMessage: 'Opérateur temporairement occupé — reprise du suivi en cours.',
        delayWaitMs: 580,
        delayRecoveredMessage: 'Règlement retrouvé et confirmé automatiquement.',
      },
      {
        id: 4,
        label: 'Reçu envoyé',
        subtitle: 'Client informé et commande prête',
        durationMs: 460,
        doneLabel: 'Terminé',
        logMessage: 'Reçu transmis au client et commande prête à être honorée.',
        isFinal: true,
      },
    ],
  },
  {
    id: 'ai_lead_agent',
    name: 'Zéro prospect froid',
    shortLabel: 'Nouveaux clients',
    headline: 'Zéro prospect froid',
    summary: 'Un prospect vous écrit → son besoin est trié → il reçoit un premier retour utile.',
    steps: [
      {
        id: 1,
        label: 'Contact entrant',
        subtitle: 'Message reçu depuis votre site',
        durationMs: 390,
        doneLabel: 'Reçu',
        logMessage: 'Nouvelle demande de renseignement arrivée depuis le formulaire.',
      },
      {
        id: 2,
        label: 'Lecture du besoin',
        subtitle: 'Priorité et contexte rassemblés',
        durationMs: 560,
        doneLabel: 'Compris',
        logMessage: 'Objet de la demande identifié et rangé au bon endroit sans doublon.',
      },
      {
        id: 3,
        label: 'Réponse préparée',
        subtitle: 'Premier message utile et humain',
        durationMs: 680,
        doneLabel: 'Rédigé',
        logMessage: 'Proposition claire de premier échange rédigée selon le besoin exprimé.',
        canSimulateDelay: true,
        delayWarningMessage: 'Service temporairement chargé — seconde tentative automatique lancée.',
        delayWaitMs: 520,
        delayRecoveredMessage: 'Réponse préparée et validée sans interruption.',
      },
      {
        id: 4,
        label: 'Suivi lancé',
        subtitle: 'Prospect recontacté sans attente',
        durationMs: 460,
        doneLabel: 'Envoyé',
        logMessage: 'Prospect accueilli aussitôt et alerte transmise pour le rappel final.',
        isFinal: true,
      },
    ],
  },
];

/**
 * Formats a clean clock timestamp (HH:MM:SS).
 */
export function formatLogTimestamp(date: Date = new Date()): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

/**
 * Computes the next stats state after a completed demonstration run.
 */
export function applyCompletedRun(
  prev: SimulationStats,
  hadDelay: boolean
): SimulationStats {
  return {
    totalRuns: prev.totalRuns + 1,
    completedRuns: prev.completedRuns + 1,
    recoveredDelays: prev.recoveredDelays + (hadDelay ? 1 : 0),
  };
}

/**
 * Computes 3D tilt rotation and normalized specular sheen coordinates from cursor position.
 */
export function computeTiltAndSpecular(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxTiltDeg = 6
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
 * Computes clamped magnetic displacement for interactive buttons.
 */
export function computeMagneticOffset(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  strength = 0.22,
  maxOffsetPx = 10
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

const DECODE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ·—';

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
      if (char === ' ' || char === "'" || char === '.' || char === '’' || char === ',') return char;
      if (index < revealCount) return char;
      const glyphIndex = Math.abs(index * 7 + seed * 13 + Math.floor(clamped * 31)) % DECODE_GLYPHS.length;
      return DECODE_GLYPHS[glyphIndex];
    })
    .join('');
}

/**
 * Returns the scenario definition by id.
 */
export function getScenarioById(id: ScenarioId): JourneyScenario {
  return WORKFLOW_SCENARIOS.find((s) => s.id === id) ?? WORKFLOW_SCENARIOS[0];
}
