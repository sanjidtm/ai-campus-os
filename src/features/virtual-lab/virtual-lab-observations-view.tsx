"use client";

import Link from "next/link";
import { ClipboardList, Download, Play } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/button";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { ResponsiveTableRegion } from "@/components/shared/responsive-table";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";
import { useLocale } from "@/i18n/use-locale";
import { escapeCsvCell } from "@/lib/ohms-law";

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function VirtualLabObservationsView() {
  return (
    <RouteGuard route="/virtual-lab/observations" routeTitle="Observation Records" allowedRoles={LAB_ROLES}>
      <VirtualLabObservationsContent />
    </RouteGuard>
  );
}

function VirtualLabObservationsContent() {
  const { t, tf } = useLocale();
  const { state, deleteObservation } = useVirtualLab();
  const maxCurrent = state.observations.reduce((m, r) => Math.max(m, r.currentA), 0.01);

  const handleDownloadCsv = () => {
    const header = ["Voltage (V)", "Resistance (Ohm)", "Current (A)", "Current (mA)", "Power (W)", "Note", "Recorded At"];
    const rows = state.observations.map((r) => [
      r.voltageV,
      r.resistanceOhm,
      r.currentA,
      r.currentMa,
      r.powerW,
      r.note,
      r.recordedAt,
    ]);
    const csv = [header, ...rows].map((row) => row.map(escapeCsvCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ai-campus-os-ohms-law-observations.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("lab.obsEyebrow")}
        title={t("lab.obsTitle")}
        description={t("lab.obsDesc")}
        actions={
          <>
            <Button variant="default" size="sm" disabled={state.observations.length === 0} onClick={handleDownloadCsv}>
              <Download className="h-4 w-4" /> {t("lab.obsExportCsv")}
            </Button>
            <Link href="/virtual-lab/simulator/ohms-law" className={buttonClasses({ variant: "outline", size: "sm" })}>
              <Play className="h-3.5 w-3.5" /> {t("lab.obsOpenSim")}
            </Link>
          </>
        }
      />

      {state.observations.length === 0 ? (
        <EmptyState
          icon={<ClipboardList className="h-6 w-6 text-secondary" />}
          title={t("lab.obsEmptyTitle")}
          description={t("lab.obsEmptyDesc")}
          action={
            <Link href="/virtual-lab/simulator/ohms-law" className={buttonClasses({ variant: "secondary", size: "sm" })}>
              <Play className="h-4 w-4" /> {t("lab.launchSimBtn")}
            </Link>
          }
        />
      ) : (
        <>
          <SectionCard title={t("lab.obsChartTitle")}>
            <MiniBarChart
              ariaLabel={t("lab.obsChartAria")}
              data={state.observations.map((row) => ({
                id: row.id,
                label: `V=${row.voltageV}V · R=${row.resistanceOhm}Ω`,
                sublabel: row.note,
                value: row.currentA,
                maxValue: maxCurrent,
                displayValue: `${row.currentA.toFixed(4)} A`,
                tone: "teal",
              }))}
            />
          </SectionCard>

          <SectionCard title={tf("lab.obsTableTitle", { count: state.observations.length })}>
            <ResponsiveTableRegion label={tf("common.tableScrollRegionAria", { label: t("lab.obsTitle") })}>
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="py-2.5 pr-4 font-semibold">V (V)</th>
                    <th className="py-2.5 px-3 font-semibold">R (Ω)</th>
                    <th className="py-2.5 px-3 font-semibold">I (A)</th>
                    <th className="py-2.5 px-3 font-semibold">I (mA)</th>
                    <th className="py-2.5 px-3 font-semibold">P (W)</th>
                    <th className="py-2.5 px-3 font-semibold">{t("lab.obsColNoteTime")}</th>
                    <th className="py-2.5 pl-3 font-semibold">{t("common.actions")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {state.observations.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3 pr-4 font-mono">{row.voltageV}</td>
                      <td className="py-3 px-3 font-mono">{row.resistanceOhm}</td>
                      <td className="py-3 px-3 font-mono font-semibold text-secondary">{row.currentA.toFixed(4)}</td>
                      <td className="py-3 px-3 font-mono">{row.currentMa.toFixed(2)}</td>
                      <td className="py-3 px-3 font-mono">{row.powerW.toFixed(4)}</td>
                      <td className="py-3 px-3 text-xs">
                        <p className="text-foreground">{row.note}</p>
                        <p className="text-muted-foreground">{row.recordedAt}</p>
                      </td>
                      <td className="py-3 pl-3">
                        <ConfirmDeleteButton
                          itemLabel={`${row.voltageV}V / ${row.resistanceOhm}Ω`}
                          onConfirm={() => deleteObservation(row.id)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ResponsiveTableRegion>
          </SectionCard>
        </>
      )}
    </div>
  );
}
