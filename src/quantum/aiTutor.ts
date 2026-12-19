import { CircuitIR, SimulationOutput } from './types';

export interface CircuitDiagnostic {
  severity: 'info' | 'warning' | 'success';
  title: string;
  detail: string;
}

/**
 * Fast, deterministic rule-based circuit diagnostics (never hallucinates physics).
 */
export function analyzeCircuitMistakes(circuit: CircuitIR, sim: SimulationOutput): CircuitDiagnostic[] {
  const diagnostics: CircuitDiagnostic[] = [];
  const gates = [...circuit.gates].sort((a, b) => a.step - b.step);

  if (gates.length === 0) {
    diagnostics.push({
      severity: 'info',
      title: 'Empty Circuit',
      detail: 'Add gates from the palette (e.g., H on q0, then CNOT q0→q1) or ask the AI Tutor to generate one.',
    });
    return diagnostics;
  }

  const hasMeasure = gates.some((g) => g.gate === 'M');
  if (!hasMeasure) {
    diagnostics.push({
      severity: 'warning',
      title: 'Missing Measurement Gate (M)',
      detail: 'Real quantum hardware requires Measurement (M) gates to collapse qubits into classical bits.',
    });
  }

  // Check for CNOT without prior superposition on control qubit
  for (const g of gates) {
    if (g.gate === 'CNOT' && g.control !== undefined) {
      const priorOnControl = gates.filter((p) => p.step < g.step && p.target === g.control);
      const hasSuperpositionOrFlip = priorOnControl.some((p) =>
        ['H', 'X', 'Y', 'RX', 'RY'].includes(p.gate)
      );
      if (!hasSuperpositionOrFlip) {
        diagnostics.push({
          severity: 'warning',
          title: `CNOT on q${g.control}→q${g.target} has control in |0⟩`,
          detail: `Your control qubit q${g.control} is still |0⟩, so CNOT does nothing! Add an H gate on q${g.control} before CNOT to create entanglement.`,
        });
      }
    }
  }

  // Check for redundant consecutive self-inverse gates (H-H, X-X, Z-Z)
  for (let q = 0; q < circuit.qubits; q++) {
    const qGates = gates.filter((g) => g.target === q && g.control === undefined && g.gate !== 'M');
    for (let i = 0; i < qGates.length - 1; i++) {
      if (qGates[i].gate === qGates[i + 1].gate && ['H', 'X', 'Y', 'Z'].includes(qGates[i].gate)) {
        diagnostics.push({
          severity: 'info',
          title: `Optimization Hint: Redundant ${qGates[i].gate}–${qGates[i].gate} on q${q}`,
          detail: `Two consecutive ${qGates[i].gate} gates cancel out (${qGates[i].gate}² = I). Removing both reduces circuit depth!`,
        });
        break;
      }
    }
  }

  if (sim.entangledPairs.length > 0 && diagnostics.every((d) => d.severity !== 'warning')) {
    diagnostics.push({
      severity: 'success',
      title: 'Entanglement Verified',
      detail: `Qubits ${sim.entangledPairs.map(([c, t]) => `(q${c}, q${t})`).join(', ')} are coupled. Check the Bloch sphere purity (< 1.0 indicates entanglement).`,
    });
  }

  return diagnostics;
}

/**
 * Natural-language-to-Circuit generator + grounded AI Tutor responder.
 */
