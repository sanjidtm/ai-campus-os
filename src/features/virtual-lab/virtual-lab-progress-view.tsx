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

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function VirtualLabProgressView() {
  return (
    <RouteGuard route="/virtual-lab/progress" routeTitle="Lab Progress & History" allowedRoles={LAB_ROLES}>
      <VirtualLabProgressContent />
    </RouteGuard>
  );
}

function VirtualLabProgressContent() {
  const { state, progressPercent, resetVirtualLabData } = useVirtualLab();

  const steps = [
    {
      label: "Read Experiment Instructions",
      done: state.visitedExperimentIds.length > 0,
      detail: `${state.visitedExperimentIds.length} experiment detail page(s) viewed`,
      href: "/virtual-lab/experiment/exp-ohms-law",
    },
    {
      label: "Launch Ohm's Law Simulator",
      done: state.simulatorVisited,
      detail: state.simulatorVisited ? "Simulator opened" : "Not launched yet",
      href: "/virtual-lab/simulator/ohms-law",
    },
    {
      label: "Record ≥ 1 Observation Row",
      done: state.observations.length > 0,
      detail: `${state.observations.length} row(s) recorded`,
      href: "/virtual-lab/observations",
    },
    {
      label: "Generate / Print Demo Lab Report",
      done: state.reportGeneratedCount > 0,
      detail: state.reportGeneratedCount > 0 ? `Generated ${state.reportGeneratedCount} time(s)` : "Not generated yet",
      href: "/virtual-lab/reports",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Derived Live From Demo Actions"
        title="Progress & History"
        description="Calculated from actual Virtual Lab actions stored non-sensitively in localStorage — never hardcoded percentages."
        actions={
          <Button variant="outline" size="sm" onClick={resetVirtualLabData}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset Lab Demo
          </Button>
        }
      />

      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Overall Progress" value={`${progressPercent}%`} caption="4 equal workflow milestones" icon={<Award className="h-5 w-5" />} tone="teal" />
        <StatCard label="Observations Saved" value={String(state.observations.length)} caption="Recorded from live simulator" icon={<Award className="h-5 w-5" />} tone="navy" />
        <StatCard label="Reports Generated" value={String(state.reportGeneratedCount)} caption={state.lastReportAt ? `Last at ${state.lastReportAt}` : "Pending"} icon={<Award className="h-5 w-5" />} tone="gold" />
      </section>

      <SectionCard title="Ohm's Law Lab Checklist">
        <div className="mb-4 h-3 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-secondary transition-all duration-300" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="space-y-2.5">
          {steps.map((step) => (
            <div key={step.label} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background/60 p-3.5">
              <div className="flex items-start gap-2.5">
                {step.done ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                )}
                <div>
                  <p className="text-sm font-semibold text-foreground">{step.label}</p>
                  <p className="text-xs text-muted-foreground">{step.detail}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={step.done ? "success" : "outline"}>{step.done ? "Done" : "Pending"}</Badge>
                <Link href={step.href} className={buttonClasses({ variant: "ghost", size: "sm" })}>
                  Open <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
