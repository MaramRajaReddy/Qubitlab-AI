# QubitLab AI — 3-Page Judge Pitch Deck

---

## Page 1: The Problem, Market Gap & Our Solution

### The One-Line Pitch
> **"Students predict, build, and run a quantum circuit across Qiskit, PennyLane, and Cirq in one browser studio—watch the 3D Bloch sphere and probabilities evolve gate-by-gate—and an AI tutor grounded in the live simulator explains why the result happened."**

### Why Quantum Education Is Broken Today
- **Too Abstract:** Qubits behave like spinning coins (`|ψ⟩ = α|0⟩ + β|1⟩`) that collapse when measured. Static PDFs and equations cannot build intuition for superposition, phase, or entanglement.
- **Fragmented Ecosystems:** Students must install and switch between IBM Qiskit, Xanadu PennyLane, and Google Cirq—each with different syntax and bit-ordering.
- **Blind AI Chatbots:** Standard LLMs hallucinate quantum outputs because they are disconnected from actual simulation math.

### Three Gaps We Claim Over Existing Tools
1. **Browser Multi-SDK 2-Way Sync:** Unlike IBM Composer (IBM-only) or Q.js (1-way Braket), QubitLab syncs **Qiskit ↔ PennyLane ↔ Cirq ↔ OpenQASM 3.0** bi-directionally with the visual composer.
2. **Circuit-Aware AI Tutor:** Our AI inspects the learner's **exact circuit and simulator output** to catch real bugs (e.g., forgetting `H` before `CNOT`).
3. **Circuit-Level Instructor Telemetry:** Instead of generic quiz scores, instructors see *why* students fail (e.g., *"42% forgot Hadamard before CNOT"*).

---

## Page 2: Live 3-Minute Demo Flow

### Step 1 — Visual Circuit + 2-Way Code Sync (45s)
1. Open **Simulator Studio** and load **Bell State `|Φ+⟩`** (`H` on `q0`, `CNOT` `q0 → q1`, `M`).
2. Point out the **vertical CNOT connector** and **live `P(|1⟩) = 50%` wire bars**.
3. Switch the code editor tabs between **Qiskit**, **PennyLane**, **Cirq**, and **OpenQASM 3.0** to show instant 2-way synchronization.

### Step 2 — Time-Travel Stepper & 3D Bloch Sphere (45s)
1. Drag the **Time-Travel Stepper** from `Initial |00⟩` → `Step 1 (H)` → `Step 2 (CNOT)`.
2. Show the **3D WebGL Bloch Sphere** smoothly rotating to the equator (`|+⟩`, Pure `1.00`) after `H`, then shrinking to the center (**Entangled `0.50`**) after `CNOT`.
3. Hover over the **SVG Measurement Histogram** to compare **Ideal (Cyan)** vs **Qiskit Aer / PennyLane / Cirq (Violet)** shot counts, and toggle **NISQ Noise**.

### Step 3 — Grounded AI Tutor & Predict-Build-Verify Loop (45s)
1. Remove the `H` gate on `q0`—the **AI Debugger** immediately warns: *"CNOT on q0→q1 has control in |0⟩ — add H before CNOT."*
2. Type **"Build Grover's search"** in the AI Tutor—it generates the full 2-qubit Oracle + Diffuser circuit (`100% |11⟩`).
3. Switch to **Learn & Challenges** (show **Predict → Build → Verify** auto-grader) and **Instructor Analytics** (cohort misconception breakdown).

---

## Page 3: Technical Rigor, Impact & Judge Q&A

### Technical Highlights
- **Zero-Latency Exact Engine:** Custom TypeScript complex-number statevector simulator (`src/quantum/simulator.ts`) with reduced density matrix Bloch extraction (`computeBlochCoords`) and classical fidelity scoring—works 100% in-browser with zero server failure risk, backed by an optional FastAPI Qiskit Aer endpoint (`backend/main.py`).
- **Automated Grading:** Equivalence checker grades student circuits by state probability fidelity rather than rigid gate matching.

### Quick Judge Q&A Cheat Sheet
- **Q: Why build a browser simulator if Qiskit Aer exists?**  
  *A: For 1–5 qubit educational circuits, an exact browser statevector engine guarantees instant zero-setup interaction during classrooms/demos while our FastAPI adapter bridges to Qiskit Aer for larger/cloud workloads.*
- **Q: How do you prevent AI hallucinations?**  
  *A: "Simulator computes; AI explains." Our tutor receives the deterministic statevector, probabilities, and rule-based diagnostics directly from the simulator.*
- **Q: What is the workforce impact?**  
  *A: Lowers the barrier from PhD-level linear algebra to visual, multi-framework fluency across Qiskit, PennyLane, and Cirq.*
