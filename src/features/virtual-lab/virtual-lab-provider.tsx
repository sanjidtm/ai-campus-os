"use client";

import * as React from "react";
import { SITE_CONFIG } from "@/config/site";
import { SEED_LAB_EXPERIMENTS } from "@/data/virtual-lab-demo-data";
import { usePortalData } from "@/features/portal/portal-data-provider";
import type {
  LabExperimentTemplate,
  LabObservationRow,
  PersistedVirtualLabState,
} from "@/types";

const DEFAULT_LAB_STATE: PersistedVirtualLabState = {
  observations: [],
  simulatorVisited: false,
  visitedExperimentIds: [],
  reportGeneratedCount: 0,
  lastReportAt: null,
};

function readLabStorage(): PersistedVirtualLabState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SITE_CONFIG.virtualLabStateStorageKey);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed as PersistedVirtualLabState;
  } catch {
    return null;
  }
}

function writeLabStorage(state: PersistedVirtualLabState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      SITE_CONFIG.virtualLabStateStorageKey,
      JSON.stringify(state)
    );
  } catch {
    // Ignore storage errors
  }
}

interface VirtualLabContextValue {
  experiments: LabExperimentTemplate[];
  state: PersistedVirtualLabState;
  progressPercent: number;
  getExperimentById: (id: string) => LabExperimentTemplate | undefined;
  markSimulatorVisited: () => void;
  markExperimentVisited: (experimentId: string) => void;
  recordObservation: (row: Omit<LabObservationRow, "id" | "recordedAt">) => void;
  deleteObservation: (id: string) => void;
  markReportGenerated: () => void;
  resetVirtualLabData: () => void;
}

const VirtualLabContext = React.createContext<VirtualLabContextValue | null>(null);

export function VirtualLabProvider({ children }: { children: React.ReactNode }) {
  const { data: portalData } = usePortalData();
  const [state, setState] = React.useState<PersistedVirtualLabState>(
    DEFAULT_LAB_STATE
  );

  React.useEffect(() => {
    const stored = readLabStorage();
    if (stored) {
      setState({
        observations: stored.observations ?? [],
        simulatorVisited: Boolean(stored.simulatorVisited),
        visitedExperimentIds: stored.visitedExperimentIds ?? [],
        reportGeneratedCount: stored.reportGeneratedCount ?? 0,
        lastReportAt: stored.lastReportAt ?? null,
      });
    }
  }, []);

  // Merge seed pilot experiments with Admin /admin/virtual-lab metadata CRUD rows live.
  const experiments = React.useMemo<LabExperimentTemplate[]>(() => {
    const extras: LabExperimentTemplate[] = portalData.virtualLabMetadata
      .filter((m) => !m.title.toLowerCase().includes("ohm's law interactive simulator"))
      .map((meta) => ({
        id: meta.id,
        title: `${meta.title} (Admin Meta)`,
        subjectCode: meta.subjectCode,
        departmentCode: "PILOT-EE",
        semesterLabel: "S4 · Demo",
        category: meta.category,
        difficulty: "intermediate",
        availability: "instructions_only",
        formulaLabel: meta.formulaLabel,
        summary:
          "Configurable experiment metadata synced live from Central Admin (/admin/virtual-lab).",
        aim: `Placeholder aim synced from Central Admin metadata entry "${meta.title}".`,
        theorySummary:
          "Instructions preview only — no browser simulator is active for this metadata record in Phase 1.",
        apparatus: ["To be configured by lab faculty"],
        procedure: ["Follow approved institutional manual before conducting physical labs."],
        safetyNotes: ["Admin metadata preview only — not certified lab instructions."],
        expectedOutcome: "Replace placeholder details during Phase 2 institutional onboarding.",
        vivaQuestions: ["What verified parameters should be added before enabling this experiment?"],
        sourceOrigin: "admin_metadata",
        isConfigurableDemo: true,
      }));
    return [...SEED_LAB_EXPERIMENTS, ...extras];
  }, [portalData.virtualLabMetadata]);

  const persist = React.useCallback(
    (updater: (prev: PersistedVirtualLabState) => PersistedVirtualLabState) => {
      setState((prev) => {
        const next = updater(prev);
        writeLabStorage(next);
        return next;
      });
    },
    []
  );

  const getExperimentById = React.useCallback(
    (id: string) => experiments.find((e) => e.id === id),
    [experiments]
  );

  const markSimulatorVisited = React.useCallback(
    () =>
      persist((prev) =>
        prev.simulatorVisited ? prev : { ...prev, simulatorVisited: true }
      ),
    [persist]
  );

  const markExperimentVisited = React.useCallback(
    (experimentId: string) =>
      persist((prev) =>
        prev.visitedExperimentIds.includes(experimentId)
          ? prev
          : {
              ...prev,
              visitedExperimentIds: [experimentId, ...prev.visitedExperimentIds],
            }
      ),
    [persist]
  );

  const recordObservation = React.useCallback(
    (row: Omit<LabObservationRow, "id" | "recordedAt">) => {
      const entry: LabObservationRow = {
        ...row,
        id: `obs-${Date.now()}`,
        recordedAt: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      };
      persist((prev) => ({
        ...prev,
        simulatorVisited: true,
        observations: [entry, ...prev.observations],
      }));
    },
    [persist]
  );

  const deleteObservation = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        observations: prev.observations.filter((row) => row.id !== id),
      })),
    [persist]
  );

  const markReportGenerated = React.useCallback(
    () =>
      persist((prev) => ({
        ...prev,
        reportGeneratedCount: prev.reportGeneratedCount + 1,
        lastReportAt: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      })),
    [persist]
  );

  const resetVirtualLabData = React.useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(SITE_CONFIG.virtualLabStateStorageKey);
      } catch {
        // Ignore storage errors
      }
    }
    setState(DEFAULT_LAB_STATE);
  }, []);

  // Derive progress strictly from real completed demo actions (4 equal steps = 100%).
  const progressPercent = React.useMemo(() => {
    let completedSteps = 0;
    if (state.visitedExperimentIds.length > 0) completedSteps += 1;
    if (state.simulatorVisited) completedSteps += 1;
    if (state.observations.length > 0) completedSteps += 1;
    if (state.reportGeneratedCount > 0) completedSteps += 1;
    return completedSteps * 25;
  }, [
    state.observations.length,
    state.reportGeneratedCount,
    state.simulatorVisited,
    state.visitedExperimentIds.length,
  ]);

  const value = React.useMemo<VirtualLabContextValue>(
    () => ({
      experiments,
      state,
      progressPercent,
      getExperimentById,
      markSimulatorVisited,
      markExperimentVisited,
      recordObservation,
      deleteObservation,
      markReportGenerated,
      resetVirtualLabData,
    }),
    [
      experiments,
      state,
      progressPercent,
      getExperimentById,
      markSimulatorVisited,
      markExperimentVisited,
      recordObservation,
      deleteObservation,
      markReportGenerated,
      resetVirtualLabData,
    ]
  );

  return (
    <VirtualLabContext.Provider value={value}>
      {children}
    </VirtualLabContext.Provider>
  );
}

export function useVirtualLab(): VirtualLabContextValue {
  const context = React.useContext(VirtualLabContext);
  if (!context) {
    throw new Error("useVirtualLab must be used inside VirtualLabProvider");
  }
  return context;
}
