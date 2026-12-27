import type { LabExperimentTemplate } from "@/types";

/**
 * Configurable Electrical Department pilot experiment templates.
 * Only Ohm's Law (`exp-ohms-law`) includes a live simulator in Phase 1.
 * All others are strictly preview/instructions only.
 */
export const SEED_LAB_EXPERIMENTS: readonly LabExperimentTemplate[] = [
  {
    id: "exp-ohms-law",
    title: "Ohm's Law Verification (Demo Simulator)",
    subjectCode: "EE-DEMO-405",
    departmentCode: "PILOT-EE",
    semesterLabel: "S4 · Demo",
    category: "DC Circuits",
    difficulty: "beginner",
    availability: "simulator_ready",
    simulatorRoute: "/virtual-lab/simulator/ohms-law",
    formulaLabel: "I = V / R, P = V × I",
    summary:
      "Verify the linear relationship between voltage (V) and current (I) across a fixed resistive load using real calculated formulas.",
    aim: "To verify Ohm's Law (I = V / R) and observe power dissipation (P = V × I) within safe demo parameter bounds.",
    theorySummary:
      "For an ideal ohmic resistor held at constant temperature, current (I) flowing through the conductor is directly proportional to the applied voltage (V) and inversely proportional to resistance (R). Zero resistance (R = 0 Ω) is undefined and represents a hazardous short circuit.",
    apparatus: [
      "Variable DC Voltage Source (0–24 V demo model)",
      "Fixed Resistor Load (1–1000 Ω demo model)",
      "Series Ammeter (simulated readout)",
      "Parallel Voltmeter (simulated readout)",
    ],
    procedure: [
      "Open the Ohm's Law Simulator workspace.",
      "Keep resistance fixed (e.g., 100 Ω) and vary voltage across multiple values.",
      "Verify live current I = V / R and power P = V × I readouts on the meters and V–I graph.",
      "Record at least 3 observation rows for your demo lab report.",
      "Test invalid input (e.g., R = 0 Ω) to confirm safe validation handling.",
    ],
    safetyNotes: [
      "Educational software prototype — not certified laboratory hardware.",
      "Never short-circuit a real power supply; always verify current limits and supervision in physical labs.",
    ],
    expectedOutcome:
      "Current increases linearly with applied voltage for a constant resistance, producing a straight V–I characteristic through the origin.",
    vivaQuestions: [
      "Why is zero resistance invalid in Ohm's Law calculations?",
      "What happens to power dissipation when voltage is doubled across a fixed resistor?",
      "How must an ammeter and voltmeter be connected in a DC circuit?",
    ],
    sourceOrigin: "seed",
    isConfigurableDemo: true,
  },
  {
    id: "exp-series-parallel",
    title: "Series & Parallel Circuits (Template)",
    subjectCode: "EE-DEMO-401",
    departmentCode: "PILOT-EE",
    semesterLabel: "S4 · Demo",
    category: "DC Circuits",
    difficulty: "beginner",
    availability: "instructions_only",
    formulaLabel: "R_s = R1 + R2 | 1/R_p = 1/R1 + 1/R2",
    summary:
      "Configurable instructions template comparing equivalent resistance, branch voltage, and current sharing.",
    aim: "To compare equivalent resistance and current division in series and parallel resistor networks.",
    theorySummary:
      "In series networks, total resistance equals the sum of resistances and current stays uniform. In parallel networks, voltage stays equal across branches while total current divides inversely with branch resistance.",
    apparatus: ["DC Supply (Template)", "Matched Resistor Set (Template)", "Digital Multimeter (Template)"],
    procedure: [
      "Review the theoretical equivalent-resistance equations.",
      "Plan a physical lab setup under instructor supervision.",
      "Interactive simulator is planned for a later phase.",
    ],
    safetyNotes: ["Instructions preview only — follow official institutional lab procedures in physical sessions."],
    expectedOutcome: "Students distinguish series voltage division from parallel current division.",
    vivaQuestions: ["Why does adding resistors in parallel reduce equivalent resistance?"],
    sourceOrigin: "seed",
    isConfigurableDemo: true,
  },
  {
    id: "exp-kirchhoff",
    title: "Kirchhoff's Laws — KCL & KVL (Template)",
    subjectCode: "EE-DEMO-401",
    departmentCode: "PILOT-EE",
    semesterLabel: "S4 · Demo",
    category: "Network Theorems",
    difficulty: "intermediate",
    availability: "instructions_only",
    formulaLabel: "ΣI = 0 | ΣV = 0",
    summary:
      "Preview lab guide covering current conservation at nodes and voltage summation around closed loops.",
    aim: "To study Kirchhoff's Current Law (KCL) and Kirchhoff's Voltage Law (KVL) in multi-loop DC circuits.",
    theorySummary:
      "KCL reflects charge conservation at any electrical node, while KVL reflects energy conservation around any closed loop.",
    apparatus: ["Multi-branch DC Board (Template)", "Ammeters & Voltmeter (Template)"],
    procedure: [
      "Identify independent nodes and loops in the schematic.",
      "Assign consistent reference directions before summing algebraic signs.",
    ],
    safetyNotes: ["Preview template only — no live simulator is claimed in Phase 1."],
    expectedOutcome: "Algebraic sums of branch currents and loop voltages approach zero within tolerance.",
    vivaQuestions: ["Which conservation principles underlie KCL and KVL?"],
    sourceOrigin: "seed",
    isConfigurableDemo: true,
  },
  {
    id: "exp-rc-circuit",
    title: "RC Transient Response (Template)",
    subjectCode: "EE-DEMO-401",
    departmentCode: "PILOT-EE",
    semesterLabel: "S4 · Demo",
    category: "Transients",
    difficulty: "intermediate",
    availability: "instructions_only",
    formulaLabel: "τ = R × C",
    summary:
      "Configurable template outlining capacitor charging and discharging time-constant concepts.",
    aim: "To examine the exponential charging/discharging curve of a series RC network.",
    theorySummary:
      "The time constant tau = R × C governs how quickly capacitor voltage approaches steady state after a step input.",
    apparatus: ["Function Generator (Template)", "Oscilloscope (Template)", "R & C Components (Template)"],
    procedure: ["Review capacitor polarity and discharging precautions before physical testing."],
    safetyNotes: ["Always discharge capacitors safely before altering real wiring."],
    expectedOutcome: "Voltage reaches roughly 63.2% of its final step value after one time constant.",
    vivaQuestions: ["What determines the charging rate of a capacitor in an RC loop?"],
    sourceOrigin: "seed",
    isConfigurableDemo: true,
  },
  {
    id: "exp-rectifier",
    title: "Half-Wave & Full-Wave Rectifier Basics (Template)",
    subjectCode: "EE-DEMO-402",
    departmentCode: "PILOT-EE",
    semesterLabel: "S4 · Demo",
    category: "Electronics",
    difficulty: "advanced",
    availability: "instructions_only",
    formulaLabel: "Placeholder",
    summary:
      "Preview instructions describing AC-to-pulsating-DC conversion using sample diode bridges.",
    aim: "To compare half-wave and full-wave diode rectifier waveforms conceptually.",
    theorySummary:
      "Diodes conduct predominantly in forward bias, allowing AC waveforms to be converted into unidirectional pulsating DC.",
    apparatus: ["Step-Down Transformer (Template)", "Signal Diodes (Template)", "Load Resistor (Template)"],
    procedure: ["Always verify isolation and step-down voltage ratings with lab faculty."],
    safetyNotes: ["Mains-connected experiments require certified supervision and isolated equipment."],
    expectedOutcome: "Full-wave rectification utilizes both AC half-cycles compared to half-wave rectification.",
    vivaQuestions: ["How does a bridge rectifier reduce ripple compared to a half-wave rectifier?"],
    sourceOrigin: "seed",
    isConfigurableDemo: true,
  },
];