export function generateCircuitFromPrompt(prompt: string): { circuit: CircuitIR; reply: string } | null {
  const p = prompt.toLowerCase();

  if (p.includes('bell') || p.includes('entangl')) {
    return {
      circuit: {
        name: 'AI: Bell State |Φ+⟩',
        qubits: 2,
        steps: 8,
        gates: [
          { id: 'ai1', gate: 'H', target: 0, step: 0 },
          { id: 'ai2', gate: 'CNOT', control: 0, target: 1, step: 1 },
          { id: 'ai3', gate: 'M', target: 0, step: 2 },
          { id: 'ai4', gate: 'M', target: 1, step: 2 },
        ],
      },
      reply:
        'Generated a **Bell State |Φ+⟩** circuit: `H` puts `q0` into superposition `(|0⟩+|1⟩)/√2`, and `CNOT(q0→q1)` entangles them into `(|00⟩+|11⟩)/√2`. Expect ~50% `00` and ~50% `11`.',
    };
  }

  if (p.includes('grover') || p.includes('search')) {
    return {
      circuit: {
        name: "AI: Grover's Search (|11⟩)",
        qubits: 2,
        steps: 9,
        gates: [
          { id: 'ag1', gate: 'H', target: 0, step: 0 },
          { id: 'ag2', gate: 'H', target: 1, step: 0 },
          { id: 'ag3', gate: 'CZ', control: 0, target: 1, step: 1 },
          { id: 'ag4', gate: 'H', target: 0, step: 2 },
          { id: 'ag5', gate: 'H', target: 1, step: 2 },
          { id: 'ag6', gate: 'X', target: 0, step: 3 },
          { id: 'ag7', gate: 'X', target: 1, step: 3 },
          { id: 'ag8', gate: 'CZ', control: 0, target: 1, step: 4 },
          { id: 'ag9', gate: 'X', target: 0, step: 5 },
          { id: 'ag10', gate: 'X', target: 1, step: 5 },
          { id: 'ag11', gate: 'H', target: 0, step: 6 },
          { id: 'ag12', gate: 'H', target: 1, step: 6 },
          { id: 'ag13', gate: 'M', target: 0, step: 7 },
          { id: 'ag14', gate: 'M', target: 1, step: 7 },
        ],
      },
      reply:
        "Generated **Grover's Search** for marked state `|11⟩`: Step 1 creates uniform superposition, Step 2 (`CZ`) flips the phase of `|11⟩`, and Steps 3–7 apply the **Diffuser** (inversion about the mean), amplifying `|11⟩` to **100%**.",
    };
  }

  if (p.includes('ghz')) {
    return {
      circuit: {
        name: 'AI: 3-Qubit GHZ State',
        qubits: 3,
        steps: 8,
        gates: [
          { id: 'agz1', gate: 'H', target: 0, step: 0 },
          { id: 'agz2', gate: 'CNOT', control: 0, target: 1, step: 1 },
          { id: 'agz3', gate: 'CNOT', control: 1, target: 2, step: 2 },
          { id: 'agz4', gate: 'M', target: 0, step: 3 },
          { id: 'agz5', gate: 'M', target: 1, step: 3 },
          { id: 'agz6', gate: 'M', target: 2, step: 3 },
        ],
      },
      reply:
        'Generated a **3-Qubit GHZ State** `(|000⟩+|111⟩)/√2`. All three qubits will always collapse to the same bit (`000` or `111`, 50% each).',
    };
  }

  if (p.includes('superposition') || p.includes('random') || p.includes('qrng')) {
    return {
      circuit: {
        name: 'AI: Superposition / QRNG',
        qubits: 2,
        steps: 8,
        gates: [
          { id: 'as1', gate: 'H', target: 0, step: 0 },
          { id: 'as2', gate: 'H', target: 1, step: 0 },
          { id: 'as3', gate: 'M', target: 0, step: 1 },
          { id: 'as4', gate: 'M', target: 1, step: 1 },
        ],
      },
      reply:
        'Generated a **2-Qubit Superposition** circuit using Hadamard gates on `q0` and `q1`. All 4 basis states (`00, 01, 10, 11`) have equal **25%** probability.',
    };
  }

  return null;
}

export function answerWithGroundedTutor(
  question: string,
  circuit: CircuitIR,
  sim: SimulationOutput
): string {
  const q = question.toLowerCase();
  const topOutcomes = Object.entries(sim.idealProbabilities)
    .filter(([, p]) => p > 0.01)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([state, p]) => `\`|${state}⟩\` (${(p * 100).toFixed(1)}%)`)
    .join(', ');

  if (q.includes('explain') || q.includes('what does') || q.includes('why') || q.includes('result')) {
    const diagnostics = analyzeCircuitMistakes(circuit, sim);
    const diagText =
      diagnostics.length > 0
        ? `\n\n**Circuit Diagnostics:**\n${diagnostics.map((d) => `- **${d.title}**: ${d.detail}`).join('\n')}`
        : '';

    return `Your current circuit (**${circuit.name}**, ${circuit.qubits} qubits, depth ${sim.circuitDepth}) produces:\n- **Top Outcomes**: ${topOutcomes || '100% |00⟩'}\n- **Gate Sequence**: ${
      circuit.gates.length === 0
        ? 'Empty'
        : [...circuit.gates]
            .sort((a, b) => a.step - b.step)
            .map((g) => (g.control !== undefined ? `${g.gate}(q${g.control}→q${g.target})` : `${g.gate}(q${g.target})`))
            .join(' → ')
    }${diagText}`;
  }

  if (q.includes('superposition')) {
    return 'Superposition means a qubit exists in a linear combination `|ψ⟩ = α|0⟩ + β|1⟩` before measurement (like a spinning coin). Applying a Hadamard (`H`) gate to `|0⟩` creates a 50/50 superposition.';
  }

  if (q.includes('entangle') || q.includes('cnot')) {
    return 'Entanglement links two qubits so their measurement outcomes are correlated regardless of distance. In a circuit, apply `H` to the control qubit and then `CNOT` to the target qubit.';
  }

  if (q.includes('grover')) {
    return "Grover's algorithm searches an unsorted database of N items in `O(√N)` steps instead of `O(N)`. It repeats two steps: an **Oracle** (flips the sign of the target state) and a **Diffuser** (amplifies the marked state's probability).";
  }

  if (q.includes('bloch')) {
    return 'The Bloch sphere maps a single qubit state to a 3D unit sphere: North Pole is `|0⟩`, South Pole is `|1⟩`, and the equator holds equal superpositions like `|+⟩` and `|−⟩`. When qubits are entangled, individual Bloch vectors shrink inside the sphere (purity < 1).';
  }

  return `I'm inspecting your live **${circuit.name}** circuit (${circuit.qubits} qubits, ${sim.gateCount} gates). Current simulated outcomes: ${topOutcomes}. Ask me to **"explain this circuit"**, **"debug mistakes"**, or **"create a Bell state / Grover search"**!`;
}
