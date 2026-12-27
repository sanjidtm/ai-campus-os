import type { LibraryChatMessage, LibraryResourceItem } from "@/types";

/**
 * Original fictional sample resources created strictly for the Milestone 6
 * AI Digital Library prototype. ZERO copyrighted textbook text, ZERO real
 * book claims, ZERO external PDF links.
 */
export const SEED_LIBRARY_RESOURCES: readonly LibraryResourceItem[] = [
  {
    id: "lib-sample-01",
    title: "Circuit Foundations Study Guide (Original Sample)",
    authorLabel: "Demo Faculty B (Fictional)",
    subjectCode: "EE-DEMO-401",
    departmentCode: "PILOT-EE",
    semesterLabel: "S4 · Demo",
    resourceType: "pdf",
    language: "English",
    availabilityLabel: "Available (Demo)",
    summary:
      "Original prototype notes covering linearity, superposition, and equivalent-circuit problem framing for Phase 1 demonstration.",
    chapters: [
      "1. Linear Networks Overview",
      "2. Superposition Walkthrough",
      "3. Thevenin Equivalent Basics",
      "4. Maximum Power Transfer Concept",
    ],
    pages: [
      {
        pageNumber: 1,
        heading: "1. Linear Networks Overview",
        body: "Sample prototype text: A linear electrical network responds proportionally when independent source amplitudes are scaled. Because proportionality holds, engineers can split complex multi-source problems into smaller single-source calculations and add the individual branch responses afterward.",
        keywords: ["linear", "network", "circuit", "proportional", "source"],
      },
      {
        pageNumber: 2,
        heading: "2. Superposition Walkthrough",
        body: "Sample prototype text: To apply superposition in a demo circuit with two sources, keep one independent source active while replacing the other voltage source with a short circuit (or current source with an open circuit). Repeat for the second source and sum both branch currents algebraically.",
        keywords: ["superposition", "short circuit", "open circuit", "branch", "current"],
      },
      {
        pageNumber: 3,
        heading: "3. Thevenin Equivalent Basics",
        body: "Sample prototype text: Any linear two-terminal demo network can be summarized as a single equivalent voltage source (Vth) in series with an equivalent resistance (Rth). Find Vth with the load open-circuited, and find Rth by looking into the terminals with independent sources deactivated.",
        keywords: ["thevenin", "vth", "rth", "equivalent", "load", "resistance"],
      },
      {
        pageNumber: 4,
        heading: "4. Maximum Power Transfer Concept",
        body: "Sample prototype text: In a purely resistive demo model, maximum power is delivered to a variable load when the load resistance matches the Thevenin resistance (RL = Rth). Efficiency at maximum power transfer in this simple resistive model is 50 percent.",
        keywords: ["maximum power", "power transfer", "efficiency", "rl", "load"],
      },
    ],
    sourceOrigin: "seed",
    isFictionalSample: true,
  },
  {
    id: "lib-sample-02",
    title: "DC Machines Primer (Original Sample)",
    authorLabel: "Demo Faculty D (Fictional)",
    subjectCode: "EE-DEMO-402",
    departmentCode: "PILOT-EE",
    semesterLabel: "S4 · Demo",
    resourceType: "notes",
    language: "Bilingual",
    availabilityLabel: "Available (Demo)",
    summary:
      "Concise prototype study primer explaining generator vs motor operation, back EMF intuition, and speed-control concepts.",
    chapters: [
      "1. Generator & Motor Roles",
      "2. Back EMF Intuition",
      "3. Speed Control Overview",
    ],
    pages: [
      {
        pageNumber: 1,
        heading: "1. Generator & Motor Roles",
        body: "Sample prototype text: A DC machine converts mechanical energy into electrical energy when operated as a generator, and converts electrical energy into mechanical rotation when operated as a motor. Both modes share the same core magnetic field and armature structure.",
        keywords: ["dc machine", "generator", "motor", "armature", "energy"],
      },
      {
        pageNumber: 2,
        heading: "2. Back EMF Intuition",
        body: "Sample prototype text: When a DC motor spins, its rotating conductors cut the magnetic field and induce an opposing voltage called back EMF (Eb). This opposing voltage naturally limits armature current under steady load conditions.",
        keywords: ["back emf", "eb", "voltage", "dc motor", "armature current"],
      },
      {
        pageNumber: 3,
        heading: "3. Speed Control Overview",
        body: "Sample prototype text: Demo summary — DC motor speed rises when supply voltage increases or when field flux decreases. Common classroom speed-control approaches adjust either armature voltage (below rated speed) or field current (above rated speed).",
        keywords: ["speed control", "flux", "armature voltage", "field current"],
      },
    ],
    sourceOrigin: "seed",
    isFictionalSample: true,
  },
  {
    id: "lib-sample-03",
    title: "Measurement & Bridges Handbook (Original Sample)",
    authorLabel: "Demo Faculty F (Fictional)",
    subjectCode: "EE-DEMO-403",
    departmentCode: "PILOT-EE",
    semesterLabel: "S4 · Demo",
    resourceType: "reference",
    language: "English",
    availabilityLabel: "Reference Only (Demo)",
    summary:
      "Original sample reference outlining measurement error categories and Wheatstone bridge balance conditions.",
    chapters: [
      "1. Error Classification",
      "2. Wheatstone Bridge Balance",
      "3. Practical Meter Safety",
    ],
    pages: [
      {
        pageNumber: 1,
        heading: "1. Error Classification",
        body: "Sample prototype text: Demo instrumentation notes group errors into systematic errors (predictable bias from calibration or loading), random errors (unpredictable fluctuations), and gross errors (reading or setup mistakes).",
        keywords: ["error", "systematic", "random", "calibration", "measurement"],
      },
      {
        pageNumber: 2,
        heading: "2. Wheatstone Bridge Balance",
        body: "Sample prototype text: A four-arm Wheatstone bridge reaches null balance when zero current flows through the center detector. At balance, the ratios of opposite resistance arms are equal, allowing an unknown resistance to be determined cleanly.",
        keywords: ["wheatstone", "bridge", "balance", "null", "unknown resistance"],
      },
      {
        pageNumber: 3,
        heading: "3. Practical Meter Safety",
        body: "Sample prototype text: Before energizing any measurement circuit, select a safe high range, verify probe polarity, and confirm that ammeters are connected in series while voltmeters are connected in parallel.",
        keywords: ["safety", "ammeter", "voltmeter", "series", "parallel"],
      },
    ],
    sourceOrigin: "seed",
    isFictionalSample: true,
  },
  {
    id: "lib-sample-04",
    title: "Feedback Control Concepts (Original Sample)",
    authorLabel: "Demo Faculty C (Fictional)",
    subjectCode: "EE-DEMO-404",
    departmentCode: "PILOT-EE",
    semesterLabel: "S4 · Demo",
    resourceType: "notes",
    language: "Malayalam",
    availabilityLabel: "Available (Demo)",
    summary:
      "Bilingual-ready sample guide introducing open-loop vs closed-loop control systems and feedback intuition.",
    chapters: [
      "1. Open-Loop vs Closed-Loop",
      "2. Benefits of Negative Feedback",
    ],
    pages: [
      {
        pageNumber: 1,
        heading: "1. Open-Loop vs Closed-Loop",
        body: "മാതൃകാ കുറിപ്പ് (Original Sample): Open-loop systems act without measuring output error, whereas closed-loop feedback systems compare measured output against the desired reference and adjust the controller automatically.",
        keywords: ["open-loop", "closed-loop", "control", "feedback", "reference"],
      },
      {
        pageNumber: 2,
        heading: "2. Benefits of Negative Feedback",
        body: "മാതൃകാ കുറിപ്പ് (Original Sample): Negative feedback improves accuracy, reduces sensitivity to disturbances, and helps stabilize system response when loop gain is properly designed.",
        keywords: ["negative feedback", "stability", "disturbance", "accuracy"],
      },
    ],
    sourceOrigin: "seed",
    isFictionalSample: true,
  },
  {
    id: "lib-sample-05",
    title: "Introductory Lab Prep Manual (Original Sample)",
    authorLabel: "Demo Faculty C (Fictional)",
    subjectCode: "EE-DEMO-405",
    departmentCode: "PILOT-EE",
    semesterLabel: "S4 · Demo",
    resourceType: "lab_manual",
    language: "English",
    availabilityLabel: "Available (Demo)",
    summary:
      "Original sample lab manual preparing students for browser-based Ohm's Law calculations (simulator arrives in Milestone 7).",
    chapters: [
      "1. Ohm's Law Relationship",
      "2. Zero-Resistance Safety Note",
    ],
    pages: [
      {
        pageNumber: 1,
        heading: "1. Ohm's Law Relationship",
        body: "Sample prototype text: Ohm's Law relates voltage (V), current (I), and resistance (R) via I = V / R for ideal resistive elements at constant temperature. Increasing resistance at constant voltage reduces current proportionally.",
        keywords: ["ohm", "ohms law", "voltage", "current", "resistance", "i = v / r"],
      },
      {
        pageNumber: 2,
        heading: "2. Zero-Resistance Safety Note",
        body: "Sample prototype text: Division by zero (R = 0 ohms) is mathematically undefined and represents an unsafe short circuit physically. Simulation forms must validate and reject zero or negative resistance inputs.",
        keywords: ["zero resistance", "short circuit", "validation", "safety", "undefined"],
      },
    ],
    sourceOrigin: "seed",
    isFictionalSample: true,
  },
];

export const INITIAL_LIBRARY_CHAT_MESSAGES: readonly LibraryChatMessage[] = [
  {
    id: "lib-ai-welcome",
    sender: "assistant",
    text: "Welcome to the Sample AI Library Chat (demo/canned mode only — NO live AI model, PDF retrieval, vector search, or RAG is connected). Try a suggested question below to see deterministic keyword matches with clickable sample citations!",
    citations: [],
    timestamp: "Demo Session",
    matched: true,
  },
];

export const SUGGESTED_LIBRARY_QUESTIONS: readonly string[] = [
  "What is Thevenin equivalent?",
  "How does superposition work?",
  "Explain back EMF in a DC motor",
  "When is a Wheatstone bridge balanced?",
  "What is Ohm's Law?",
];
