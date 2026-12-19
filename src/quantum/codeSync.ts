import { CircuitGate, CircuitIR, GateType, SDKType } from './types';

/**
 * Generates framework-specific quantum code from the CircuitIR (Source of Truth).
 */
export function circuitToCode(circuit: CircuitIR, sdk: SDKType): string {
  const n = circuit.qubits;
  const sorted = [...circuit.gates].sort((a, b) => a.step - b.step || a.target - b.target);

  if (sdk === 'qiskit') {
    const lines: string[] = [
      'from qiskit import QuantumCircuit',
      'from qiskit_aer import AerSimulator',
      '',
      `qc = QuantumCircuit(${n}, ${n})`,
    ];
    for (const g of sorted) {
      const ang = (g.angle ?? Math.PI / 2).toFixed(4);
      if (g.gate === 'CNOT' && g.control !== undefined) {
        lines.push(`qc.cx(${g.control}, ${g.target})`);
      } else if (g.gate === 'CZ' && g.control !== undefined) {
        lines.push(`qc.cz(${g.control}, ${g.target})`);
      } else if (g.gate === 'SWAP' && g.control !== undefined) {
        lines.push(`qc.swap(${g.control}, ${g.target})`);
      } else if (g.gate === 'RX' || g.gate === 'RY' || g.gate === 'RZ') {
        lines.push(`qc.${g.gate.toLowerCase()}(${ang}, ${g.target})`);
      } else if (g.gate === 'M') {
        lines.push(`qc.measure(${g.target}, ${g.target})`);
      } else {
        lines.push(`qc.${g.gate.toLowerCase()}(${g.target})`);
      }
    }
    lines.push('', 'sim = AerSimulator()', 'result = sim.run(qc, shots=1024).result()', 'counts = result.get_counts()');
    return lines.join('\n');
  }

  if (sdk === 'pennylane') {
    const lines: string[] = [
      'import pennylane as qml',
      '',
      `dev = qml.device("default.qubit", wires=${n})`,
      '',
      '@qml.qnode(dev, shots=1024)',
      'def circuit():',
    ];
    for (const g of sorted) {
      const ang = (g.angle ?? Math.PI / 2).toFixed(4);
      if (g.gate === 'CNOT' && g.control !== undefined) {
        lines.push(`    qml.CNOT(wires=[${g.control}, ${g.target}])`);
      } else if (g.gate === 'CZ' && g.control !== undefined) {
        lines.push(`    qml.CZ(wires=[${g.control}, ${g.target}])`);
      } else if (g.gate === 'SWAP' && g.control !== undefined) {
        lines.push(`    qml.SWAP(wires=[${g.control}, ${g.target}])`);
      } else if (g.gate === 'RX' || g.gate === 'RY' || g.gate === 'RZ') {
        lines.push(`    qml.${g.gate}(${ang}, wires=${g.target})`);
      } else if (g.gate === 'H') {
        lines.push(`    qml.Hadamard(wires=${g.target})`);
      } else if (g.gate === 'X' || g.gate === 'Y' || g.gate === 'Z') {
        lines.push(`    qml.Pauli${g.gate}(wires=${g.target})`);
      } else if (g.gate === 'S' || g.gate === 'T') {
        lines.push(`    qml.${g.gate}(wires=${g.target})`);
      }
    }
    if (sorted.every((g) => g.gate === 'M')) {
      lines.push('    pass');
    }
    lines.push(`    return qml.counts(wires=range(${n}))`);
    return lines.join('\n');
  }

  if (sdk === 'cirq') {
    const lines: string[] = [
      'import cirq',
      '',
      `q = cirq.LineQubit.range(${n})`,
      'circuit = cirq.Circuit(',
    ];
    for (const g of sorted) {
      const ang = (g.angle ?? Math.PI / 2).toFixed(4);
      if (g.gate === 'CNOT' && g.control !== undefined) {
        lines.push(`    cirq.CNOT(q[${g.control}], q[${g.target}]),`);
      } else if (g.gate === 'CZ' && g.control !== undefined) {
        lines.push(`    cirq.CZ(q[${g.control}], q[${g.target}]),`);
      } else if (g.gate === 'SWAP' && g.control !== undefined) {
        lines.push(`    cirq.SWAP(q[${g.control}], q[${g.target}]),`);
      } else if (g.gate === 'RX' || g.gate === 'RY' || g.gate === 'RZ') {
        lines.push(`    cirq.r${g.gate[1].toLowerCase()}(${ang}).on(q[${g.target}]),`);
      } else if (g.gate === 'M') {
        lines.push(`    cirq.measure(q[${g.target}], key="m${g.target}"),`);
      } else {
        lines.push(`    cirq.${g.gate}(q[${g.target}]),`);
      }
    }
    lines.push(')', '', 'sim = cirq.Simulator()', 'result = sim.run(circuit, repetitions=1024)');
    return lines.join('\n');
  }

  // OpenQASM 3.0
  const lines: string[] = [
    'OPENQASM 3.0;',
    'include "stdgates.inc";',
    `qubit[${n}] q;`,
    `bit[${n}] c;`,
    '',
  ];
  for (const g of sorted) {
    const ang = (g.angle ?? Math.PI / 2).toFixed(4);
    if (g.gate === 'CNOT' && g.control !== undefined) {
      lines.push(`cx q[${g.control}], q[${g.target}];`);
    } else if (g.gate === 'CZ' && g.control !== undefined) {
      lines.push(`cz q[${g.control}], q[${g.target}];`);
    } else if (g.gate === 'SWAP' && g.control !== undefined) {
      lines.push(`swap q[${g.control}], q[${g.target}];`);
    } else if (g.gate === 'RX' || g.gate === 'RY' || g.gate === 'RZ') {
      lines.push(`${g.gate.toLowerCase()}(${ang}) q[${g.target}];`);
    } else if (g.gate === 'M') {
      lines.push(`c[${g.target}] = measure q[${g.target}];`);
    } else {
      lines.push(`${g.gate.toLowerCase()} q[${g.target}];`);
    }
  }
  return lines.join('\n');
}

