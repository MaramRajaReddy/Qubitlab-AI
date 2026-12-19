import React from 'react';
import { BarChart3, Users, AlertCircle, Award } from 'lucide-react';

interface InstructorAnalyticsProps {
  xp: number;
  completedCount: number;
  totalChallenges: number;
}

const CIRCUIT_MISTAKE_TELEMETRY = [
  {
    mistake: 'Forgot Hadamard (H) on control qubit before CNOT',
    module: 'Bell State |Φ+⟩',
    percentage: 42,
    recommendation: 'Assign interactive Bloch Sphere H-gate warm-up before CNOT.',
  },
  {
    mistake: 'Omitted Measurement (M) gates before hardware export',
    module: 'Quantum RNG',
    percentage: 31,
    recommendation: 'Enable auto-lint warning in Circuit Composer.',
  },
  {
    mistake: 'Applied Diffuser without Phase Oracle in Grover Search',
    module: "Grover's Search",
    percentage: 27,
    recommendation: 'Walk through Step-by-Step amplitude slider at Step 2.',
  },
  {
    mistake: 'Misread Qiskit little-endian bitstring order vs Cirq',
    module: 'Multi-Simulator Lab',
    percentage: 19,
    recommendation: 'Compare Qiskit Aer vs Cirq side-by-side in Simulator Studio.',
  },
];

export const InstructorAnalytics: React.FC<InstructorAnalyticsProps> = ({
  xp,
  completedCount,
  totalChallenges,
}) => {
  return (
    <div className="space-y-5">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active Cohort Learners</span>
            <Users className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-2">128</div>
          <div className="text-[11px] text-emerald-400 mt-1">+14% weekly engagement</div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Your Session XP</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-2">{xp} XP</div>
          <div className="text-[11px] text-cyan-300 mt-1">
            {completedCount}/{totalChallenges} Challenges Verified
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Avg Multi-SDK Fidelity</span>
            <BarChart3 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-2">98.4%</div>
          <div className="text-[11px] text-slate-400 mt-1">Qiskit Aer ↔ PennyLane ↔ Cirq</div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>AI Tutor Interventions</span>
            <AlertCircle className="w-4 h-4 text-violet-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-2">342</div>
          <div className="text-[11px] text-slate-400 mt-1">Circuit-level bugs resolved</div>
        </div>
      </div>

      {/* Circuit-Level Mistake Analytics */}
      <div className="rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-5">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-100 mb-1">
          Circuit-Level Misconception Telemetry
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          Unlike generic LMS dashboards, QubitLab tracks exact gate-level mistakes across the cohort.
        </p>

        <div className="space-y-3">
          {CIRCUIT_MISTAKE_TELEMETRY.map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-semibold text-slate-100">{item.mistake}</span>
                <span className="text-xs font-mono text-amber-300">{item.percentage}% of class</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden mb-2">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                <span>Module: <strong className="text-slate-300">{item.module}</strong></span>
                <span className="text-cyan-300">AI Action: {item.recommendation}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
