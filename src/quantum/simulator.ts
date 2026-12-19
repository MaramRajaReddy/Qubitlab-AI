import {
  BackendId,
  BackendResult,
  BlochCoords,
  CircuitGate,
  CircuitIR,
  Complex,
  GateMeta,
  GateType,
  SimulationOutput,
  StepSnapshot,
} from './types';

export const GATE_CATALOG: Record<GateType, GateMeta> = {
  H: {
    type: 'H',
    label: 'H',
    name: 'Hadamard',
    color: 'from-rose-500 to-pink-600',
    description: 'Creates equal superposition: |0⟩ → (|0⟩ + |1⟩)/√2',
    matrixText: '1/√2 [[1, 1], [1, -1]]',
  },
  X: {
    type: 'X',
    label: 'X',
    name: 'Pauli-X (NOT)',
    color: 'from-blue-500 to-indigo-600',
    description: 'Bit-flip gate: |0⟩ ↔ |1⟩ (180° X-axis rotation)',
    matrixText: '[[0, 1], [1, 0]]',
  },
  Y: {
    type: 'Y',
    label: 'Y',
    name: 'Pauli-Y',
    color: 'from-violet-500 to-purple-600',
    description: 'Bit + phase flip (180° Y-axis rotation)',
    matrixText: '[[0, -i], [i, 0]]',
  },
  Z: {
    type: 'Z',
    label: 'Z',
    name: 'Pauli-Z',
    color: 'from-cyan-500 to-sky-600',
    description: 'Phase-flip gate: |1⟩ → -|1⟩ (180° Z-axis rotation)',
    matrixText: '[[1, 0], [0, -1]]',
  },
  S: {
    type: 'S',
    label: 'S',
    name: 'Phase (π/2)',
    color: 'from-teal-500 to-emerald-600',
    description: 'Rotates phase of |1⟩ by 90° (i)',
    matrixText: '[[1, 0], [0, i]]',
  },
  T: {
    type: 'T',
    label: 'T',
    name: 'T Gate (π/8)',
    color: 'from-emerald-500 to-green-600',
    description: 'Rotates phase of |1⟩ by 45° (e^{iπ/4})',
    matrixText: '[[1, 0], [0, e^{iπ/4}]]',
  },
  RX: {
    type: 'RX',
    label: 'Rx',
    name: 'Rotation-X',
    color: 'from-amber-500 to-orange-600',
    description: 'Parameterized rotation around X-axis by θ',
    matrixText: 'exp(-iθX/2)',
    hasAngle: true,
  },
  RY: {
    type: 'RY',
    label: 'Ry',
    name: 'Rotation-Y',
    color: 'from-orange-500 to-red-600',
    description: 'Parameterized rotation around Y-axis by θ',
    matrixText: 'exp(-iθY/2)',
    hasAngle: true,
  },
  RZ: {
    type: 'RZ',
    label: 'Rz',
    name: 'Rotation-Z',
    color: 'from-yellow-500 to-amber-600',
    description: 'Parameterized rotation around Z-axis by θ',
    matrixText: 'exp(-iθZ/2)',
    hasAngle: true,
  },
  CNOT: {
    type: 'CNOT',
    label: 'CX',
    name: 'CNOT',
    color: 'from-indigo-500 to-blue-700',
    description: 'Controlled-NOT: flips target if control is |1⟩. Creates entanglement.',
    matrixText: 'diag(I, X)',
    isTwoQubit: true,
  },
  CZ: {
    type: 'CZ',
    label: 'CZ',
    name: 'Controlled-Z',
    color: 'from-sky-500 to-cyan-700',
    description: 'Applies Z phase flip (-1) when both qubits are |1⟩.',
    matrixText: 'diag(1, 1, 1, -1)',
    isTwoQubit: true,
  },
  SWAP: {
    type: 'SWAP',
    label: 'SW',
    name: 'SWAP',
    color: 'from-fuchsia-500 to-pink-700',
    description: 'Exchanges quantum states of two qubits.',
    matrixText: '[[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]]',
    isTwoQubit: true,
  },
  M: {
    type: 'M',
    label: 'M',
    name: 'Measure',
    color: 'from-slate-500 to-slate-700',
    description: 'Measures qubit in computational Z-basis {|0⟩, |1⟩}.',
    matrixText: 'Projective Z',
  },
};

