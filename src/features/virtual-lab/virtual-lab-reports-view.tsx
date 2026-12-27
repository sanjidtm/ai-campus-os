"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Download, FileText, Play, Printer } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function VirtualLabReportsView() {
  return (
    <RouteGuard route="/virtual-lab/reports" routeTitle="Lab Report Demo" allowedRoles={LAB_ROLES}>
      <VirtualLabReportsContent />
    </RouteGuard>
  );
}

function VirtualLabReportsContent() {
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
    setStatusMsg("Demo report downloaded (.txt) and Progress updated!");
  };

  const handlePrint = () => {
    markReportGenerated();
    setStatusMsg("Report print dialog triggered and Progress updated!");
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Auto-Generated Demo Report"
        title="Lab Report Demo"
        description="Compiles Aim, Theory, Procedure, live recorded observations, calculated summary, and conclusion from your actual simulator runs."
        actions={
          observations.length > 0 ? (
            <>
              <Button variant="default" size="sm" onClick={handleDownloadReport}>
                <Download className="h-4 w-4" /> Download .TXT Report
              </Button>
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="h-4 w-4" /> Print Report
              </Button>
            </>
          ) : undefined
        }
      />

      {statusMsg ? (
        <Alert variant="success" title="Report Action Recorded">
          <p className="flex items-center gap-1.5 text-xs">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
            {statusMsg}
          </p>
        </Alert>
      ) : null}

      {observations.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-6 w-6 text-secondary" />}
          title="Record observations first to generate a report"
          description="Your Ohm's Law demo report compiles directly from recorded simulator observations. Run the simulator and save at least one row first."
          action={
            <Link href="/virtual-lab/simulator/ohms-law" className={buttonClasses({ variant: "secondary", size: "sm" })}>
              <Play className="h-4 w-4" /> Launch Ohm&apos;s Law Sim
            </Link>
          }
        />
      ) : (
        <SectionCard title={exp?.title ?? "Ohm's Law Report"} description="Educational prototype report — not official graded lab documentation.">
          <div className="space-y-5 text-sm">
            <div>
              <h3 className="font-semibold text-foreground">1. Aim</h3>
              <p className="text-muted-foreground mt-1">{exp?.aim}</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">2. Theory Summary</h3>
              <p className="text-muted-foreground mt-1">{exp?.theorySummary}</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">3. Observations & Calculated Results ({observations.length} row(s))</h3>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground uppercase">
                      <th className="py-2 pr-3">V (V)</th>
                      <th className="py-2 px-3">R (Ω)</th>
                      <th className="py-2 px-3">I (A)</th>
                      <th className="py-2 px-3">P (W)</th>
                      <th className="py-2 pl-3">Note</th>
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
              </div>
            </div>
            <div className="rounded-lg border border-secondary/30 bg-secondary/10 p-3.5 text-xs space-y-1">
              <p className="font-semibold text-foreground">4. Graph & Calculation Summary</p>
              <p className="text-foreground">
                Average Current: <span className="font-mono font-bold">{avgCurrent.toFixed(4)} A</span> · Peak Power: <span className="font-mono font-bold">{maxPower.toFixed(4)} W</span>
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">5. Conclusion</h3>
              <p className="text-muted-foreground mt-1">
                Calculated readings confirm that current obeys <code>I = V / R</code> and power obeys <code>P = V × I</code> within the safe browser model. Always follow certified safety supervision in real physical labs.
              </p>
            </div>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
