export type LabDifficulty = "beginner" | "intermediate" | "advanced";

export type LabAvailability = "simulator_ready" | "instructions_only";

export interface LabExperimentTemplate {
  id: string;
  title: string;
  subjectCode: string;
  departmentCode: string;
  semesterLabel: string;
  category: string;
  difficulty: LabDifficulty;
  availability: LabAvailability;
  simulatorRoute?: "/virtual-lab/simulator/ohms-law";
  formulaLabel?: string;
  summary: string;
  aim: string;
  theorySummary: string;
  apparatus: readonly string[];
  procedure: readonly string[];
  safetyNotes: readonly string[];
  expectedOutcome: string;
  vivaQuestions: readonly string[];
  sourceOrigin: "seed" | "admin_metadata";
  isConfigurableDemo: true;
}

export interface LabObservationRow {
  id: string;
  experimentId: string;
  voltageV: number;
  resistanceOhm: number;
  currentA: number;
  currentMa: number;
  powerW: number;
  note: string;
  recordedAt: string;
}

export interface PersistedVirtualLabState {
  observations: LabObservationRow[];
  simulatorVisited: boolean;
  visitedExperimentIds: string[];
  reportGeneratedCount: number;
  lastReportAt: string | null;
}
