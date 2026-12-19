"""Optional FastAPI Multi-Simulator Backend (Qiskit Aer, PennyLane, Cirq)."""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="QubitLab AI Multi-Simulator API")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])


class GateOp(BaseModel):
    gate: str
    target: int
    control: Optional[int] = None
    angle: Optional[float] = None
    step: int


class CircuitPayload(BaseModel):
    qubits: int
    shots: int = 1024
    gates: List[GateOp]


@app.get("/health")
def health():
    return {"status": "ok", "engine": "QubitLab Multi-Simulator"}


@app.post("/simulate/qiskit")
def simulate_qiskit(payload: CircuitPayload):
    try:
        from qiskit import QuantumCircuit
        from qiskit_aer import AerSimulator

        qc = QuantumCircuit(payload.qubits, payload.qubits)
        for g in sorted(payload.gates, key=lambda x: x.step):
            name = g.gate.lower()
            if name == "cnot" and g.control is not None:
                qc.cx(g.control, g.target)
            elif name == "cz" and g.control is not None:
                qc.cz(g.control, g.target)
            elif name == "swap" and g.control is not None:
                qc.swap(g.control, g.target)
            elif name in ("rx", "ry", "rz"):
                getattr(qc, name)(g.angle or 1.5708, g.target)
            elif name == "m":
                qc.measure(g.target, g.target)
            elif hasattr(qc, name):
                getattr(qc, name)(g.target)

        sim = AerSimulator()
        counts = sim.run(qc, shots=payload.shots).result().get_counts()
        return {"backend": "qiskit_aer", "counts": counts}
    except ImportError:
        return {"backend": "qiskit_aer", "error": "qiskit-aer not installed; frontend simulator active"}
