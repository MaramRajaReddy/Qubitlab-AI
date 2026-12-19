import React, { useMemo, useState } from 'react';
import { Atom, BookOpen, BarChart3, Cpu, Sparkles } from 'lucide-react';
import { ALGORITHM_PRESETS, CODING_CHALLENGES, CodingChallenge } from './quantum/presets';
import { simulateCircuit } from './quantum/simulator';
import { BackendId, CircuitIR } from './quantum/types';
import { CircuitComposer } from './components/CircuitComposer';
import { BlochSphere3D } from './components/BlochSphere3D';
import { MultiSimulatorPanel } from './components/MultiSimulatorPanel';
import { CodeSyncEditor } from './components/CodeSyncEditor';
import { AITutorPanel } from './components/AITutorPanel';
import { LearnAndChallenges } from './components/LearnAndChallenges';
import { InstructorAnalytics } from './components/InstructorAnalytics';

type MainTab = 'studio' | 'learn' | 'analytics';

export function App() {
  const [tab, setTab] = useState<MainTab>('studio');
  const [circuit, setCircuit] = useState<CircuitIR>(() => ALGORITHM_PRESETS[0].circuit);
  const [selectedBackend, setSelectedBackend] = useState<BackendId>('qiskit_aer');
  const [shots, setShots] = useState<number>(1024);
  const [noiseEnabled, setNoiseEnabled] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(99);
  const [selectedBlochQubit, setSelectedBlochQubit] = useState<number>(0);

  const [xp, setXp] = useState<number>(120);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const sim = useMemo(
    () => simulateCircuit(circuit, { shots, noiseModel: noiseEnabled }),
    [circuit, shots, noiseEnabled]
  );

  const clampedStepIdx = useMemo(() => {
    if (activeStep < 0) return 0;
    const found = sim.snapshots.findIndex((s) => s.step === activeStep);
    if (found >= 0) return found;
    return sim.snapshots.length - 1;
  }, [activeStep, sim.snapshots]);

  const currentSnapshot = sim.snapshots[clampedStepIdx] ?? sim.snapshots[sim.snapshots.length - 1];
  const safeQubit = Math.min(selectedBlochQubit, circuit.qubits - 1);
  const activeBloch = currentSnapshot.bloch[safeQubit] ?? currentSnapshot.bloch[0];

  const handleLoadPreset = (presetId: string) => {
    const found = ALGORITHM_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setCircuit(found.circuit);
    setActiveStep(99);
    setSelectedBlochQubit(0);
    setTab('studio');
  };

  const handleStartChallenge = (c: CodingChallenge) => {
    setCircuit({
      name: `Challenge: ${c.title}`,
      qubits: c.qubits,
      steps: 8,
      gates: [],
    });
    setActiveStep(99);
    setSelectedBlochQubit(0);
    setTab('studio');
  };

  const handleCompleteChallenge = (id: string, reward: number) => {
    setCompletedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setXp((prev) => prev + reward);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[#0b0f17]/90 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-violet)] shadow-[0_0_20px_rgba(139,92,246,0.35)]">
              <Atom className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[var(--fs-brand)] font-bold tracking-tight text-white">QubitLab AI</h1>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--accent-cyan)]">
                </span>
              </div>
              <p className="text-[12px] text-[var(--text-secondary)]">
                Learn → Create → Simulate → Visualize → Understand
              </p>
            </div>
          </div>

          {/* Primary Tabs */}
          <nav className="flex items-center gap-1.5 bg-[var(--bg-surface)] p-1 rounded-xl border border-[var(--border-subtle)]">
            <button
              onClick={() => setTab('studio')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] text-[13px] font-medium transition-colors ${
                tab === 'studio'
                  ? 'bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] text-slate-950 font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              <Cpu className="w-4 h-4" />
              Simulator Studio
            </button>
            <button
              onClick={() => setTab('learn')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] text-[13px] font-medium transition-colors ${
                tab === 'learn'
                  ? 'bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] text-slate-950 font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Learn & Challenges
            </button>
            <button
              onClick={() => setTab('analytics')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] text-[13px] font-medium transition-colors ${
                tab === 'analytics'
                  ? 'bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] text-slate-950 font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Instructor Analytics
            </button>
          </nav>

          {/* Preset Quick Switcher */}
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[var(--accent-cyan)]" />
            <select
              value=""
              onChange={(e) => {
                if (e.target.value) handleLoadPreset(e.target.value);
              }}
              className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[var(--radius-control)] px-3 py-1.5 text-[13px] text-[var(--text-primary)] focus:outline-none focus:border-cyan-400/60"
            >
              <option value="" disabled>
                Load Algorithm Preset...
              </option>
              {ALGORITHM_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.level})
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto p-4">
        {tab === 'studio' && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-[var(--gap-grid)]">
            <div className="xl:col-span-8 space-y-[var(--gap-grid)]">
              <CircuitComposer
                circuit={circuit}
                onChange={(next) => {
                  setCircuit(next);
                  setActiveStep(99);
                }}
                activeStep={currentSnapshot.step}
                maxSteps={Math.max(1, sim.circuitDepth)}
                onStepChange={(s) => setActiveStep(s)}
                snapshot={currentSnapshot}
              />

              <MultiSimulatorPanel
                sim={sim}
                snapshot={currentSnapshot}
                selectedBackend={selectedBackend}
                onSelectBackend={setSelectedBackend}
                shots={shots}
                onShotsChange={setShots}
                noiseEnabled={noiseEnabled}
                onToggleNoise={() => setNoiseEnabled((n) => !n)}
              />

              <CodeSyncEditor circuit={circuit} onCircuitChange={setCircuit} />
            </div>

            <div className="xl:col-span-4 space-y-[var(--gap-grid)] flex flex-col">
              <div className="q-card p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="q-panel-title">3D Bloch Sphere (WebGL)</h3>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: circuit.qubits }).map((_, q) => (
                      <button
                        key={q}
                        onClick={() => setSelectedBlochQubit(q)}
                        className={`px-2 py-0.5 rounded-[var(--radius-control)] text-[12px] font-mono ${
                          safeQubit === q
                            ? 'bg-[var(--accent-cyan)] text-slate-950 font-bold'
                            : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                        }`}
                      >
                        q{q}
                      </button>
                    ))}
                  </div>
                </div>
                <BlochSphere3D coords={activeBloch} size={240} />
              </div>

              <div className="flex-1">
                <AITutorPanel circuit={circuit} sim={sim} onApplyCircuit={setCircuit} />
              </div>
            </div>
          </div>
        )}

        {tab === 'learn' && (
          <LearnAndChallenges
            currentCircuit={circuit}
            onLoadPresetInStudio={handleLoadPreset}
            onStartChallengeInStudio={handleStartChallenge}
            xp={xp}
            completedIds={completedIds}
            onCompleteChallenge={handleCompleteChallenge}
          />
        )}

        {tab === 'analytics' && (
          <InstructorAnalytics
            xp={xp}
            completedCount={completedIds.length}
            totalChallenges={CODING_CHALLENGES.length}
          />
        )}
      </main>
    </div>
  );
}

export default App;
