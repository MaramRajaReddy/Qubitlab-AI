export type GateType =
  | 'H'
  | 'X'
  | 'Y'
  | 'Z'
  | 'S'
  | 'T'
  | 'RX'
  | 'RY'
  | 'RZ'
  | 'CNOT'
  | 'CZ'
  | 'SWAP'
  | 'M';

export type SDKType = 'qiskit' | 'pennylane' | 'cirq' | 'openqasm';

export type BackendId = 'qiskit_aer' | 'pennylane' | 'cirq' | 'ideal_statevector';

export interface Complex {
  re: number;
  im: number;
}

export interface CircuitGate {
  id: string;
  gate: GateType;
  target: number;
  control?: number;
  angle?: number; // radians for RX, RY, RZ
  step: number;
}

export interface CircuitIR {
  name: string;
  qubits: number;
  steps: number;
  gates: CircuitGate[];
}

export interface BlochCoords {
  qubit: number;
  x: number;
  y: number;
  z: number;
  theta: number;
  phi: number;
  purity: number;
}

export interface StepSnapshot {
  step: number;
  label: string;
  statevector: Complex[];
  probabilities: Record<string, number>;
  bloch: BlochCoords[];
}

export interface BackendResult {
  backend: BackendId;
  label: string;
  framework: string;
  counts: Record<string, number>;
  probabilities: Record<string, number>;
  shots: number;
  executionMs: number;
  bitOrderNote: string;
  fidelityVsIdeal: number;
}

export interface SimulationOutput {
  snapshots: StepSnapshot[];
  finalStatevector: Complex[];
  idealProbabilities: Record<string, number>;
  bloch: BlochCoords[];
  backends: BackendResult[];
  circuitDepth: number;
  gateCount: number;
  entangledPairs: [number, number][];
}

export interface GateMeta {
  type: GateType;
  label: string;
  name: string;
  color: string;
  description: string;
  matrixText: string;
  isTwoQubit?: boolean;
  hasAngle?: boolean;
}
