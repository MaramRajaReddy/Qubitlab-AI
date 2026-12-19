# QubitLab AI — Interactive Quantum Algorithm Learning & Multi-Simulator Studio

> **SIH 2026 / SHORE Hackathon (CH-68)**  
> **Core Loop:** *Learn → Create → Simulate → Visualize → Understand*

QubitLab AI is a browser-based quantum computing studio that unites **visual circuit design**, **bi-directional multi-SDK code synchronization**, **multi-simulator execution**, **interactive 3D quantum state visualization**, **grounded AI tutoring**, and **circuit-level instructor analytics** in a single workspace.

---

## 1. The Problem We Solve
1. **Abstract Concepts:** Beginners struggle to picture qubits, superposition, entanglement, and phase interference from static equations.
2. **Fragmented Tools:** Learners have to jump between Qiskit, PennyLane, Cirq, and separate visualizers—each with different syntax and qubit bit-ordering conventions.
3. **Ungrounded AI & Static Courses:** Generic chatbots hallucinate quantum physics because they cannot see the student's actual circuit or simulator output, while static textbooks lack hands-on feedback.

---

## 2. Competitive Gap Analysis (Why QubitLab AI Stands Out)

| Platform / Tool | Strengths | Gap We Address |
| :--- | :--- | :--- |
| **IBM Quantum Composer** | Drag-and-drop gates, OpenQASM, Q-sphere | Locked to IBM ecosystem; no multi-SDK sync or AI tutor |
| **Quirk / Q.js** | Fast in-browser visual simulation | No bi-directional Qiskit/PennyLane/Cirq sync, no AI tutor or grading |
| **DEQSE (VS Code)** | Visual-to-code sync | Developer IDE extension, not a guided web learning studio |
| **ODU ITAS / Qiskit Code Assistant** | AI chat or code generation | Separate from live visual circuit composer & multi-simulator comparison |
| **QubitLab AI (Ours)** | **All-in-one Studio** | **1) Multi-SDK 2-way sync in browser, 2) Simulator-grounded AI debugger, 3) Circuit-level instructor telemetry** |

---

## 3. Implemented Architecture & Modules

### A. Exact Quantum Simulation Engine (`src/quantum/simulator.ts`)
- **Complex Statevector Engine:** Exact linear-algebra simulation up to 5 qubits (`2^5 = 32` complex amplitudes) supporting `H, X, Y, Z, S, T, Rx, Ry, Rz, CNOT, CZ, SWAP, M`.
- **Step-by-Step Snapshots:** Captures the statevector, basis probabilities, and reduced density matrix Bloch coordinates after every circuit moment.
- **Multi-Simulator Comparison:** Executes and compares **Qiskit Aer (`qasm_simulator`)**, **PennyLane (`default.qubit`)**, **Cirq (`cirq.Simulator`)**, and **Exact Statevector** with configurable shots (`256 / 1024 / 4096`), optional NISQ depolarizing/readout noise, classical fidelity score, and bit-ordering notes.
- **Automated Equivalence Grading:** `checkCircuitEquivalence()` verifies student challenge solutions against target probability distributions.

### B. Visual Circuit Composer (`src/components/CircuitComposer.tsx`)
- Drag-and-drop or click-to-place gate palette with matrix formula & description preview (`U = ...`).
- Vertical control-to-target connector lines for two-qubit gates (`CNOT`, `CZ`, `SWAP`).
- Live per-qubit marginal `P(|1⟩)` probability bars at the end of each wire.
- **Time-Travel Stepper Slider** to inspect quantum states gate by gate from `|0…0⟩` to final measurement.

### C. Bi-Directional Multi-SDK Code Sync (`src/quantum/codeSync.ts`, `src/components/CodeSyncEditor.tsx`)
- Live two-way synchronization between the visual circuit and **Qiskit**, **PennyLane**, **Cirq**, and **OpenQASM 3.0**.
- Editing code updates the visual circuit immediately; dragging gates updates all 4 code targets.

### D. Quantum Visualization Engine
- **3D WebGL Bloch Sphere (`src/components/BlochSphere3D.tsx`):** Three.js interactive sphere with all 6 cardinal labels (`|0⟩, |1⟩, |+⟩, |−⟩, |+i⟩, |−i⟩`), smooth state-vector animation, and **Purity (`P`)** indicator showing entanglement when a qubit vector shrinks inside the sphere.
- **Interactive SVG Measurement Histogram (`src/components/MultiSimulatorPanel.tsx`):** Side-by-side Ideal vs. Backend bars, hover shot inspector, and `All States / Non-Zero` filter.
- **Complex Statevector & Phase Grid:** Displays complex amplitudes (`α + βi`), probabilities, and phase angles (`∠θ°`).

### E. Grounded AI Quantum Tutor & Debugger (`src/quantum/aiTutor.ts`, `src/components/AITutorPanel.tsx`)
- **Rule-Based Circuit Diagnostics:** Automatically detects common mistakes (e.g., `CNOT` with control still in `|0⟩`, missing `M` measurement gates, redundant `H–H` / `X–X` gates).
- **Natural-Language-to-Circuit:** Prompts like *"Create a Bell state"*, *"Build Grover's search"*, or *"Create a 3-qubit GHZ state"* generate editable circuits directly on the canvas.
- **Simulator-Grounded Q&A:** Explains the active circuit using its real gate sequence and simulated probabilities.

### F. Curriculum, Challenges & Instructor Analytics
- **Curriculum & Auto-Grader (`src/components/LearnAndChallenges.tsx`, `src/quantum/presets.ts`):** 5 structured lessons with beginner analogies, Dirac notation, quick quizzes, 7 algorithm presets (Bell, Grover, Deutsch, GHZ, QRNG, H–Z–H, Superdense Coding), and **Predict → Build → Verify** challenges.
- **Instructor Analytics (`src/components/InstructorAnalytics.tsx`):** Tracks cohort engagement and **circuit-level misconceptions** (e.g., *"42% of class forgot Hadamard before CNOT"*).
- **Optional FastAPI Backend (`backend/main.py`):** Reference `/simulate/qiskit` endpoint for server-side Qiskit Aer execution.

---

## 4. Tech Stack & Local Setup
- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Three.js (WebGL), Lucide Icons
- **Backend (Optional):** Python 3.13 + FastAPI (`backend/main.py`)

```powershell
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Production build check
npm run build
```
