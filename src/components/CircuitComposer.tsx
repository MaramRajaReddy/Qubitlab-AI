import React, { useState } from 'react';
import { Plus, Minus, Trash2, Play, SkipBack, SkipForward, Sparkles, Info } from 'lucide-react';
import { GATE_CATALOG } from '../quantum/simulator';
import { CircuitGate, CircuitIR, GateType, StepSnapshot } from '../quantum/types';

interface CircuitComposerProps {
  circuit: CircuitIR;
  onChange: (next: CircuitIR) => void;
  activeStep: number;
  maxSteps: number;
  onStepChange: (step: number) => void;
  snapshot: StepSnapshot;
}

const PALETTE_GATES: GateType[] = ['H', 'X', 'Y', 'Z', 'S', 'T', 'RX', 'RY', 'RZ', 'CNOT', 'CZ', 'SWAP', 'M'];

export const CircuitComposer: React.FC<CircuitComposerProps> = ({
  circuit,
  onChange,
  activeStep,
  maxSteps,
  onStepChange,
  snapshot,
}) => {
  const [selectedGate, setSelectedGate] = useState<GateType>('H');
  const [pendingControl, setPendingControl] = useState<{ qubit: number; step: number } | null>(null);
  const [draggedGate, setDraggedGate] = useState<GateType | null>(null);
  const [angleDeg, setAngleDeg] = useState<number>(90);

  const placeGateAt = (gateType: GateType, targetQubit: number, step: number) => {
    const meta = GATE_CATALOG[gateType];

    if (meta.isTwoQubit) {
      if (!pendingControl || pendingControl.step !== step) {
        setPendingControl({ qubit: targetQubit, step });
        return;
      }
      if (pendingControl.qubit === targetQubit) {
        setPendingControl(null);
        return;
      }
      const filtered = circuit.gates.filter(
        (g) =>
          !(
            g.step === step &&
            (g.target === targetQubit ||
              g.target === pendingControl.qubit ||
              g.control === targetQubit ||
              g.control === pendingControl.qubit)
          )
      );
      const newGate: CircuitGate = {
        id: `g_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        gate: gateType,
        control: pendingControl.qubit,
        target: targetQubit,
        step,
      };
      setPendingControl(null);
      onChange({ ...circuit, gates: [...filtered, newGate] });
      return;
    }

    setPendingControl(null);
    const filtered = circuit.gates.filter(
      (g) => !(g.step === step && (g.target === targetQubit || g.control === targetQubit))
    );
    const newGate: CircuitGate = {
      id: `g_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      gate: gateType,
      target: targetQubit,
      angle: meta.hasAngle ? (angleDeg * Math.PI) / 180 : undefined,
      step,
    };
    onChange({ ...circuit, gates: [...filtered, newGate] });
  };

  const removeGate = (id: string) => {
    onChange({ ...circuit, gates: circuit.gates.filter((g) => g.id !== id) });
  };

  const changeQubits = (delta: number) => {
    const nextQ = Math.max(1, Math.min(5, circuit.qubits + delta));
    const validGates = circuit.gates.filter(
      (g) => g.target < nextQ && (g.control === undefined || g.control < nextQ)
    );
    onChange({ ...circuit, qubits: nextQ, gates: validGates });
  };

  // Compute marginal P(|1⟩) per qubit from Bloch z: P(1) = (1 - z) / 2
  const getQubitProb1 = (q: number) => {
    const b = snapshot.bloch[q];
    if (!b) return 0;
    return Math.max(0, Math.min(1, (1 - b.z) / 2));
  };

  const activeMeta = GATE_CATALOG[selectedGate];

  return (
    <div className="q-card p-4">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_10px_var(--accent-cyan)]" />
          <h2 className="q-panel-title">Visual Circuit Composer</h2>
          <span className="text-[12px] px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--accent-cyan)] font-mono">
            {circuit.qubits} Qubits · {circuit.name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => changeQubits(-1)}
            disabled={circuit.qubits <= 1}
            className="p-1.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-cyan-400/50 disabled:opacity-40 text-slate-200 transition-colors"
            title="Remove Qubit"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            onClick={() => changeQubits(1)}
            disabled={circuit.qubits >= 5}
            className="p-1.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-cyan-400/50 disabled:opacity-40 text-slate-200 transition-colors"
            title="Add Qubit (max 5)"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setPendingControl(null);
              onChange({ ...circuit, gates: [] });
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] border border-pink-500/30 bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 text-[13px] font-medium transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </div>

      {/* Gate Palette */}
      <div className="q-elevated p-2.5 mb-3 space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[12px] font-semibold text-[var(--text-secondary)] mr-1">GATES:</span>
          {PALETTE_GATES.map((gt) => {
            const meta = GATE_CATALOG[gt];
            const isSelected = selectedGate === gt;
            return (
              <button
                key={gt}
                draggable
                onDragStart={() => {
                  setDraggedGate(gt);
                  setSelectedGate(gt);
                }}
                onDragEnd={() => setDraggedGate(null)}
                onClick={() => {
                  setSelectedGate(gt);
                  setPendingControl(null);
                }}
                className={`px-2.5 py-1.5 rounded-[var(--radius-control)] text-[13px] font-mono font-semibold transition-all cursor-grab active:cursor-grabbing ${
                  isSelected
                    ? `bg-gradient-to-br ${meta.color} text-white ring-2 ring-[var(--accent-cyan)] shadow-lg scale-105`
                    : 'bg-[#0b0f17] text-slate-300 border border-[var(--border-subtle)] hover:border-slate-500'
                }`}
              >
                {meta.label}
              </button>
            );
          })}

          {activeMeta.hasAngle && (
            <div className="ml-auto flex items-center gap-2 text-[12px] text-[var(--accent-amber)] font-mono bg-amber-500/10 px-2.5 py-1 rounded-[var(--radius-control)] border border-amber-500/30">
              <span>θ = {angleDeg}°</span>
              <input
                type="range"
                min={15}
                max={360}
                step={15}
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                className="w-20 accent-amber-400"
              />
            </div>
          )}
        </div>

        {/* Selected Gate Info Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--text-secondary)] pt-1 border-t border-[var(--border-subtle)]">
          <span className="flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
            <strong className="text-[var(--text-primary)]">{activeMeta.name}:</strong> {activeMeta.description}
          </span>
          <span className="font-mono text-[11px] text-[var(--accent-violet)] bg-violet-500/10 px-2 py-0.5 rounded">
            U = {activeMeta.matrixText}
          </span>
        </div>
      </div>

      {pendingControl && (
        <div className="mb-3 flex items-center gap-2 text-[13px] text-[var(--accent-cyan)] bg-cyan-500/10 border border-cyan-500/40 px-3 py-2 rounded-[var(--radius-control)]">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>
            Control qubit set on <strong>q{pendingControl.qubit}</strong> (Step {pendingControl.step + 1}). Click another qubit in column <strong>t{pendingControl.step + 1}</strong> to place <strong>{selectedGate}</strong>.
          </span>
        </div>
      )}

      {/* Circuit Grid with Vertical Two-Qubit Connectors */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[660px] relative select-none">
          {/* Step Headers */}
          <div
            className="grid gap-1 mb-2"
            style={{ gridTemplateColumns: `72px repeat(${circuit.steps}, minmax(50px, 1fr)) 104px` }}
          >
            <div className="text-[12px] font-mono text-[var(--text-secondary)] pl-2">Qubit</div>
            {Array.from({ length: circuit.steps }).map((_, s) => (
              <button
                key={s}
                onClick={() => onStepChange(s)}
                className={`text-[12px] font-mono py-0.5 rounded transition-colors ${
                  activeStep === s
                    ? 'bg-cyan-500/20 text-[var(--accent-cyan)] border border-cyan-500/40 font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                t{s + 1}
              </button>
            ))}
            <div className="text-[12px] font-mono text-[var(--text-secondary)] text-right pr-2">
              Live P(|1⟩)
            </div>
          </div>

          {/* Qubit Wires */}
          <div className="space-y-2.5 relative">
            {Array.from({ length: circuit.qubits }).map((_, q) => {
              const p1 = getQubitProb1(q);
              return (
                <div
                  key={q}
                  className="grid items-center gap-1 relative h-12"
                  style={{ gridTemplateColumns: `72px repeat(${circuit.steps}, minmax(50px, 1fr)) 104px` }}
                >
                  {/* Horizontal quantum wire */}
                  <div className="absolute left-[72px] right-[108px] top-1/2 h-[2px] bg-slate-700/80 -z-0 pointer-events-none" />

                  {/* Qubit label */}
                  <div className="flex items-center pl-1 z-10">
                    <span className="text-[12px] font-mono font-semibold text-[var(--accent-cyan)] bg-[#0b0f17] px-2.5 py-1.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)]">
                      q{q} |0⟩
                    </span>
                  </div>

                  {/* Moment cells */}
                  {Array.from({ length: circuit.steps }).map((__, s) => {
                    const gateHere = circuit.gates.find((g) => g.step === s && g.target === q);
                    const ctrlHere = circuit.gates.find((g) => g.step === s && g.control === q);
                    const isPending = pendingControl?.qubit === q && pendingControl?.step === s;
                    const isStepActive = activeStep === s;

                    // Check if a two-qubit vertical connector passes through this cell
                    const twoQubitAtStep = circuit.gates.find(
                      (g) => g.step === s && g.control !== undefined && g.control !== g.target
                    );
                    let connectorType: 'none' | 'top' | 'middle' | 'bottom' = 'none';
                    if (twoQubitAtStep && twoQubitAtStep.control !== undefined) {
                      const minQ = Math.min(twoQubitAtStep.control, twoQubitAtStep.target);
                      const maxQ = Math.max(twoQubitAtStep.control, twoQubitAtStep.target);
                      if (q === minQ) connectorType = 'top';
                      else if (q === maxQ) connectorType = 'bottom';
                      else if (q > minQ && q < maxQ) connectorType = 'middle';
                    }

                    return (
                      <div
                        key={s}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (draggedGate) placeGateAt(draggedGate, q, s);
                        }}
                        onClick={() => {
                          if (gateHere) removeGate(gateHere.id);
                          else if (ctrlHere) removeGate(ctrlHere.id);
                          else placeGateAt(selectedGate, q, s);
                        }}
                        className={`h-12 rounded-[var(--radius-control)] flex items-center justify-center relative z-10 cursor-pointer transition-all ${
                          isStepActive ? 'bg-cyan-500/10 ring-1 ring-cyan-500/35' : 'hover:bg-slate-800/40'
                        }`}
                      >
                        {/* Vertical SVG/CSS connector line */}
                        {connectorType === 'top' && (
                          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 bottom-[-10px] w-[2px] bg-[var(--accent-cyan)]/80 pointer-events-none" />
                        )}
                        {connectorType === 'middle' && (
                          <div className="absolute left-1/2 -translate-x-1/2 top-[-10px] bottom-[-10px] w-[2px] bg-[var(--accent-cyan)]/80 pointer-events-none" />
                        )}
                        {connectorType === 'bottom' && (
                          <div className="absolute left-1/2 -translate-x-1/2 top-[-10px] bottom-1/2 w-[2px] bg-[var(--accent-cyan)]/80 pointer-events-none" />
                        )}

                        {gateHere && (
                          <div
                            title={`${GATE_CATALOG[gateHere.gate].name} (click to remove)`}
                            className={`relative z-10 w-9 h-9 rounded-[var(--radius-control)] bg-gradient-to-br ${
                              GATE_CATALOG[gateHere.gate].color
                            } text-white font-mono font-bold text-[13px] flex items-center justify-center shadow-lg hover:scale-110 transition-transform`}
                          >
                            {gateHere.gate === 'CNOT' ? '⊕' : GATE_CATALOG[gateHere.gate].label}
                          </div>
                        )}

                        {ctrlHere && (
                          <div
                            title={`Control for ${ctrlHere.gate} on q${ctrlHere.target} (click to remove)`}
                            className="relative z-10 w-4 h-4 rounded-full bg-[var(--accent-cyan)] ring-4 ring-cyan-400/25 shadow-[0_0_12px_var(--accent-cyan)]"
                          />
                        )}

                        {isPending && (
                          <div className="relative z-10 w-5 h-5 rounded-full border-2 border-dashed border-[var(--accent-cyan)] animate-pulse" />
                        )}
                      </div>
                    );
                  })}

                  {/* Inline Live Marginal Probability Bar */}
                  <div className="pl-2 pr-1 z-10 flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-[var(--text-secondary)]">|1⟩</span>
                      <span className="text-[var(--text-primary)] font-semibold">
                        {(p1 * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#0b0f17] border border-[var(--border-subtle)] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] transition-all duration-300"
                        style={{ width: `${p1 * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step-by-Step Time-Travel Slider */}
      <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] text-[var(--text-secondary)]">
          <Play className="w-4 h-4 text-[var(--accent-cyan)]" />
          <span className="font-medium text-[var(--text-primary)]">Time-Travel Stepper:</span>
          <span className="font-mono text-[var(--accent-cyan)]">
            {activeStep < 0 ? 'Initial |0…0⟩' : `After Step ${activeStep + 1}`}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onStepChange(-1)}
            className="p-1.5 rounded-[var(--radius-control)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-cyan-400/50 text-slate-200"
            title="Reset to |0…0⟩"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>
          <input
            type="range"
            min={-1}
            max={Math.max(0, maxSteps - 1)}
            value={activeStep}
            onChange={(e) => onStepChange(Number(e.target.value))}
            className="w-40 accent-cyan-400"
          />
          <button
            onClick={() => onStepChange(Math.max(0, maxSteps - 1))}
            className="p-1.5 rounded-[var(--radius-control)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-cyan-400/50 text-slate-200"
            title="Jump to Final State"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
