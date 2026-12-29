import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  INITIAL_SIMULATION_STATS,
  WORKFLOW_SCENARIOS,
  applyCompletedRun,
  computeSimulationTotals,
  formatLogTimestamp,
  getScenarioById,
  type LogEntry,
  type NodeExecutionState,
  type ScenarioId,
  type SimulationStats,
} from '../utils/workflowEngine';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MagneticButton } from './MagneticButton';

export const WorkflowPlayground: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [scenarioId, setScenarioId] = useState<ScenarioId>('reservation');
  const [simulateRetry, setSimulateRetry] = useState<boolean>(true);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeEdge, setActiveEdge] = useState<number>(-1);
  const [nodeStates, setNodeStates] = useState<Record<number, NodeExecutionState>>({
    1: 'idle',
    2: 'idle',
    3: 'idle',
    4: 'idle',
  });
  const [nodeNotes, setNodeNotes] = useState<Record<number, string>>({
    1: 'En attente',
    2: 'En attente',
    3: 'En attente',
    4: 'En attente',
  });
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'init-log',
      timestamp: formatLogTimestamp(new Date(2026, 11, 29, 9, 0, 0, 0)),
      level: 'info',
      nodeId: null,
      message: 'Console prête. Choisissez un scénario et lancez une exécution simulée.',
    },
  ]);
  const [stats, setStats] = useState<SimulationStats>(INITIAL_SIMULATION_STATS);

  const consoleContainerRef = useRef<HTMLDivElement | null>(null);
  const runTokenRef = useRef<number>(0);

  const scenario = getScenarioById(scenarioId);
  const { averageLatencyMs, resilienceRate } = computeSimulationTotals(stats);

  useEffect(() => {
    if (logs.length <= 1) return;
    const container = consoleContainerRef.current;
    if (!container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [logs, reducedMotion]);

  // Nettoyage si démontage en cours de simulation
  useEffect(() => {
    return () => {
      runTokenRef.current++;
    };
  }, []);

  const sleep = (ms: number) =>
    new Promise<void>((resolve) => {
      const delay = reducedMotion ? Math.min(ms, 80) : ms;
      setTimeout(resolve, delay);
    });

  const pushLog = (level: LogEntry['level'], nodeId: number | null, message: string) => {
    const entry: LogEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: formatLogTimestamp(),
      level,
      nodeId,
      message,
    };
    setLogs((prev) => [...prev.slice(-40), entry]);
  };

  const resetNodes = () => {
    setNodeStates({ 1: 'idle', 2: 'idle', 3: 'idle', 4: 'idle' });
    setNodeNotes({ 1: 'En attente', 2: 'En attente', 3: 'En attente', 4: 'En attente' });
    setActiveEdge(-1);
  };

  const handleSelectScenario = (nextId: ScenarioId) => {
    if (isRunning) return;
    setScenarioId(nextId);
    resetNodes();
    const chosen = getScenarioById(nextId);
    pushLog('info', null, `Scénario chargé : ${chosen.name}.`);
  };

  const handleClearConsole = () => {
    if (isRunning) return;
    setLogs([
      {
        id: `cleared-${Date.now()}`,
        timestamp: formatLogTimestamp(),
        level: 'info',
        nodeId: null,
        message: 'Journal réinitialisé. Prêt pour une nouvelle exécution.',
      },
    ]);
  };

  const runSimulation = async () => {
    if (isRunning) return;
    const myToken = ++runTokenRef.current;
    setIsRunning(true);
    resetNodes();

    const runNumber = stats.totalRuns + 1;
    let hadRetry = false;
    let measuredLatency = 0;

    pushLog('info', null, `Démarrage exécution #${runNumber} — ${scenario.shortLabel}`);

    for (let i = 0; i < scenario.steps.length; i++) {
      if (runTokenRef.current !== myToken) return;
      const step = scenario.steps[i];

      if (i > 0) {
        setActiveEdge(i - 1);
      }

      setNodeStates((prev) => ({ ...prev, [step.id]: 'running' }));
      setNodeNotes((prev) => ({ ...prev, [step.id]: 'Exécution...' }));

      await sleep(step.durationMs);
      if (runTokenRef.current !== myToken) return;

      // Simulation réaliste d'incident réseau suivi d'un auto-retry résilient
      if (simulateRetry && step.shouldSimulateRetry && step.retryErrorMessage) {
        hadRetry = true;
        setNodeStates((prev) => ({ ...prev, [step.id]: 'retrying' }));
        setNodeNotes((prev) => ({ ...prev, [step.id]: 'Incident · Retry #1' }));
        pushLog('warn', step.id, step.retryErrorMessage);
        measuredLatency += 240;

        await sleep(step.retryBackoffMs ?? 520);
        if (runTokenRef.current !== myToken) return;

        if (step.retrySuccessMessage) {
          pushLog('info', step.id, step.retrySuccessMessage);
        }
      }

      const numericLatency = parseInt(step.latencyLabel, 10) || 40;
      measuredLatency += numericLatency;

      setNodeStates((prev) => ({ ...prev, [step.id]: 'done' }));
      setNodeNotes((prev) => ({ ...prev, [step.id]: `Validé · ${step.latencyLabel}` }));
      pushLog(step.isFinal ? 'success' : 'info', step.id, step.logMessage);
    }

    setActiveEdge(-1);
    setStats((prev) => applyCompletedRun(prev, scenario, hadRetry, measuredLatency));
    setIsRunning(false);
  };

  return (
    <section
      id="atelier"
      className="relative scroll-mt-20 py-20 sm:py-28 px-4 sm:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        {/* En-tête de la scène */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-cyanlaser tracking-wide mb-3">
              03. Atelier interactif
            </p>
            <h2 className="text-balance text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-offwhite leading-[1.08]">
              Simulez un workflow en direct.
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 mt-4 leading-relaxed">
              {scenario.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <label className="inline-flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer select-none min-h-[44px]">
              <input
                type="checkbox"
                checked={simulateRetry}
                disabled={isRunning}
                onChange={(e) => setSimulateRetry(e.target.checked)}
                className="w-4 h-4 accent-[#00F0FF] rounded cursor-pointer disabled:opacity-50"
              />
              <span>Simuler incident &amp; retry</span>
            </label>

            <MagneticButton
              onClick={runSimulation}
              disabled={isRunning}
              testId="run-demo-btn"
              className={`inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                isRunning
                  ? 'bg-cyanlaser/70 text-obsidian cursor-wait'
                  : 'bg-cyanlaser text-obsidian cta-glow hover:brightness-105'
              }`}
            >
              <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
              <span>
                {isRunning
                  ? 'Exécution en cours...'
                  : stats.totalRuns > 0
                  ? 'Relancer la démo'
                  : 'Déclencher une démo'}
              </span>
            </MagneticButton>
          </div>
        </div>

        {/* Sélecteur de scénarios */}
        <div
          role="tablist"
          aria-label="Choisir un scénario de workflow"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] mb-6"
        >
          {WORKFLOW_SCENARIOS.map((item) => {
            const selected = item.id === scenarioId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                disabled={isRunning}
                onClick={() => handleSelectScenario(item.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer disabled:opacity-60 ${
                  selected
                    ? 'bg-offwhite text-obsidian'
                    : 'text-zinc-300 hover:text-offwhite'
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Surface unifiée du simulateur (un seul niveau d'élévation) */}
        <div className="rounded-3xl optical-surface p-5 sm:p-8 lg:p-10">
          {/* Chaîne séquentielle des 4 nœuds */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 pb-8 border-b border-white/10">
            {scenario.steps.map((step, index) => {
              const state = nodeStates[step.id];
              const note = nodeNotes[step.id];

              const statusColor =
                state === 'running'
                  ? 'text-cyanlaser'
                  : state === 'retrying'
                  ? 'text-amber-300'
                  : state === 'done'
                  ? 'text-emerald-300'
                  : 'text-zinc-400';

              const borderClass =
                state === 'running'
                  ? 'border-cyanlaser/70 bg-cyanlaser/[0.06]'
                  : state === 'retrying'
                  ? 'border-amber-400/70 bg-amber-400/[0.07]'
                  : state === 'done'
                  ? 'border-emerald-400/40 bg-emerald-400/[0.03]'
                  : 'border-white/[0.09] bg-obsidian/70';

              return (
                <div key={step.id} className="relative flex items-stretch">
                  <div
                    data-testid={`sim-node-${step.id}`}
                    data-state={state}
                    className={`w-full rounded-2xl border p-5 flex flex-col justify-between transition-all duration-200 ${borderClass}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                          Nœud 0{step.id}
                        </span>
                        {state === 'running' && (
                          <span
                            className="w-2.5 h-2.5 rounded-full bg-cyanlaser sim-pulse-active"
                            aria-hidden="true"
                          />
                        )}
                        {state === 'retrying' && (
                          <RotateCcw
                            className="w-4 h-4 text-amber-300 sim-pulse-active"
                            aria-hidden="true"
                          />
                        )}
                        {state === 'done' && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-300 check-pop"
                            aria-hidden="true"
                          />
                        )}
                        {state === 'idle' && (
                          <Circle className="w-3.5 h-3.5 text-zinc-600" aria-hidden="true" />
                        )}
                      </div>

                      <div className="font-semibold text-base text-offwhite">{step.label}</div>
                      <div className="text-xs text-zinc-400 mt-1">{step.subtitle}</div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-white/[0.07]">
                      <div className={`font-mono text-xs tabular-nums ${statusColor}`}>
                        {note}
                      </div>
                      <div className="font-mono text-[11px] text-zinc-500 mt-1 truncate">
                        {step.endpoint}
                      </div>
                    </div>
                  </div>

                  {/* Pont lumineux inter-nœuds (desktop) */}
                  {index < scenario.steps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex items-center justify-center w-4 -mr-4 z-10 pointer-events-none"
                    >
                      <svg className="w-4 h-6 overflow-visible" viewBox="0 0 16 24" fill="none">
                        <line
                          x1="0"
                          y1="12"
                          x2="16"
                          y2="12"
                          stroke="rgba(255,255,255,0.16)"
                          strokeWidth="1.5"
                        />
                        {(activeEdge === index || nodeStates[step.id] === 'done') && (
                          <line
                            x1="0"
                            y1="12"
                            x2="16"
                            y2="12"
                            stroke="#00F0FF"
                            strokeWidth="2"
                            className={activeEdge === index ? 'pulse-line-active' : ''}
                          />
                        )}
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Console monospace + indicateurs de session */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-7">
            <div className="lg:col-span-2 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs text-zinc-400">
                  Journal d’exécution ({logs.length})
                </span>
                <button
                  type="button"
                  onClick={handleClearConsole}
                  disabled={isRunning}
                  aria-label="Effacer le journal"
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-offwhite transition-colors cursor-pointer disabled:opacity-40"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Effacer</span>
                </button>
              </div>

              <div
                ref={consoleContainerRef}
                data-testid="sim-console"
                role="log"
                aria-live="polite"
                className="rounded-2xl bg-[#07070A] border border-white/[0.08] p-4 sm:p-5 font-mono text-xs leading-relaxed h-52 overflow-y-auto space-y-2 tabular-nums"
              >
                {logs.map((entry) => {
                  const tagColor =
                    entry.level === 'warn'
                      ? 'text-amber-300'
                      : entry.level === 'error'
                      ? 'text-rose-400'
                      : entry.level === 'success'
                      ? 'text-emerald-300'
                      : 'text-cyanlaser';

                  const tagLabel =
                    entry.level === 'warn'
                      ? 'WARN'
                      : entry.level === 'error'
                      ? 'ERR '
                      : entry.level === 'success'
                      ? 'OK  '
                      : 'INFO';

                  return (
                    <div key={entry.id} className="flex items-start gap-2.5">
                      <span className="text-zinc-500 shrink-0">{entry.timestamp}</span>
                      <span className={`${tagColor} font-semibold shrink-0`}>{tagLabel}</span>
                      <span className={entry.level === 'success' ? 'text-offwhite' : 'text-zinc-300'}>
                        {entry.message}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Indicateurs de session sans sous-cartes imbriquées */}
            <div className="flex flex-col justify-between gap-5 lg:border-l lg:border-white/10 lg:pl-8">
              <div>
                <div className="text-xs text-zinc-400">Exécutions réussies</div>
                <div
                  data-testid="exec-counter"
                  className="font-mono text-3xl font-semibold text-cyanlaser tabular-nums mt-1"
                >
                  {stats.successfulRuns}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-zinc-400">Temps économisé</div>
                  <div
                    data-testid="time-saved-counter"
                    className="font-mono text-xl font-semibold text-offwhite tabular-nums mt-1"
                  >
                    {stats.minutesSaved} min
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Auto-retries</div>
                  <div
                    data-testid="retry-counter"
                    className="font-mono text-xl font-semibold text-amber-300 tabular-nums mt-1"
                  >
                    {stats.recoveredRetries}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-zinc-400">Latence moy.</div>
                  <div className="font-mono text-base font-medium text-offwhite tabular-nums mt-1">
                    {averageLatencyMs > 0 ? `${averageLatencyMs} ms` : scenario.totalLatencyBudget}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Résilience</div>
                  <div className="font-mono text-base font-medium text-emerald-300 tabular-nums mt-1">
                    {resilienceRate}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
