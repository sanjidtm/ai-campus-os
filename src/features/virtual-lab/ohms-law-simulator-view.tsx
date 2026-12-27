"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Plus, RotateCcw, Zap } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button, buttonClasses } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { OhmsLawCircuitSvg } from "@/features/virtual-lab/ohms-law-circuit-svg";
import { ViCurveChart } from "@/features/virtual-lab/vi-curve-chart";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";
import { evaluateOhmsLaw, OHMS_LAW_LIMITS } from "@/lib/ohms-law";

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function OhmsLawSimulatorView() {
  return (
    <RouteGuard
      route="/virtual-lab/simulator/ohms-law"
      routeTitle="Ohm's Law Simulator"
      allowedRoles={LAB_ROLES}
    >
      <OhmsLawSimulatorContent />
    </RouteGuard>
  );
}

function OhmsLawSimulatorContent() {
  const { state, markSimulatorVisited, recordObservation } = useVirtualLab();

  const [voltageInput, setVoltageInput] = React.useState(String(OHMS_LAW_LIMITS.defaultVoltageV));
  const [resistanceInput, setResistanceInput] = React.useState(String(OHMS_LAW_LIMITS.defaultResistanceOhm));
  const [obsNote, setObsNote] = React.useState("");
  const [recordedMsg, setRecordedMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    markSimulatorVisited();
  }, [markSimulatorVisited]);

  const result = React.useMemo(
    () => evaluateOhmsLaw(voltageInput, resistanceInput),
    [voltageInput, resistanceInput]
  );

  const sliderV =
    result.voltageV !== null
      ? result.voltageV
      : Math.max(
          OHMS_LAW_LIMITS.minVoltageV,
          Math.min(OHMS_LAW_LIMITS.maxVoltageV, Number(voltageInput) || 0)
        );
  const sliderR =
    result.resistanceOhm !== null
      ? result.resistanceOhm
      : Math.max(
          OHMS_LAW_LIMITS.minResistanceOhm,
          Math.min(OHMS_LAW_LIMITS.maxResistanceOhm, Number(resistanceInput) || OHMS_LAW_LIMITS.minResistanceOhm)
        );

  const handleReset = () => {
    setVoltageInput(String(OHMS_LAW_LIMITS.defaultVoltageV));
    setResistanceInput(String(OHMS_LAW_LIMITS.defaultResistanceOhm));
    setObsNote("");
    setRecordedMsg(null);
  };

  const handleRecord = () => {
    if (!result.isValid || result.voltageV === null || result.resistanceOhm === null || result.currentA === null || result.currentMa === null || result.powerW === null) {
      return;
    }
    recordObservation({
      experimentId: "exp-ohms-law",
      voltageV: result.voltageV,
      resistanceOhm: result.resistanceOhm,
      currentA: result.currentA,
      currentMa: result.currentMa,
      powerW: result.powerW,
      note: obsNote.trim() || `V=${result.voltageV}V, R=${result.resistanceOhm}Ω demo reading`,
    });
    setRecordedMsg(
      `Recorded observation: ${result.voltageV} V / ${result.resistanceOhm} Ω = ${result.currentA.toFixed(4)} A (${result.powerW.toFixed(4)} W).`
    );
    setObsNote("");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Live Calculated Simulator · I = V / R"
        title="Ohm's Law Simulator"
        description="Synchronized sliders and numeric inputs calculate live current (I = V / R) and power (P = V × I) with safe range validation."
        actions={
          <>
            <Link href="/virtual-lab/observations" className={buttonClasses({ variant: "outline", size: "sm" })}>
              Observations ({state.observations.length}) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset Simulator
            </Button>
          </>
        }
      />

      <Alert variant="warning" title="Educational Prototype — Not Certified Lab Equipment">
        Safe demo bounds: Voltage <strong>0–24 V</strong>, Resistance <strong>1–1000 Ω</strong> (strictly &gt; 0). Not a substitute for supervised physical lab safety procedures.
      </Alert>

      {/* Live Meter Readouts */}
      <section aria-label="Live simulated meter readouts" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Voltmeter (V)"
          value={result.isValid && result.voltageV !== null ? `${result.voltageV} V` : "ERR"}
          caption="Range: 0–24 V"
          icon={<Zap className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label="Resistance (R)"
          value={result.isValid && result.resistanceOhm !== null ? `${result.resistanceOhm} Ω` : "ERR"}
          caption="Range: 1–1000 Ω (> 0)"
          icon={<Zap className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label="Ammeter Current (I)"
          value={result.isValid && result.currentA !== null ? `${result.currentA.toFixed(4)} A` : "Invalid"}
          caption={result.isValid && result.currentMa !== null ? `${result.currentMa.toFixed(2)} mA` : "Fix input errors"}
          icon={<Zap className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label="Power (P = V × I)"
          value={result.isValid && result.powerW !== null ? `${result.powerW.toFixed(4)} W` : "Invalid"}
          caption={result.isValid && result.powerMw !== null ? `${result.powerMw.toFixed(2)} mW` : "Fix input errors"}
          icon={<Zap className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Controls */}
        <SectionCard title="Parameter Controls" description="Use keyboard sliders or exact numeric entry." className="lg:col-span-5">
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="ohm-v-num">Voltage V (0–24 V)</Label>
                <span className="font-mono text-xs text-secondary">{voltageInput || "—"} V</span>
              </div>
              <input
                type="range"
                aria-label="Voltage slider in volts"
                min={OHMS_LAW_LIMITS.minVoltageV}
                max={OHMS_LAW_LIMITS.maxVoltageV}
                step={0.5}
                value={sliderV}
                onChange={(e) => {
                  setVoltageInput(e.target.value);
                  setRecordedMsg(null);
                }}
                className="w-full accent-secondary cursor-pointer"
              />
              <Input
                id="ohm-v-num"
                type="number"
                step="any"
                value={voltageInput}
                hasError={Boolean(result.voltageError)}
                aria-describedby={result.voltageError ? "ohm-v-err" : undefined}
                onChange={(e) => {
                  setVoltageInput(e.target.value);
                  setRecordedMsg(null);
                }}
              />
              {result.voltageError ? (
                <p id="ohm-v-err" role="alert" className="text-xs font-medium text-danger">
                  {result.voltageError}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="ohm-r-num">Resistance R (1–1000 Ω)</Label>
                <span className="font-mono text-xs text-secondary">{resistanceInput || "—"} Ω</span>
              </div>
              <input
                type="range"
                aria-label="Resistance slider in ohms"
                min={OHMS_LAW_LIMITS.minResistanceOhm}
                max={OHMS_LAW_LIMITS.maxResistanceOhm}
                step={1}
                value={sliderR}
                onChange={(e) => {
                  setResistanceInput(e.target.value);
                  setRecordedMsg(null);
                }}
                className="w-full accent-primary cursor-pointer"
              />
              <Input
                id="ohm-r-num"
                type="number"
                step="any"
                value={resistanceInput}
                hasError={Boolean(result.resistanceError)}
                aria-describedby={result.resistanceError ? "ohm-r-err" : undefined}
                onChange={(e) => {
                  setResistanceInput(e.target.value);
                  setRecordedMsg(null);
                }}
              />
              {result.resistanceError ? (
                <p id="ohm-r-err" role="alert" className="text-xs font-medium text-danger">
                  {result.resistanceError}
                </p>
              ) : null}
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              <Label htmlFor="ohm-note">Observation Note (Optional)</Label>
              <Input
                id="ohm-note"
                placeholder="e.g., Linear region check at 100 Ω"
                value={obsNote}
                onChange={(e) => setObsNote(e.target.value)}
              />
              <Button
                type="button"
                variant="secondary"
                className="w-full"
                disabled={!result.isValid}
                onClick={handleRecord}
              >
                <Plus className="h-4 w-4" /> Record Observation Row
              </Button>
            </div>

            {recordedMsg ? (
              <Alert variant="success" title="Observation Recorded">
                <p className="flex items-center gap-1.5 text-xs">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                  {recordedMsg}
                </p>
              </Alert>
            ) : null}
          </div>
        </SectionCard>

        {/* Schematic + Live V-I Graph */}
        <div className="lg:col-span-7 space-y-5">
          <OhmsLawCircuitSvg
            voltageV={result.voltageV}
            resistanceOhm={result.resistanceOhm}
            currentA={result.currentA}
            isValid={result.isValid}
          />
          <ViCurveChart
            voltageV={result.voltageV}
            resistanceOhm={result.resistanceOhm}
            currentA={result.currentA}
            isValid={result.isValid}
          />
        </div>
      </div>
    </div>
  );
}
