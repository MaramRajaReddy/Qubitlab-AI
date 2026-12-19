import { CircuitIR } from './types';

export interface AlgorithmPreset {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: string;
  expectedOutcome: string;
  circuit: CircuitIR;
}

export const ALGORITHM_PRESETS: AlgorithmPreset[] = [
  {
    id: 'bell-state',
    name: 'Bell State |Φ+⟩',
    level: 'Beginner',
    summary: 'Hadamard creates superposition on q0, then CNOT entangles q0 and q1 into (|00⟩ + |11⟩)/√2.',
    expectedOutcome: '50% |00⟩, 50% |11⟩ (never 01 or 10)',
    circuit: {
      name: 'Bell State |Φ+⟩',
      qubits: 2,
      steps: 8,
      gates: [
        { id: 'b1', gate: 'H', target: 0, step: 0 },
        { id: 'b2', gate: 'CNOT', control: 0, target: 1, step: 1 },
        { id: 'b3', gate: 'M', target: 0, step: 2 },
        { id: 'b4', gate: 'M', target: 1, step: 2 },
      ],
    },
  },
  {
    id: 'grover-2q',
    name: "Grover's Search (|11⟩)",
    level: 'Intermediate',
    summary: 'Finds marked state |11⟩ among 4 items in 1 iteration: Superposition → Oracle (CZ) → Diffuser (H-X-CZ-X-H).',
    expectedOutcome: '100% |11⟩ in 1 quantum query',
    circuit: {
      name: "Grover's Search (|11⟩)",
      qubits: 2,
      steps: 9,
      gates: [
        { id: 'g1', gate: 'H', target: 0, step: 0 },
        { id: 'g2', gate: 'H', target: 1, step: 0 },
        { id: 'g3', gate: 'CZ', control: 0, target: 1, step: 1 },
        { id: 'g4', gate: 'H', target: 0, step: 2 },
        { id: 'g5', gate: 'H', target: 1, step: 2 },
        { id: 'g6', gate: 'X', target: 0, step: 3 },
        { id: 'g7', gate: 'X', target: 1, step: 3 },
        { id: 'g8', gate: 'CZ', control: 0, target: 1, step: 4 },
        { id: 'g9', gate: 'X', target: 0, step: 5 },
        { id: 'g10', gate: 'X', target: 1, step: 5 },
        { id: 'g11', gate: 'H', target: 0, step: 6 },
        { id: 'g12', gate: 'H', target: 1, step: 6 },
        { id: 'g13', gate: 'M', target: 0, step: 7 },
        { id: 'g14', gate: 'M', target: 1, step: 7 },
      ],
    },
  },
  {
    id: 'deutsch-balanced',
    name: "Deutsch's Algorithm",
    level: 'Intermediate',
    summary: 'Determines if f(x)=x is constant or balanced in 1 query using phase kickback.',
    expectedOutcome: 'q0 measures 1 (100% for balanced)',
    circuit: {
      name: "Deutsch's Algorithm",
      qubits: 2,
      steps: 8,
      gates: [
        { id: 'd1', gate: 'X', target: 1, step: 0 },
        { id: 'd2', gate: 'H', target: 0, step: 1 },
        { id: 'd3', gate: 'H', target: 1, step: 1 },
        { id: 'd4', gate: 'CNOT', control: 0, target: 1, step: 2 },
        { id: 'd5', gate: 'H', target: 0, step: 3 },
        { id: 'd6', gate: 'M', target: 0, step: 4 },
      ],
    },
  },
  {
    id: 'ghz-3q',
    name: 'GHZ State (3 Qubits)',
    level: 'Beginner',
    summary: 'Maximally entangled 3-qubit state (|000⟩ + |111⟩)/√2 used in quantum networks.',
    expectedOutcome: '50% |000⟩, 50% |111⟩',
    circuit: {
      name: 'GHZ State (3 Qubits)',
      qubits: 3,
      steps: 8,
      gates: [
        { id: 'z1', gate: 'H', target: 0, step: 0 },
        { id: 'z2', gate: 'CNOT', control: 0, target: 1, step: 1 },
        { id: 'z3', gate: 'CNOT', control: 1, target: 2, step: 2 },
        { id: 'z4', gate: 'M', target: 0, step: 3 },
        { id: 'z5', gate: 'M', target: 1, step: 3 },
        { id: 'z6', gate: 'M', target: 2, step: 3 },
      ],
    },
  },
  {
    id: 'qrng-3q',
    name: 'Quantum RNG (3-Bit)',
    level: 'Beginner',
    summary: 'True hardware-style randomness by putting 3 qubits into equal superposition.',
    expectedOutcome: '12.5% each across all 8 states (000–111)',
    circuit: {
      name: 'Quantum RNG (3-Bit)',
      qubits: 3,
      steps: 8,
      gates: [
        { id: 'q1', gate: 'H', target: 0, step: 0 },
        { id: 'q2', gate: 'H', target: 1, step: 0 },
        { id: 'q3', gate: 'H', target: 2, step: 0 },
        { id: 'q4', gate: 'M', target: 0, step: 1 },
        { id: 'q5', gate: 'M', target: 1, step: 1 },
        { id: 'q6', gate: 'M', target: 2, step: 1 },
      ],
    },
  },
  {
    id: 'hz-h-sandwich',
    name: 'H–Z–H Basis Change',
    level: 'Beginner',
    summary: 'Demonstrates phase-to-bit conversion: H·Z·H = X. Turns |0⟩ into |1⟩.',
    expectedOutcome: '100% |1⟩',
    circuit: {
      name: 'H–Z–H Basis Change',
      qubits: 2,
      steps: 8,
      gates: [
        { id: 'h1', gate: 'H', target: 0, step: 0 },
        { id: 'h2', gate: 'Z', target: 0, step: 1 },
        { id: 'h3', gate: 'H', target: 0, step: 2 },
        { id: 'h4', gate: 'M', target: 0, step: 3 },
      ],
    },
  },
  {
    id: 'superdense-coding',
    name: 'Superdense Coding (11)',
    level: 'Advanced',
    summary: 'Encodes 2 classical bits (11) using 1 entangled qubit via X + Z gates.',
    expectedOutcome: '100% |11⟩ decoded at receiver',
    circuit: {
      name: 'Superdense Coding (11)',
      qubits: 2,
      steps: 8,
      gates: [
        { id: 's1', gate: 'H', target: 0, step: 0 },
        { id: 's2', gate: 'CNOT', control: 0, target: 1, step: 1 },
        { id: 's3', gate: 'X', target: 0, step: 2 },
        { id: 's4', gate: 'Z', target: 0, step: 3 },
        { id: 's5', gate: 'CNOT', control: 0, target: 1, step: 4 },
        { id: 's6', gate: 'H', target: 0, step: 5 },
        { id: 's7', gate: 'M', target: 0, step: 6 },
        { id: 's8', gate: 'M', target: 1, step: 6 },
      ],
    },
  },
];