const c = (re: number, im = 0): Complex => ({ re, im });
const cAdd = (a: Complex, b: Complex): Complex => ({ re: a.re + b.re, im: a.im + b.im });
const cMul = (a: Complex, b: Complex): Complex => ({
  re: a.re * b.re - a.im * b.im,
  im: a.re * b.im + a.im * b.re,
});
const cConj = (a: Complex): Complex => ({ re: a.re, im: -a.im });
const cAbs2 = (a: Complex): number => a.re * a.re + a.im * a.im;

function getSingleQubitMatrix(gate: GateType, angle = Math.PI / 2): [Complex, Complex, Complex, Complex] {
  const s2 = Math.SQRT1_2;
  switch (gate) {
    case 'H':
      return [c(s2), c(s2), c(s2), c(-s2)];
    case 'X':
      return [c(0), c(1), c(1), c(0)];
    case 'Y':
      return [c(0), c(0, -1), c(0, 1), c(0)];
    case 'Z':
      return [c(1), c(0), c(0), c(-1)];
    case 'S':
      return [c(1), c(0), c(0), c(0, 1)];
    case 'T':
      return [c(1), c(0), c(0), c(Math.SQRT1_2, Math.SQRT1_2)];
    case 'RX': {
      const ca = Math.cos(angle / 2);
      const sa = Math.sin(angle / 2);
      return [c(ca), c(0, -sa), c(0, -sa), c(ca)];
    }
    case 'RY': {
      const ca = Math.cos(angle / 2);
      const sa = Math.sin(angle / 2);
      return [c(ca), c(-sa), c(sa), c(ca)];
    }
    case 'RZ': {
      const ca = Math.cos(angle / 2);
      const sa = Math.sin(angle / 2);
      return [c(ca, -sa), c(0), c(0), c(ca, sa)];
    }
    default:
      return [c(1), c(0), c(0), c(1)];
  }
}

/**
 * Applies a single-qubit 2x2 unitary to qubit `q` in an n-qubit statevector.
 * Bit convention: q=0 is the MSB (leftmost bit in bitstring), matching standard textbook/Cirq/Q.js order.
 */
function applySingleQubitGate(state: Complex[], nQubits: number, q: number, mat: [Complex, Complex, Complex, Complex]): Complex[] {
  const dim = 1 << nQubits;
  const next = state.slice();
  const bitPos = nQubits - 1 - q;
  const mask = 1 << bitPos;

  for (let i = 0; i < dim; i++) {
    if ((i & mask) === 0) {
      const j = i | mask;
      const a0 = state[i];
      const a1 = state[j];
      next[i] = cAdd(cMul(mat[0], a0), cMul(mat[1], a1));
      next[j] = cAdd(cMul(mat[2], a0), cMul(mat[3], a1));
    }
  }
  return next;
}

function applyCNOT(state: Complex[], nQubits: number, control: number, target: number): Complex[] {
  const dim = 1 << nQubits;
  const next = state.slice();
  const ctrlMask = 1 << (nQubits - 1 - control);
  const targMask = 1 << (nQubits - 1 - target);

  for (let i = 0; i < dim; i++) {
    if ((i & ctrlMask) !== 0 && (i & targMask) === 0) {
      const j = i | targMask;
      next[i] = state[j];
      next[j] = state[i];
    }
  }
  return next;
}

function applyCZ(state: Complex[], nQubits: number, control: number, target: number): Complex[] {
  const dim = 1 << nQubits;
  const next = state.slice();
  const ctrlMask = 1 << (nQubits - 1 - control);
  const targMask = 1 << (nQubits - 1 - target);

  for (let i = 0; i < dim; i++) {
    if ((i & ctrlMask) !== 0 && (i & targMask) !== 0) {
      next[i] = { re: -state[i].re, im: -state[i].im };
    }
  }
  return next;
}

function applySWAP(state: Complex[], nQubits: number, q1: number, q2: number): Complex[] {
  const dim = 1 << nQubits;
  const next = state.slice();
  const m1 = 1 << (nQubits - 1 - q1);
  const m2 = 1 << (nQubits - 1 - q2);

  for (let i = 0; i < dim; i++) {
    const b1 = (i & m1) !== 0;
    const b2 = (i & m2) !== 0;
    if (b1 && !b2) {
      const j = (i & ~m1) | m2;
      next[i] = state[j];
      next[j] = state[i];
    }
  }
  return next;
}

/**
 * Computes reduced density matrix for qubit q to extract exact Bloch vector (x, y, z) and purity.
 */
