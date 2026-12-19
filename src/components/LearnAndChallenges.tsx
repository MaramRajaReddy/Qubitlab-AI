import React, { useState } from 'react';
import { BookOpen, Trophy, ArrowRight, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { ALGORITHM_PRESETS, CODING_CHALLENGES, CURRICULUM_MODULES, CodingChallenge } from '../quantum/presets';
import { checkCircuitEquivalence } from '../quantum/simulator';
import { CircuitIR } from '../quantum/types';

interface LearnAndChallengesProps {
  currentCircuit: CircuitIR;
  onLoadPresetInStudio: (presetId: string) => void;
  onStartChallengeInStudio: (challenge: CodingChallenge) => void;
  xp: number;
  completedIds: string[];
  onCompleteChallenge: (id: string, xpReward: number) => void;
}

export const LearnAndChallenges: React.FC<LearnAndChallengesProps> = ({
  currentCircuit,
  onLoadPresetInStudio,
  onStartChallengeInStudio,
  xp,
  completedIds,
  onCompleteChallenge,
}) => {
  const [selectedModuleId, setSelectedModuleId] = useState(CURRICULUM_MODULES[0].id);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [predictionChoice, setPredictionChoice] = useState<Record<string, number>>({});
  const [gradeFeedback, setGradeFeedback] = useState<Record<string, { passed: boolean; message: string }>>({});

  const activeModule = CURRICULUM_MODULES.find((m) => m.id === selectedModuleId) ?? CURRICULUM_MODULES[0];

  const handleGrade = (c: CodingChallenge) => {
    const res = checkCircuitEquivalence(currentCircuit, c.targetProbabilities);
    setGradeFeedback((prev) => ({ ...prev, [c.id]: res }));
    if (res.passed && !completedIds.includes(c.id)) {
      onCompleteChallenge(c.id, c.xp);
    }
  };

  return (
    <div className="space-y-6">
      {/* Structured Curriculum */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-semibold text-slate-100">
              Interactive Quantum Curriculum
            </h2>
          </div>
          <span className="text-xs font-mono text-emerald-300 bg-emerald-950/40 border border-emerald-700/50 px-3 py-1 rounded-full">
            Earned XP: {xp}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Module List */}
          <div className="space-y-2">
            {CURRICULUM_MODULES.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  setSelectedModuleId(m.id);
                  setQuizAnswer(null);
                }}
                className={`w-full text-left p-3 rounded-xl border transition-all ${
                  m.id === selectedModuleId
                    ? 'bg-cyan-950/40 border-cyan-500/60 text-cyan-100'
                    : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>{m.title}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400">
                    {m.level}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-1">{m.duration}</div>
              </button>
            ))}
          </div>

          {/* Active Lesson */}
          <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-950/60 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-white">{activeModule.title}</h3>
              <button
                onClick={() => onLoadPresetInStudio(activeModule.presetId)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold transition-colors"
              >
                Load Example in Studio
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs font-semibold text-cyan-300 uppercase mb-1">
                  Beginner Intuition
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{activeModule.analogy}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs font-semibold text-violet-300 uppercase mb-1">
                  Mathematical Form
                </div>
                <p className="text-xs font-mono text-slate-300 leading-relaxed">{activeModule.math}</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-800/40 text-xs text-emerald-200">
              <strong>Key Takeaway:</strong> {activeModule.keyTakeaway}
            </div>

            {/* Quick Concept Check */}
            <div className="pt-2 border-t border-slate-800/80">
              <div className="text-xs font-semibold text-slate-200 mb-2">
                Quick Check: {activeModule.quiz.question}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeModule.quiz.options.map((opt, idx) => {
                  const isPicked = quizAnswer === idx;
                  const isCorrect = idx === activeModule.quiz.correctIndex;
                  return (
                    <button
                      key={idx}
                      onClick={() => setQuizAnswer(idx)}
                      className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors ${
                        quizAnswer === null
                          ? 'bg-slate-900 border-slate-800 hover:border-slate-600 text-slate-300'
                          : isCorrect
                          ? 'bg-emerald-950/50 border-emerald-500/70 text-emerald-200'
                          : isPicked
                          ? 'bg-rose-950/50 border-rose-500/70 text-rose-200'
                          : 'bg-slate-900/50 border-slate-800/60 text-slate-500'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {quizAnswer !== null && (
                <div className="mt-2 text-xs text-cyan-300">{activeModule.quiz.explanation}</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Gamified Coding Challenges (Predict -> Build -> Simulate -> Verify) */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-amber-400" />
          <h2 className="text-base font-semibold text-slate-100">
            Predict → Build → Verify Challenges (Auto-Grader)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CODING_CHALLENGES.map((c) => {
            const done = completedIds.includes(c.id);
            const fb = gradeFeedback[c.id];
            const pred = predictionChoice[c.id];
            return (
              <div
                key={c.id}
                className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-amber-300 font-mono">+{c.xp} XP</span>
                    {done && (
                      <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-semibold text-white">{c.title}</h3>
                  <p className="text-xs text-slate-300">{c.prompt}</p>

                  {/* Step 1: Predict */}
                  <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1.5">
                    <div className="text-[11px] font-semibold text-cyan-300 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Step 1: Predict
                    </div>
                    <div className="text-[11px] text-slate-300">{c.predictionQuestion}</div>
                    <div className="space-y-1">
                      {c.predictionOptions.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => setPredictionChoice((p) => ({ ...p, [c.id]: idx }))}
                          className={`w-full text-left px-2 py-1 rounded text-[11px] border ${
                            pred === undefined
                              ? 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'
                              : idx === c.correctPredictionIndex
                              ? 'bg-emerald-950/40 border-emerald-600/60 text-emerald-200'
                              : pred === idx
                              ? 'bg-rose-950/40 border-rose-600/60 text-rose-200'
                              : 'bg-slate-950 border-slate-800/60 text-slate-500'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onStartChallengeInStudio(c)}
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-medium"
                    >
                      Open Blank {c.qubits}Q
                    </button>
                    <button
                      onClick={() => handleGrade(c)}
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold"
                    >
                      Verify Circuit
                    </button>
                  </div>
                  {fb && (
                    <div
                      className={`text-[11px] p-2 rounded-lg border flex items-start gap-1.5 ${
                        fb.passed
                          ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-200'
                          : 'bg-rose-950/40 border-rose-700/60 text-rose-200'
                      }`}
                    >
                      {fb.passed ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      )}
                      <span>{fb.message}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Algorithm Library Quick Launcher */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-200 mb-3">
          Standard Quantum Algorithm Library
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ALGORITHM_PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => onLoadPresetInStudio(p.id)}
              className="text-left p-3.5 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-cyan-500/60 transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white group-hover:text-cyan-300">
                  {p.name}
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-slate-400">
                  {p.level}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 line-clamp-2">{p.summary}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
