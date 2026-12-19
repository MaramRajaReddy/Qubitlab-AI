import React, { useMemo, useState } from 'react';
import { Bot, Send, AlertTriangle, CheckCircle2, Info, Wand2 } from 'lucide-react';
import {
  analyzeCircuitMistakes,
  answerWithGroundedTutor,
  generateCircuitFromPrompt,
} from '../quantum/aiTutor';
import { CircuitIR, SimulationOutput } from '../quantum/types';

interface AITutorPanelProps {
  circuit: CircuitIR;
  sim: SimulationOutput;
  onApplyCircuit: (next: CircuitIR) => void;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

const QUICK_PROMPTS = [
  'Explain this circuit',
  'Create a Bell state',
  "Build Grover's search",
  'Create a 3-qubit GHZ state',
];

export const AITutorPanel: React.FC<AITutorPanelProps> = ({ circuit, sim, onApplyCircuit }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'Hi! I am your **Context-Aware Quantum Tutor**. I inspect your live circuit and simulator results in real time. Ask me to explain your circuit, debug mistakes, or generate an algorithm!',
    },
  ]);

  const diagnostics = useMemo(() => analyzeCircuitMistakes(circuit, sim), [circuit, sim]);

  const handleSend = (promptText?: string) => {
    const query = (promptText ?? input).trim();
    if (!query) return;
    setInput('');

    const generated = generateCircuitFromPrompt(query);
    let reply = '';
    if (generated) {
      onApplyCircuit(generated.circuit);
      reply = generated.reply;
    } else {
      reply = answerWithGroundedTutor(query, circuit, sim);
    }

    setMessages((prev) => [...prev, { role: 'user', text: query }, { role: 'assistant', text: reply }]);
  };

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-4 flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30">
            <Bot className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-100">
              AI Quantum Tutor & Debugger
            </h3>
            <p className="text-[11px] text-slate-400">Grounded in live simulator state</p>
          </div>
        </div>
      </div>

      {/* Real-time Circuit Diagnostics */}
      <div className="space-y-1.5 mb-3">
        {diagnostics.map((d, idx) => (
          <div
            key={idx}
            className={`p-2.5 rounded-xl border text-xs flex items-start gap-2 ${
              d.severity === 'warning'
                ? 'bg-amber-950/30 border-amber-700/50 text-amber-200'
                : d.severity === 'success'
                ? 'bg-emerald-950/30 border-emerald-700/50 text-emerald-200'
                : 'bg-sky-950/30 border-sky-800/50 text-sky-200'
            }`}
          >
            {d.severity === 'warning' ? (
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
            ) : d.severity === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
            ) : (
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-sky-400" />
            )}
            <div>
              <div className="font-semibold">{d.title}</div>
              <div className="text-[11px] opacity-90 mt-0.5">{d.detail}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Chat History */}
      <div className="flex-1 min-h-[180px] max-h-[260px] overflow-y-auto space-y-2.5 pr-1 mb-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-2.5 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${
              m.role === 'user'
                ? 'bg-cyan-600/20 border border-cyan-500/40 text-cyan-50 ml-6'
                : 'bg-slate-900/90 border border-slate-800 text-slate-200 mr-4'
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-1.5 mb-2.5">
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp}
            onClick={() => handleSend(qp)}
            className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-200 transition-colors"
          >
            <Wand2 className="w-3 h-3 text-cyan-400" />
            {qp}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your circuit or say 'Create Bell state'..."
          className="flex-1 bg-[#050811] border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60"
        />
        <button
          type="submit"
          className="p-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition-colors"
          title="Send"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