export interface LessonModule {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  analogy: string;
  math: string;
  keyTakeaway: string;
  presetId: string;
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const CURRICULUM_MODULES: LessonModule[] = [
  {
    id: 'mod-qubits',
    title: '1. Qubits & Superposition',
    level: 'Beginner',
    duration: '5 min',
    analogy: 'A classical bit is a coin lying flat (heads or tails). A qubit in superposition is a coin spinning in the air—it has probabilities of landing 0 or 1 when measured.',
    math: '|ψ⟩ = α|0⟩ + β|1⟩, where |α|² + |β|² = 1. Applying Hadamard H to |0⟩ gives (|0⟩ + |1⟩)/√2 (50% each).',
    keyTakeaway: 'Superposition is not "both 0 and 1 classically"; it is a complex linear combination whose amplitudes interfere before measurement.',
    presetId: 'qrng-3q',
    quiz: {
      question: 'What is the probability of measuring |1⟩ after applying H to |0⟩?',
      options: ['0%', '25%', '50%', '100%'],
      correctIndex: 2,
      explanation: 'H|0⟩ = (|0⟩ + |1⟩)/√2, so P(1) = (1/√2)² = 0.5 (50%).',
    },
  },
  {
    id: 'mod-gates',
    title: '2. Quantum Gates & Bloch Sphere',
    level: 'Beginner',
    duration: '6 min',
    analogy: 'Quantum gates are 3D rotations of an arrow on a globe (the Bloch sphere). X flips North to South; Z spins around the equator without changing 0/1 odds.',
    math: 'Every gate is a unitary matrix (U†U = I) preserving total probability. Notably, H·Z·H = X.',
    keyTakeaway: 'Phase changes (Z, S, T) are invisible in Z-basis measurement until interference (like another H gate) converts phase into probability.',
    presetId: 'hz-h-sandwich',
    quiz: {
      question: 'What does the sequence H → Z → H do to |0⟩?',
      options: ['Leaves it |0⟩', 'Flips it to |1⟩', 'Creates 50/50 superposition', 'Entangles it'],
      correctIndex: 1,
      explanation: 'H·Z·H equals Pauli-X, so |0⟩ becomes |1⟩ with 100% probability.',
    },
  },
  {
    id: 'mod-entanglement',
    title: '3. Entanglement & Bell States',
    level: 'Beginner',
    duration: '7 min',
    analogy: 'Two magical dice in different cities that always roll the exact same number, even though each roll is completely random.',
    math: '|Φ+⟩ = (|00⟩ + |11⟩)/√2. Cannot be factored into |ψ₁⟩ ⊗ |ψ₂⟩.',
    keyTakeaway: 'Apply H to the control qubit BEFORE CNOT. If you forget H, CNOT on |00⟩ does nothing!',
    presetId: 'bell-state',
    quiz: {
      question: 'In a Bell State |Φ+⟩ circuit, what happens if you forget the Hadamard gate before CNOT?',
      options: ['Output stays 100% |00⟩', 'Output becomes 50/50 |00⟩ and |11⟩', 'Output becomes |11⟩', 'Qubits still entangle'],
      correctIndex: 0,
      explanation: 'Without H, the control qubit remains |0⟩, so CNOT never triggers and the state stays |00⟩.',
    },
  },
  {
    id: 'mod-deutsch',
    title: '4. Deutsch-Jozsa & Phase Kickback',
    level: 'Intermediate',
    duration: '8 min',
    analogy: 'Checking whether a coin is fair (half heads, half tails) or rigged (all heads) in a single glance instead of checking half the coins.',
    math: 'Oracle Uf maps |x⟩|−⟩ → (−1)^{f(x)}|x⟩|−⟩. Interference cancels |0⟩ for balanced functions.',
    keyTakeaway: 'Phase kickback writes function values into the sign of amplitudes, enabling exponential query reduction for promise problems.',
    presetId: 'deutsch-balanced',
    quiz: {
      question: 'How many oracle queries does Deutsch-Jozsa need to distinguish constant vs balanced functions?',
      options: ['1 query', 'n queries', '2^(n-1) + 1 queries', 'N queries'],
      correctIndex: 0,
      explanation: 'Deutsch-Jozsa solves the problem deterministically in just 1 quantum query!',
    },
  },
  {
    id: 'mod-grover',
    title: "5. Grover's Search Algorithm",
    level: 'Intermediate',
    duration: '10 min',
    analogy: 'Finding 1 prize hidden in N closed boxes: classical search checks O(N) boxes; Grover boosts the prize amplitude in O(√N) steps.',
    math: '1) H⊗n uniform superposition  2) Oracle flips marked state sign  3) Diffuser reflects amplitudes about the mean.',
    keyTakeaway: 'For 2 qubits (N=4), exactly 1 Grover iteration amplifies the marked state |11⟩ to 100% probability.',
    presetId: 'grover-2q',
    quiz: {
      question: 'For N = 1,000,000 unsorted items, roughly how many steps does Grover need?',
      options: ['1,000,000', '500,000', '1,000', '20'],
      correctIndex: 2,
      explanation: 'Grover provides a quadratic speedup: √1,000,000 = 1,000 steps.',
    },
  },
];

export interface CodingChallenge {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  xp: number;
  prompt: string;
  hint: string;
  predictionQuestion: string;
  predictionOptions: string[];
  correctPredictionIndex: number;
  targetProbabilities: Record<string, number>;
  qubits: number;
}

export const CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'chal-superposition',
    title: 'Equal Superposition',
    difficulty: 'Beginner',
    xp: 50,
    prompt: 'Build a 2-qubit circuit where q0 is in equal superposition (50% |0⟩, 50% |1⟩) and q1 stays |0⟩.',
    hint: 'Place a Hadamard (H) gate on q0.',
    predictionQuestion: 'Before running: what will the measurement histogram show?',
    predictionOptions: ['100% |00⟩', '50% |00⟩ and 50% |10⟩', '50% |00⟩ and 50% |11⟩'],
    correctPredictionIndex: 1,
    targetProbabilities: { '00': 0.5, '01': 0, '10': 0.5, '11': 0 },
    qubits: 2,
  },
  {
    id: 'chal-bell',
    title: 'Create a Bell State |Φ+⟩',
    difficulty: 'Beginner',
    xp: 100,
    prompt: 'Entangle q0 and q1 so they always measure the same value: 50% |00⟩ and 50% |11⟩.',
    hint: 'Apply H on q0, then CNOT with control=q0 and target=q1.',
    predictionQuestion: 'What outcomes are impossible in an ideal Bell State |Φ+⟩?',
    predictionOptions: ['|00⟩ and |11⟩', '|01⟩ and |10⟩', 'All 4 outcomes are equally likely'],
    correctPredictionIndex: 1,
    targetProbabilities: { '00': 0.5, '01': 0, '10': 0, '11': 0.5 },
    qubits: 2,
  },
  {
    id: 'chal-phase-flip',
    title: 'Phase-to-Bit Sandwich',
    difficulty: 'Intermediate',
    xp: 150,
    prompt: 'Flip q0 from |0⟩ to |1⟩ WITHOUT using the X gate! (Output: 100% |10⟩).',
    hint: 'Use the identity H · Z · H = X on q0.',
    predictionQuestion: 'What does a Z gate alone do to |0⟩?',
    predictionOptions: ['Flips it to |1⟩', 'Nothing (Z|0⟩ = |0⟩)', 'Puts it in superposition'],
    correctPredictionIndex: 1,
    targetProbabilities: { '00': 0, '01': 0, '10': 1, '11': 0 },
    qubits: 2,
  },
];