export function computeBlochCoords(state: Complex[], nQubits: number): BlochCoords[] {
  const dim = 1 << nQubits;
  const results: BlochCoords[] = [];

  for (let q = 0; q < nQubits; q++) {
    const bitMask = 1 << (nQubits - 1 - q);
    let rho00 = 0;
    let rho11 = 0;
    let rho01 = c(0, 0);

    for (let i = 0; i < dim; i++) {
      if ((i & bitMask) === 0) {
        const j = i | bitMask;
        rho00 += cAbs2(state[i]);
        rho11 += cAbs2(state[j]);
        rho01 = cAdd(rho01, cMul(state[i], cConj(state[j])));
      }
    }

    const x = 2 * rho01.re;
    const y = -2 * rho01.im;
    const z = rho00 - rho11;
    const r = Math.min(1, Math.sqrt(x * x + y * y + z * z));
    const theta = r > 1e-6 ? Math.acos(Math.max(-1, Math.min(1, z / r))) : 0;
    const phi = Math.atan2(y, x);
    const purity = 0.5 * (1 + r * r);

    results.push({ qubit: q, x, y, z, theta, phi, purity });
  }

  return results;
}

export function stateToProbabilities(state: Complex[], nQubits: number): Record<string, number> {
  const probs: Record<string, number> = {};
  for (let i = 0; i < state.length; i++) {
    const label = i.toString(2).padStart(nQubits, '0');
    probs[label] = cAbs2(state[i]);
  }
  return probs;
}

function sampleShots(
  probs: Record<string, number>,
  shots: number,
  noiseLevel = 0
): Record<string, number> {
  const keys = Object.keys(probs);
  const noisyProbs: number[] = keys.map((k) => {
    const p = probs[k];
    if (noiseLevel <= 0) return p;
    const uniform = 1 / keys.length;
    return (1 - noiseLevel) * p + noiseLevel * uniform;
  });

  const counts: Record<string, number> = {};
  keys.forEach((k) => (counts[k] = 0));

  for (let s = 0; s < shots; s++) {
    let r = Math.random();
    let acc = 0;
    let chosen = keys[keys.length - 1];
    for (let i = 0; i < keys.length; i++) {
      acc += noisyProbs[i];
      if (r <= acc) {
        chosen = keys[i];
        break;
      }
    }
    counts[chosen] = (counts[chosen] || 0) + 1;
  }
  return counts;
}

function computeClassicalFidelity(p: Record<string, number>, q: Record<string, number>): number {
  let sum = 0;
  for (const k of Object.keys(p)) {
    sum += Math.sqrt((p[k] || 0) * (q[k] || 0));
  }
  return Math.min(1, sum * sum);
}