/**
 * Bi-directional parser: converts edited Qiskit, PennyLane, Cirq, or OpenQASM 3.0 code back into CircuitIR.
 */
export function codeToCircuit(code: string, sdk: SDKType, prev: CircuitIR): CircuitIR {
  const gates: CircuitGate[] = [];
  let maxQubit = prev.qubits - 1;
  const lines = code.split('\n');

  // Track next available step per qubit for compact scheduling
  const qubitNextStep: Record<number, number> = {};
  const nextStepFor = (...qs: number[]) => {
    const s = Math.max(0, ...qs.map((q) => qubitNextStep[q] ?? 0));
    qs.forEach((q) => (qubitNextStep[q] = s + 1));
    return s;
  };

  const pushGate = (gate: GateType, target: number, control?: number, angle?: number) => {
    if (Number.isNaN(target) || target < 0 || target > 4) return;
    if (control !== undefined && (Number.isNaN(control) || control < 0 || control > 4)) return;
    maxQubit = Math.max(maxQubit, target, control ?? 0);
    const step = control !== undefined ? nextStepFor(control, target) : nextStepFor(target);
    gates.push({
      id: `g_${gates.length}_${Date.now()}`,
      gate,
      target,
      control,
      angle,
      step,
    });
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;

    // Detect qubit count declarations
    const qiskitDecl = line.match(/QuantumCircuit\((\d+)/);
    if (qiskitDecl) maxQubit = Math.max(maxQubit, Math.min(4, parseInt(qiskitDecl[1], 10) - 1));
    const qasmDecl = line.match(/qubit\[(\d+)\]/);
    if (qasmDecl) maxQubit = Math.max(maxQubit, Math.min(4, parseInt(qasmDecl[1], 10) - 1));

    if (sdk === 'qiskit') {
      let m: RegExpMatchArray | null;
      if ((m = line.match(/qc\.cx\((\d+)\s*,\s*(\d+)\)/))) pushGate('CNOT', +m[2], +m[1]);
      else if ((m = line.match(/qc\.cz\((\d+)\s*,\s*(\d+)\)/))) pushGate('CZ', +m[2], +m[1]);
      else if ((m = line.match(/qc\.swap\((\d+)\s*,\s*(\d+)\)/))) pushGate('SWAP', +m[2], +m[1]);
      else if ((m = line.match(/qc\.(rx|ry|rz)\(([^,]+),\s*(\d+)\)/)))
        pushGate(m[1].toUpperCase() as GateType, +m[3], undefined, parseFloat(m[2]) || Math.PI / 2);
      else if ((m = line.match(/qc\.measure\((\d+)\s*,\s*(\d+)\)/))) pushGate('M', +m[1]);
      else if ((m = line.match(/qc\.(h|x|y|z|s|t)\((\d+)\)/)))
        pushGate(m[1].toUpperCase() as GateType, +m[2]);
    } else if (sdk === 'pennylane') {
      let m: RegExpMatchArray | null;
      if ((m = line.match(/qml\.CNOT\(wires=\[(\d+)\s*,\s*(\d+)\]\)/))) pushGate('CNOT', +m[2], +m[1]);
      else if ((m = line.match(/qml\.CZ\(wires=\[(\d+)\s*,\s*(\d+)\]\)/))) pushGate('CZ', +m[2], +m[1]);
      else if ((m = line.match(/qml\.SWAP\(wires=\[(\d+)\s*,\s*(\d+)\]\)/))) pushGate('SWAP', +m[2], +m[1]);
      else if ((m = line.match(/qml\.(RX|RY|RZ)\(([^,]+),\s*wires=(\d+)\)/)))
        pushGate(m[1] as GateType, +m[3], undefined, parseFloat(m[2]) || Math.PI / 2);
      else if ((m = line.match(/qml\.Hadamard\(wires=(\d+)\)/))) pushGate('H', +m[1]);
      else if ((m = line.match(/qml\.Pauli(X|Y|Z)\(wires=(\d+)\)/))) pushGate(m[1] as GateType, +m[2]);
      else if ((m = line.match(/qml\.(S|T)\(wires=(\d+)\)/))) pushGate(m[1] as GateType, +m[2]);
    } else if (sdk === 'cirq') {
      let m: RegExpMatchArray | null;
      if ((m = line.match(/cirq\.CNOT\(q\[(\d+)\]\s*,\s*q\[(\d+)\]\)/))) pushGate('CNOT', +m[2], +m[1]);
      else if ((m = line.match(/cirq\.CZ\(q\[(\d+)\]\s*,\s*q\[(\d+)\]\)/))) pushGate('CZ', +m[2], +m[1]);
      else if ((m = line.match(/cirq\.SWAP\(q\[(\d+)\]\s*,\s*q\[(\d+)\]\)/))) pushGate('SWAP', +m[2], +m[1]);
      else if ((m = line.match(/cirq\.(rx|ry|rz)\(([^)]+)\)\.on\(q\[(\d+)\]\)/)))
        pushGate(m[1].toUpperCase() as GateType, +m[3], undefined, parseFloat(m[2]) || Math.PI / 2);
      else if ((m = line.match(/cirq\.measure\(q\[(\d+)\]/))) pushGate('M', +m[1]);
      else if ((m = line.match(/cirq\.(H|X|Y|Z|S|T)\(q\[(\d+)\]\)/))) pushGate(m[1] as GateType, +m[2]);
    } else {
      // OpenQASM
      let m: RegExpMatchArray | null;
      if ((m = line.match(/^cx\s+q\[(\d+)\]\s*,\s*q\[(\d+)\]/))) pushGate('CNOT', +m[2], +m[1]);
      else if ((m = line.match(/^cz\s+q\[(\d+)\]\s*,\s*q\[(\d+)\]/))) pushGate('CZ', +m[2], +m[1]);
      else if ((m = line.match(/^swap\s+q\[(\d+)\]\s*,\s*q\[(\d+)\]/))) pushGate('SWAP', +m[2], +m[1]);
      else if ((m = line.match(/^(rx|ry|rz)\(([^)]+)\)\s+q\[(\d+)\]/)))
        pushGate(m[1].toUpperCase() as GateType, +m[3], undefined, parseFloat(m[2]) || Math.PI / 2);
      else if ((m = line.match(/measure\s+q\[(\d+)\]/))) pushGate('M', +m[1]);
      else if ((m = line.match(/^(h|x|y|z|s|t)\s+q\[(\d+)\]/)))
        pushGate(m[1].toUpperCase() as GateType, +m[2]);
    }
  }

  const maxStep = gates.reduce((acc, g) => Math.max(acc, g.step), 5);
  return {
    name: prev.name,
    qubits: Math.max(2, Math.min(5, maxQubit + 1)),
    steps: Math.max(8, maxStep + 2),
    gates,
  };
}
