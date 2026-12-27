"use client";

import * as React from "react";
import { CheckCircle2, RotateCcw, ShieldAlert } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function AdminSettingsReportsView() {
  return (
    <RouteGuard route="/admin/settings-reports" routeTitle="Settings & Reports" allowedRoles={["admin"]}>
      <AdminSettingsReportsContent />
    </RouteGuard>
  );
}

function AdminSettingsReportsContent() {
  const { data, overallAttendance, averageResultPercentage, resetPortalData } = usePortalData();
  const [resetDone, setResetDone] = React.useState(false);

  const handleReset = () => {
    resetPortalData();
    setResetDone(true);
    window.setTimeout(() => setResetDone(false), 3000);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Configuration & Live Summary Reports"
        title="Settings & Reports"
        description="Inspect configurable pilot settings, live derived dataset counts, and restore defaults across all portals."
      />
      {resetDone ? (
        <Alert variant="success" title="Demo Dataset Reset">
          <p className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
            All Student, Parent, Faculty, and Admin demo mutations have been cleared back to seed defaults.
          </p>
        </Alert>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Configurable Pilot Settings" action={<Badge variant="gold">DEMO CONFIG</Badge>}>
          <dl className="divide-y divide-border rounded-lg border border-border bg-background/60 text-sm">
            <div className="flex justify-between gap-4 px-3.5 py-2.5"><dt className="text-muted-foreground">Institution</dt><dd className="text-right font-medium text-foreground">{INSTITUTION_CONFIG.shortName}, {INSTITUTION_CONFIG.university}</dd></div>
            <div className="flex justify-between gap-4 px-3.5 py-2.5"><dt className="text-muted-foreground">Pilot Department</dt><dd className="text-right font-medium text-foreground">{INSTITUTION_CONFIG.pilotDepartment.name}</dd></div>
            <div className="flex justify-between gap-4 px-3.5 py-2.5"><dt className="text-muted-foreground">Placeholder Code</dt><dd className="font-mono text-xs text-secondary">{INSTITUTION_CONFIG.pilotDepartment.code}</dd></div>
            <div className="flex justify-between gap-4 px-3.5 py-2.5"><dt className="text-muted-foreground">Local Storage Safety</dt><dd className="text-xs font-medium text-emerald-700 dark:text-emerald-300">Non-sensitive demo only</dd></div>
          </dl>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button variant="destructive" size="sm" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" /> Reset Demo Data (All Portals)
            </Button>
          </div>
        </SectionCard>

        <SectionCard title="Derived Prototype Report">
          <dl className="divide-y divide-border rounded-lg border border-border bg-background/60 text-sm">
            <div className="flex justify-between gap-4 px-3.5 py-2.5"><dt className="text-muted-foreground">Overall Attendance</dt><dd className="font-mono font-semibold text-secondary">{overallAttendance.percentage}% ({overallAttendance.presentClasses}/{overallAttendance.totalConductedClasses})</dd></div>
            <div className="flex justify-between gap-4 px-3.5 py-2.5"><dt className="text-muted-foreground">Avg Demo Score</dt><dd className="font-mono font-semibold text-foreground">{averageResultPercentage}%</dd></div>
            <div className="flex justify-between gap-4 px-3.5 py-2.5"><dt className="text-muted-foreground">Users / Students / Faculty</dt><dd className="font-mono text-xs text-foreground">{data.adminUsers.length} / {data.studentRoster.length} / {data.facultyRoster.length}</dd></div>
            <div className="flex justify-between gap-4 px-3.5 py-2.5"><dt className="text-muted-foreground">Depts / Subjects / Slots</dt><dd className="font-mono text-xs text-foreground">{data.departments.length} / {data.subjects.length} / {data.timetable.length}</dd></div>
            <div className="flex justify-between gap-4 px-3.5 py-2.5"><dt className="text-muted-foreground">Exams / Library / Lab Meta</dt><dd className="font-mono text-xs text-foreground">{data.examinations.length} / {data.libraryMetadata.length} / {data.virtualLabMetadata.length}</dd></div>
          </dl>
          <p className="mt-3 flex items-start gap-1.5 text-xs text-muted-foreground">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
            Not official institutional reports — strictly fictional prototype aggregates.
          </p>
        </SectionCard>
      </div>
    </div>
  );
}