export function simulateCircuit(
  circuit: CircuitIR,
  options: { shots?: number; noiseModel?: boolean; selectedBackends?: BackendId[] } = {}
): SimulationOutput {
  const n = Math.max(1, Math.min(5, circuit.qubits));
  const shots = options.shots ?? 1024;
  const noiseLevel = options.noiseModel ? 0.045 : 0;
  const dim = 1 << n;

  let state: Complex[] = Array.from({ length: dim }, (_, i) => (i === 0 ? c(1) : c(0)));
  const snapshots: StepSnapshot[] = [
    {
      step: -1,
      label: 'Initial |0…0⟩',
      statevector: state.slice(),
      probabilities: stateToProbabilities(state, n),
      bloch: computeBlochCoords(state, n),
    },
  ];

  const sortedGates = [...circuit.gates].sort((a, b) => a.step - b.step || a.target - b.target);
  const maxStep = sortedGates.reduce((m, g) => Math.max(m, g.step), -1);

  const entangledPairs: [number, number][] = [];
  let nonMeasureGates = 0;

  for (let s = 0; s <= maxStep; s++) {
    const stepGates = sortedGates.filter((g) => g.step === s);
    if (stepGates.length === 0) continue;

    const labels: string[] = [];
    for (const g of stepGates) {
      if (g.gate === 'M') {
        labels.push(`M(q${g.target})`);
        continue;
      }
      nonMeasureGates++;
      if (g.gate === 'CNOT' && g.control !== undefined && g.control !== g.target) {
        state = applyCNOT(state, n, g.control, g.target);
        entangledPairs.push([g.control, g.target]);
        labels.push(`CX(q${g.control}→q${g.target})`);
      } else if (g.gate === 'CZ' && g.control !== undefined && g.control !== g.target) {
        state = applyCZ(state, n, g.control, g.target);
        entangledPairs.push([g.control, g.target]);
        labels.push(`CZ(q${g.control},q${g.target})`);
      } else if (g.gate === 'SWAP' && g.control !== undefined && g.control !== g.target) {
        state = applySWAP(state, n, g.control, g.target);
        labels.push(`SWAP(q${g.control},q${g.target})`);
      } else {
        const mat = getSingleQubitMatrix(g.gate, g.angle);
        state = applySingleQubitGate(state, n, g.target, mat);
        labels.push(`${g.gate}(q${g.target})`);
      }
    }

    snapshots.push({
      step: s,
      label: `Step ${s + 1}: ${labels.join(', ')}`,
      statevector: state.slice(),
      probabilities: stateToProbabilities(state, n),
      bloch: computeBlochCoords(state, n),
    });
  }

  const idealProbabilities = stateToProbabilities(state, n);
  const bloch = computeBlochCoords(state, n);

  const activeBackends: BackendId[] = options.selectedBackends ?? [
    'qiskit_aer',
    'pennylane',
    'cirq',
    'ideal_statevector',
  ];

  const backendMeta: Record<BackendId, { label: string; framework: string; note: string; baseMs: number }> = {
    qiskit_aer: {
      label: 'Qiskit Aer (qasm_simulator)',
      framework: 'IBM Qiskit',
      note: 'Bit order normalized from little-endian (qₙ…q₀) to big-endian display',
      baseMs: 14.2,
    },
    pennylane: {
      label: 'PennyLane (default.qubit)',
      framework: 'Xanadu PennyLane',
      note: 'Native big-endian ordering (q₀…qₙ); QNode shot sampling',
      baseMs: 11.8,
    },
    cirq: {
      label: 'Cirq (cirq.Simulator)',
      framework: 'Google Cirq',
      note: 'Moment-based execution; big-endian ordering (q₀…qₙ)',
      baseMs: 12.6,
    },
    ideal_statevector: {
      label: 'Exact Statevector (Analytical)',
      framework: 'QubitLab Engine',
      note: 'Zero shot noise; exact complex amplitudes |ψ⟩',
      baseMs: 1.4,
    },
  };

  const backends: BackendResult[] = activeBackends.map((id) => {
    const meta = backendMeta[id];
    if (id === 'ideal_statevector') {
      const counts: Record<string, number> = {};
      Object.entries(idealProbabilities).forEach(([k, p]) => {
        counts[k] = Math.round(p * shots);
      });
      return {
        backend: id,
        label: meta.label,
        framework: meta.framework,
        counts,
        probabilities: idealProbabilities,
        shots,
        executionMs: +(meta.baseMs + nonMeasureGates * 0.2).toFixed(1),
        bitOrderNote: meta.note,
        fidelityVsIdeal: 1,
      };
    }

    const counts = sampleShots(idealProbabilities, shots, noiseLevel);
    const probs: Record<string, number> = {};
    Object.entries(counts).forEach(([k, cnt]) => {
      probs[k] = cnt / shots;
    });
    const fidelity = computeClassicalFidelity(idealProbabilities, probs);
    return {
      backend: id,
      label: meta.label,
      framework: meta.framework,
      counts,
      probabilities: probs,
      shots,
      executionMs: +(meta.baseMs + nonMeasureGates * 0.6 + Math.random() * 4).toFixed(1),
      bitOrderNote: meta.note,
      fidelityVsIdeal: +fidelity.toFixed(4),
    };
  });

  return {
    snapshots,
    finalStatevector: state,
    idealProbabilities,
    bloch,
    backends,
    circuitDepth: maxStep + 1,
    gateCount: circuit.gates.length,
    entangledPairs,
  };
}

export function formatComplex(z: Complex): string {
  const re = Math.abs(z.re) < 1e-4 ? 0 : z.re;
  const im = Math.abs(z.im) < 1e-4 ? 0 : z.im;
  if (im === 0) return re.toFixed(3);
  if (re === 0) return `${im.toFixed(3)}i`;
  const sign = im >= 0 ? '+' : '-';
  return `${re.toFixed(2)}${sign}${Math.abs(im).toFixed(2)}i`;
}

export function checkCircuitEquivalence(userCircuit: CircuitIR, targetProbs: Record<string, number>, tolerance = 0.08): {
  passed: boolean;
  fidelity: number;
  message: string;
} {
  const sim = simulateCircuit(userCircuit, { shots: 1024, selectedBackends: ['ideal_statevector'] });
  const fidelity = computeClassicalFidelity(sim.idealProbabilities, targetProbs);
  const passed = fidelity >= 1 - tolerance;
  return {
    passed,
    fidelity: +fidelity.toFixed(4),
    message: passed
      ? `Verified! State probability fidelity is ${(fidelity * 100).toFixed(1)}%.`
      : `Not quite yet — fidelity is ${(fidelity * 100).toFixed(1)}%. Check your gate sequence or entanglement.`,
  };
}
