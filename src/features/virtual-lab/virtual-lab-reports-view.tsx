"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Download, FileText, Play, Printer } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { ResponsiveTableRegion } from "@/components/shared/responsive-table";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";
import { useLocale } from "@/i18n/use-locale";

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function VirtualLabReportsView() {
  return (
    <RouteGuard route="/virtual-lab/reports" routeTitle="Lab Report Demo" allowedRoles={LAB_ROLES}>
      <VirtualLabReportsContent />
    </RouteGuard>
  );
}

function VirtualLabReportsContent() {
  const { t, tf } = useLocale();
  const { state, getExperimentById, markReportGenerated } = useVirtualLab();
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);
  const exp = getExperimentById("exp-ohms-law");

  const observations = state.observations;
  const avgCurrent =
    observations.length > 0
      ? observations.reduce((sum, r) => sum + r.currentA, 0) / observations.length
      : 0;
  const maxPower =
    observations.length > 0
      ? Math.max(...observations.map((r) => r.powerW))
      : 0;

  const buildTextReport = () => {
    const lines = [
      "AI CAMPUS OS — DEMO LAB REPORT (EDUCATIONAL PROTOTYPE ONLY)",
      `Experiment: ${exp?.title ?? "Ohm's Law Verification"}`,
      `Aim: ${exp?.aim ?? ""}`,
      "",
      "Theory Summary:",
      exp?.theorySummary ?? "",
      "",
      "Recorded Observations:",
      ...observations.map(
        (r, i) =>
          `${i + 1}. V=${r.voltageV} V | R=${r.resistanceOhm} Ω | I=${r.currentA.toFixed(4)} A (${r.currentMa.toFixed(2)} mA) | P=${r.powerW.toFixed(4)} W | Note: ${r.note}`
      ),
      "",
      `Calculated Summary: ${observations.length} row(s), Avg Current = ${avgCurrent.toFixed(4)} A, Peak Power = ${maxPower.toFixed(4)} W`,
      "",
      "Conclusion:",
      "Within the educational demo model, calculated current followed I = V / R and power followed P = V × I consistently.",
    ];
    return lines.join("\n");
  };

  const handleDownloadReport = () => {
    const blob = new Blob([buildTextReport()], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ai-campus-os-ohms-law-demo-report.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    markReportGenerated();
    setStatusMsg(t("lab.repDownloadedMsg"));
  };

  const handlePrint = () => {
    markReportGenerated();
    setStatusMsg(t("lab.repPrintedMsg"));
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("lab.repEyebrow")}
        title={t("lab.repTitle")}
        description={t("lab.repDesc")}
        actions={
          observations.length > 0 ? (
            <>
              <Button variant="default" size="sm" onClick={handleDownloadReport}>
                <Download className="h-4 w-4" /> {t("lab.repDownloadTxt")}
              </Button>
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="h-4 w-4" /> {t("lab.repPrint")}
              </Button>
            </>
          ) : undefined
        }
      />

      {statusMsg ? (
        <Alert variant="success" title={t("lab.repStatusTitle")}>
          <p className="flex items-center gap-1.5 text-xs">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
            <span>{statusMsg}</span>
          </p>
        </Alert>
      ) : null}

      {observations.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-6 w-6 text-secondary" />}
          title={t("lab.repEmptyTitle")}
          description={t("lab.repEmptyDesc")}
          action={
            <Link href="/virtual-lab/simulator/ohms-law" className={buttonClasses({ variant: "secondary", size: "sm" })}>
              <Play className="h-4 w-4" /> {t("lab.launchSimBtn")}
            </Link>
          }
        />
      ) : (
        <SectionCard title={exp?.title ?? "Ohm's Law Report"} description={t("lab.repCardDesc")}>
          <div className="space-y-5 text-sm">
            <div>
              <h3 className="font-semibold text-foreground">{t("lab.repSec1")}</h3>
              <p className="text-muted-foreground mt-1">{exp?.aim}</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{t("lab.repSec2")}</h3>
              <p className="text-muted-foreground mt-1">{exp?.theorySummary}</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{tf("lab.repSec3", { count: observations.length })}</h3>
              <ResponsiveTableRegion label={tf("common.tableScrollRegionAria", { label: t("lab.repTitle") })} className="mt-2">
                <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground uppercase">
                      <th className="py-2 pr-3">V (V)</th>
                      <th className="py-2 px-3">R (Ω)</th>
                      <th className="py-2 px-3">I (A)</th>
                      <th className="py-2 px-3">P (W)</th>
                      <th className="py-2 pl-3">{t("common.notes")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border font-mono">
                    {observations.map((r) => (
                      <tr key={r.id}>
                        <td className="py-2 pr-3">{r.voltageV}</td>
                        <td className="py-2 px-3">{r.resistanceOhm}</td>
                        <td className="py-2 px-3 font-semibold text-secondary">{r.currentA.toFixed(4)}</td>
                        <td className="py-2 px-3">{r.powerW.toFixed(4)}</td>
                        <td className="py-2 pl-3 font-sans">{r.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ResponsiveTableRegion>
            </div>
            <div className="rounded-lg border border-secondary/30 bg-secondary/10 p-3.5 text-xs space-y-1">
              <p className="font-semibold text-foreground">{t("lab.repSec4")}</p>
              <p className="text-foreground">
                {tf("lab.repSummaryStats", {
                  avg: avgCurrent.toFixed(4),
                  max: maxPower.toFixed(4),
                })}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{t("lab.repSec5")}</h3>
              <p className="text-muted-foreground mt-1">{t("lab.repConclusion")}</p>
            </div>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
