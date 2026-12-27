"use client";

import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Circle, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";
import { useLocale } from "@/i18n/use-locale";

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function VirtualLabProgressView() {
  return (
    <RouteGuard route="/virtual-lab/progress" routeTitle="Lab Progress & History" allowedRoles={LAB_ROLES}>
      <VirtualLabProgressContent />
    </RouteGuard>
  );
}

function VirtualLabProgressContent() {
  const { t, tf } = useLocale();
  const { state, progressPercent, resetVirtualLabData } = useVirtualLab();

  const steps = [
    {
      label: t("lab.progStep1"),
      done: state.visitedExperimentIds.length > 0,
      detail: tf("lab.progStep1Detail", { count: state.visitedExperimentIds.length }),
      href: "/virtual-lab/experiment/exp-ohms-law",
    },
    {
      label: t("lab.progStep2"),
      done: state.simulatorVisited,
      detail: state.simulatorVisited ? t("lab.progStep2Done") : t("lab.progStep2Pending"),
      href: "/virtual-lab/simulator/ohms-law",
    },
    {
      label: t("lab.progStep3"),
      done: state.observations.length > 0,
      detail: tf("lab.progStep3Detail", { count: state.observations.length }),
      href: "/virtual-lab/observations",
    },
    {
      label: t("lab.progStep4"),
      done: state.reportGeneratedCount > 0,
      detail: state.reportGeneratedCount > 0 ? tf("lab.progStep4Done", { count: state.reportGeneratedCount }) : t("lab.progStep4Pending"),
      href: "/virtual-lab/reports",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("lab.progEyebrow")}
        title={t("lab.progTitle")}
        description={t("lab.progDesc")}
        actions={
          <Button variant="outline" size="sm" onClick={resetVirtualLabData}>
            <RotateCcw className="h-3.5 w-3.5" /> {t("lab.resetBtn")}
          </Button>
        }
      />

      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t("lab.progOverall")} value={`${progressPercent}%`} caption={t("lab.progOverallCaption")} icon={<Award className="h-5 w-5" />} tone="teal" />
        <StatCard label={t("lab.progObsSaved")} value={String(state.observations.length)} caption={t("lab.progObsSavedCaption")} icon={<Award className="h-5 w-5" />} tone="navy" />
        <StatCard label={t("lab.kpiReports")} value={String(state.reportGeneratedCount)} caption={state.lastReportAt ? tf("lab.kpiLast", { date: state.lastReportAt }) : t("status.pending")} icon={<Award className="h-5 w-5" />} tone="gold" />
      </section>

      <SectionCard title={t("lab.progChecklistTitle")}>
        <div className="mb-4 h-3 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-secondary transition-all duration-300" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="space-y-2.5">
          {steps.map((step) => (
            <div key={step.label} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background/60 p-3.5">
              <div className="flex min-w-0 items-start gap-2.5">
                {step.done ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">{step.label}</p>
                  <p className="text-xs text-muted-foreground">{step.detail}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge variant={step.done ? "success" : "outline"}>
                  {step.done ? t("lab.progDone") : t("status.pending")}
                </Badge>
                <Link href={step.href} className={buttonClasses({ variant: "ghost", size: "sm" })}>
                  {t("common.open")} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
