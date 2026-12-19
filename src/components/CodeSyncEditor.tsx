import React, { useEffect, useState } from 'react';
import { Code2, Copy, Check, RefreshCw } from 'lucide-react';
import { circuitToCode, codeToCircuit } from '../quantum/codeSync';
import { CircuitIR, SDKType } from '../quantum/types';

interface CodeSyncEditorProps {
  circuit: CircuitIR;
  onCircuitChange: (next: CircuitIR) => void;
}

const SDK_TABS: { id: SDKType; label: string }[] = [
  { id: 'qiskit', label: 'Qiskit' },
  { id: 'pennylane', label: 'PennyLane' },
  { id: 'cirq', label: 'Cirq' },
  { id: 'openqasm', label: 'OpenQASM 3.0' },
];

export const CodeSyncEditor: React.FC<CodeSyncEditorProps> = ({ circuit, onCircuitChange }) => {
  const [sdk, setSdk] = useState<SDKType>('qiskit');
  const [code, setCode] = useState<string>(() => circuitToCode(circuit, 'qiskit'));
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isEditing) {
      setCode(circuitToCode(circuit, sdk));
    }
  }, [circuit, sdk, isEditing]);

  const handleCodeChange = (val: string) => {
    setCode(val);
    setIsEditing(true);
    const parsed = codeToCircuit(val, sdk, circuit);
    onCircuitChange(parsed);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-4 flex flex-col h-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-cyan-400" />
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-100">
            Bi-Directional Multi-SDK Sync
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          {SDK_TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setIsEditing(false);
                setSdk(t.id);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                sdk === t.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <textarea
        value={code}
        onChange={(e) => handleCodeChange(e.target.value)}
        onBlur={() => setIsEditing(false)}
        spellCheck={false}
        className="w-full flex-1 min-h-[210px] rounded-xl bg-[#050811] border border-slate-800 p-3 font-mono text-xs text-cyan-100 leading-relaxed focus:outline-none focus:border-cyan-500/60 resize-none"
      />

      <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <RefreshCw className="w-3 h-3 text-emerald-400" />
          Live 2-way sync: edit code or drag gates
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-1 rounded bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
};
