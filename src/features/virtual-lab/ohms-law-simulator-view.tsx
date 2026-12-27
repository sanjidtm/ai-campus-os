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
import { useLocale } from "@/i18n/use-locale";
import { evaluateOhmsLaw, OHMS_LAW_LIMITS, type OhmsLawErrorCode } from "@/lib/ohms-law";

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
  const { t, tf } = useLocale();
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

  const translateErr = (code: OhmsLawErrorCode | null): string | null => {
    switch (code) {
      case "v_invalid":
        return t("lab.simErrVInvalid");
      case "v_range":
        return t("lab.simErrVRange");
      case "r_invalid":
        return t("lab.simErrRInvalid");
      case "r_zero":
        return t("lab.simErrRZero");
      case "r_negative":
        return t("lab.simErrRNegative");
      case "r_range":
        return t("lab.simErrRRange");
      default:
        return null;
    }
  };

  const localizedVoltageErr = translateErr(result.voltageErrorCode);
  const localizedResistanceErr = translateErr(result.resistanceErrorCode);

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
      tf("lab.simRecordedMsg", {
        v: result.voltageV,
        r: result.resistanceOhm,
        i: result.currentA.toFixed(4),
        p: result.powerW.toFixed(4),
      })
    );
    setObsNote("");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("lab.simEyebrow")}
        title={t("lab.simTitle")}
        description={t("lab.simDesc")}
        actions={
          <>
            <Link href="/virtual-lab/observations" className={buttonClasses({ variant: "outline", size: "sm" })}>
              {tf("lab.simObsBtn", { count: state.observations.length })} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" /> {t("lab.simResetBtn")}
            </Button>
          </>
        }
      />

      <Alert variant="warning" title={t("lab.simBoundsTitle")}>
        {t("lab.simBoundsBody")}
      </Alert>

      {/* Live Meter Readouts */}
      <section aria-label={t("lab.simMetersAria")} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("lab.simVoltmeter")}
          value={result.isValid && result.voltageV !== null ? `${result.voltageV} V` : t("lab.simErrValue")}
          caption={t("lab.simVoltageRange")}
          icon={<Zap className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label={t("lab.simResistance")}
          value={result.isValid && result.resistanceOhm !== null ? `${result.resistanceOhm} Ω` : t("lab.simErrValue")}
          caption={t("lab.simResRange")}
          icon={<Zap className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label={t("lab.simAmmeter")}
          value={result.isValid && result.currentA !== null ? `${result.currentA.toFixed(4)} A` : t("lab.simInvalid")}
          caption={result.isValid && result.currentMa !== null ? `${result.currentMa.toFixed(2)} mA` : t("lab.simFixErrors")}
          icon={<Zap className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label={t("lab.simPower")}
          value={result.isValid && result.powerW !== null ? `${result.powerW.toFixed(4)} W` : t("lab.simInvalid")}
          caption={result.isValid && result.powerMw !== null ? `${result.powerMw.toFixed(2)} mW` : t("lab.simFixErrors")}
          icon={<Zap className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Controls */}
        <SectionCard title={t("lab.simControlsTitle")} description={t("lab.simControlsDesc")} className="lg:col-span-5">
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="ohm-v-num">{t("lab.simVoltageLabel")}</Label>
                <span className="font-mono text-xs text-secondary">{voltageInput || "—"} V</span>
              </div>
              <input
                type="range"
                aria-label={t("lab.simVoltageSliderAria")}
                min={OHMS_LAW_LIMITS.minVoltageV}
                max={OHMS_LAW_LIMITS.maxVoltageV}
                step={0.5}
                value={sliderV}
                onChange={(e) => {
                  setVoltageInput(e.target.value);
                  setRecordedMsg(null);
                }}
                className="h-6 w-full accent-secondary cursor-pointer touch-pan-y"
              />
              <Input
                id="ohm-v-num"
                type="number"
                step="any"
                value={voltageInput}
                hasError={Boolean(localizedVoltageErr)}
                aria-describedby={localizedVoltageErr ? "ohm-v-err" : undefined}
                onChange={(e) => {
                  setVoltageInput(e.target.value);
                  setRecordedMsg(null);
                }}
              />
              {localizedVoltageErr ? (
                <p id="ohm-v-err" role="alert" className="text-xs font-medium text-danger">
                  {localizedVoltageErr}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="ohm-r-num">{t("lab.simResLabel")}</Label>
                <span className="font-mono text-xs text-secondary">{resistanceInput || "—"} Ω</span>
              </div>
              <input
                type="range"
                aria-label={t("lab.simResSliderAria")}
                min={OHMS_LAW_LIMITS.minResistanceOhm}
                max={OHMS_LAW_LIMITS.maxResistanceOhm}
                step={1}
                value={sliderR}
                onChange={(e) => {
                  setResistanceInput(e.target.value);
                  setRecordedMsg(null);
                }}
                className="h-6 w-full accent-primary cursor-pointer touch-pan-y"
              />
              <Input
                id="ohm-r-num"
                type="number"
                step="any"
                value={resistanceInput}
                hasError={Boolean(localizedResistanceErr)}
                aria-describedby={localizedResistanceErr ? "ohm-r-err" : undefined}
                onChange={(e) => {
                  setResistanceInput(e.target.value);
                  setRecordedMsg(null);
                }}
              />
              {localizedResistanceErr ? (
                <p id="ohm-r-err" role="alert" className="text-xs font-medium text-danger">
                  {localizedResistanceErr}
                </p>
              ) : null}
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              <Label htmlFor="ohm-note">{t("lab.simNoteLabel")}</Label>
              <Input
                id="ohm-note"
                placeholder={t("lab.simNotePlaceholder")}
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
                <Plus className="h-4 w-4" /> {t("lab.simRecordBtn")}
              </Button>
            </div>

            {recordedMsg ? (
              <Alert variant="success" title={t("lab.simRecordedTitle")}>
                <p className="flex items-center gap-1.5 text-xs">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                  <span>{recordedMsg}</span>
                </p>
              </Alert>
            ) : null}
          </div>
        </SectionCard>

        {/* Schematic + Live V-I Graph */}
        <div className="lg:col-span-7 space-y-5 min-w-0">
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
