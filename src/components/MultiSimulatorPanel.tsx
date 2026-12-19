import React, { useState } from 'react';
import { Cpu, Activity, CheckCircle2, Waves, Filter } from 'lucide-react';
import { formatComplex } from '../quantum/simulator';
import { BackendId, SimulationOutput, StepSnapshot } from '../quantum/types';

interface MultiSimulatorPanelProps {
  sim: SimulationOutput;
  snapshot: StepSnapshot;
  selectedBackend: BackendId;
  onSelectBackend: (id: BackendId) => void;
  shots: number;
  onShotsChange: (shots: number) => void;
  noiseEnabled: boolean;
  onToggleNoise: () => void;
}

export const MultiSimulatorPanel: React.FC<MultiSimulatorPanelProps> = ({
  sim,
  snapshot,
  selectedBackend,
  onSelectBackend,
  shots,
  onShotsChange,
  noiseEnabled,
  onToggleNoise,
}) => {
  const [nonZeroOnly, setNonZeroOnly] = useState(false);
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  const activeResult = sim.backends.find((b) => b.backend === selectedBackend) ?? sim.backends[0];
  const allStates = Object.keys(snapshot.probabilities);
  const displayedStates = nonZeroOnly
    ? allStates.filter(
        (s) => (snapshot.probabilities[s] ?? 0) > 0.001 || (activeResult.probabilities[s] ?? 0) > 0.001
      )
    : allStates;

  const states = displayedStates.length > 0 ? displayedStates : allStates;
  const inspectedState = hoveredState && states.includes(hoveredState) ? hoveredState : states[0];

  // SVG chart dimensions
  const chartHeight = 200;
  const padTop = 24;
  const padBottom = 32;
  const padLeft = 42;
  const padRight = 16;
  const plotHeight = chartHeight - padTop - padBottom;
  const slotWidth = Math.max(48, Math.min(84, 460 / Math.max(1, states.length)));
  const chartWidth = Math.max(420, padLeft + padRight + states.length * slotWidth);

  const yTicks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="space-y-4">
      {/* Multi-Simulator Selector */}
      <div className="q-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[var(--accent-cyan)]" />
            <h3 className="q-panel-title">Multi-Simulator Studio</h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[13px]">
            <label className="flex items-center gap-1.5 text-[var(--text-secondary)] q-elevated px-2.5 py-1">
              <span>Shots:</span>
              <select
                value={shots}
                onChange={(e) => onShotsChange(Number(e.target.value))}
                className="bg-transparent text-[var(--accent-cyan)] font-mono focus:outline-none"
              >
                <option value={256} className="bg-[#111827]">256</option>
                <option value={1024} className="bg-[#111827]">1024</option>
                <option value={4096} className="bg-[#111827]">4096</option>
              </select>
            </label>
            <button
              onClick={onToggleNoise}
              className={`px-3 py-1 rounded-[var(--radius-control)] border font-medium transition-colors ${
                noiseEnabled
                  ? 'bg-amber-500/15 border-amber-500/50 text-[var(--accent-amber)]'
                  : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              {noiseEnabled ? 'NISQ Noise: ON' : 'NISQ Noise: OFF'}
            </button>
          </div>
        </div>

        {/* Backend Comparison Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {sim.backends.map((b) => {
            const isSelected = b.backend === selectedBackend;
            return (
              <button
                key={b.backend}
                onClick={() => onSelectBackend(b.backend)}
                className={`text-left p-3 rounded-[var(--radius-control)] border transition-all ${
                  isSelected
                    ? 'bg-cyan-500/10 border-[var(--accent-cyan)] shadow-[0_0_16px_rgba(34,211,238,0.14)]'
                    : 'bg-[#0b0f17] border-[var(--border-subtle)] hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[var(--text-primary)]">{b.framework}</span>
                  <CheckCircle2
                    className={`w-4 h-4 ${isSelected ? 'text-[var(--accent-cyan)]' : 'text-emerald-400/80'}`}
                  />
                </div>
                <div className="text-[12px] text-[var(--text-secondary)] mt-0.5 truncate">{b.label}</div>
                <div className="mt-2 flex items-center justify-between text-[12px] font-mono">
                  <span className="text-emerald-300">
                    Fidelity {(b.fidelityVsIdeal * 100).toFixed(1)}%
                  </span>
                  <span className="text-[var(--text-secondary)]">{b.executionMs}ms</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 text-[12px] text-[var(--text-secondary)] font-mono bg-[#0b0f17] px-3 py-1.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)]">
          {activeResult.bitOrderNote}
        </div>
      </div>

      {/* Interactive SVG Measurement Histogram + Statevector */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="q-card p-4 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[var(--accent-cyan)]" />
              <h4 className="q-panel-title">Measurement Probabilities</h4>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setNonZeroOnly((v) => !v)}
                className={`flex items-center gap-1 px-2 py-1 rounded-[var(--radius-control)] text-[11px] font-mono border transition-colors ${
                  nonZeroOnly
                    ? 'bg-cyan-500/15 border-cyan-500/50 text-[var(--accent-cyan)]'
                    : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
                title="Hide 0% basis states"
              >
                <Filter className="w-3 h-3" />
                {nonZeroOnly ? 'Non-Zero' : 'All States'}
              </button>
            </div>
          </div>

          {/* Legend + Live Hover Inspector */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-2.5 py-1.5 rounded-[var(--radius-control)] bg-[#0b0f17] border border-[var(--border-subtle)] text-[12px] font-mono">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-[var(--accent-cyan)]">
                <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent-cyan)]" /> Ideal
              </span>
              <span className="flex items-center gap-1.5 text-[var(--accent-violet)]">
                <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent-violet)]" /> {activeResult.framework}
              </span>
            </div>
            {inspectedState && (
              <div className="text-[var(--text-primary)]">
                <span className="text-[var(--accent-cyan)] font-semibold">|{inspectedState}⟩</span>:{' '}
                {((snapshot.probabilities[inspectedState] ?? 0) * 100).toFixed(1)}% ideal ·{' '}
                {activeResult.counts[inspectedState] ?? 0}/{shots} shots
              </div>
            )}
          </div>

          {/* SVG Bar Chart */}
          <div className="overflow-x-auto bg-[#0b0f17] border border-[var(--border-subtle)] rounded-[var(--radius-control)] p-2">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full min-w-[380px] h-[210px] select-none"
            >
              <defs>
                <linearGradient id="barCyan" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#0891b2" stopOpacity="0.75" />
                </linearGradient>
                <linearGradient id="barViolet" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.75" />
                </linearGradient>
              </defs>

              {/* Y-Axis Gridlines & Labels */}
              {yTicks.map((t) => {
                const y = padTop + plotHeight * (1 - t);
                return (
                  <g key={t}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={chartWidth - padRight}
                      y2={y}
                      stroke="rgba(148, 163, 184, 0.14)"
                      strokeDasharray={t === 0 ? undefined : '4 4'}
                    />
                    <text
                      x={padLeft - 8}
                      y={y + 4}
                      textAnchor="end"
                      fill="#94a3b8"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {Math.round(t * 100)}%
                    </text>
                  </g>
                );
              })}

              {/* Bars per Basis State */}
              {states.map((state, idx) => {
                const pIdeal = snapshot.probabilities[state] ?? 0;
                const pBackend = activeResult.probabilities[state] ?? 0;
                const cx = padLeft + idx * slotWidth + slotWidth / 2;
                const barW = Math.min(16, Math.max(9, slotWidth * 0.28));
                const hIdeal = Math.max(pIdeal > 0 ? 3 : 0, pIdeal * plotHeight);
                const hBackend = Math.max(pBackend > 0 ? 3 : 0, pBackend * plotHeight);
                const yIdeal = padTop + plotHeight - hIdeal;
                const yBackend = padTop + plotHeight - hBackend;
                const isHovered = inspectedState === state;

                return (
                  <g
                    key={state}
                    onMouseEnter={() => setHoveredState(state)}
                    className="cursor-pointer"
                  >
                    {/* Hover highlight column */}
                    <rect
                      x={cx - slotWidth / 2 + 2}
                      y={padTop}
                      width={slotWidth - 4}
                      height={plotHeight}
                      rx={6}
                      fill={isHovered ? 'rgba(34, 211, 238, 0.06)' : 'transparent'}
                    />

                    {/* Ideal Bar */}
                    <rect
                      x={cx - barW - 1.5}
                      y={yIdeal}
                      width={barW}
                      height={hIdeal}
                      rx={3}
                      fill="url(#barCyan)"
                    />

                    {/* Backend Bar */}
                    <rect
                      x={cx + 1.5}
                      y={yBackend}
                      width={barW}
                      height={hBackend}
                      rx={3}
                      fill="url(#barViolet)"
                    />

                    {/* Top Percentage Label */}
                    {(pIdeal > 0.01 || pBackend > 0.01) && (
                      <text
                        x={cx}
                        y={Math.min(yIdeal, yBackend) - 6}
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="10.5"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {(pIdeal * 100).toFixed(0)}%
                      </text>
                    )}

                    {/* X-Axis State Label */}
                    <text
                      x={cx}
                      y={chartHeight - 10}
                      textAnchor="middle"
                      fill={isHovered ? '#22d3ee' : '#cbd5e1'}
                      fontSize="11.5"
                      fontWeight={isHovered ? '700' : '500'}
                      fontFamily="JetBrains Mono, monospace"
                    >
                      |{state}⟩
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Complex Statevector + Phase Visualizer */}
        <div className="q-card p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Waves className="w-4 h-4 text-[var(--accent-violet)]" />
              <h4 className="q-panel-title">Statevector |ψ⟩ & Phase</h4>
            </div>
            <span className="text-[12px] font-mono text-[var(--text-secondary)]">
              Depth {sim.circuitDepth} · {sim.gateCount} Gates
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 max-h-[255px] overflow-y-auto pr-1">
            {snapshot.statevector.map((amp, idx) => {
              const label = idx.toString(2).padStart(snapshot.bloch.length, '0');
              const prob = amp.re * amp.re + amp.im * amp.im;
              const phaseDeg = Math.round((Math.atan2(amp.im, amp.re) * 180) / Math.PI);
              const isNonZero = prob > 1e-4;
              return (
                <div
                  key={label}
                  className={`p-2.5 rounded-[var(--radius-control)] border font-mono text-[12px] space-y-1.5 ${
                    isNonZero
                      ? 'bg-violet-500/10 border-violet-500/40 text-[var(--text-primary)]'
                      : 'bg-[#0b0f17] border-[var(--border-subtle)] text-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--accent-cyan)] font-semibold">|{label}⟩</span>
                    <span>{formatComplex(amp)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                    <span>P={(prob * 100).toFixed(1)}%</span>
                    <span>∠{isNonZero ? `${phaseDeg}°` : '0°'}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#0b0f17] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-pink)] transition-all duration-300"
                      style={{ width: `${prob * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
