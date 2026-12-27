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
import { useLocale } from "@/i18n/use-locale";

export function AdminSettingsReportsView() {
  return (
    <RouteGuard route="/admin/settings-reports" routeTitle="Settings & Reports" allowedRoles={["admin"]}>
      <AdminSettingsReportsContent />
    </RouteGuard>
  );
}

function AdminSettingsReportsContent() {
  const { t } = useLocale();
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
        eyebrow={t("admin.setEyebrow")}
        title={t("admin.setTitle")}
        description={t("admin.setDesc")}
      />
      {resetDone ? (
        <Alert variant="success" title={t("admin.setResetTitle")}>
          <p className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
            <span>{t("admin.setResetBody")}</span>
          </p>
        </Alert>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title={t("admin.setConfigTitle")} action={<Badge variant="gold">{t("badge.demo")}</Badge>}>
          <dl className="divide-y divide-border rounded-lg border border-border bg-background/60 text-sm">
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5"><dt className="text-muted-foreground">{t("admin.setInstitution")}</dt><dd className="text-right font-medium text-foreground">{INSTITUTION_CONFIG.shortName}, {INSTITUTION_CONFIG.university}</dd></div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5"><dt className="text-muted-foreground">{t("admin.setPilotDept")}</dt><dd className="text-right font-medium text-foreground">{INSTITUTION_CONFIG.pilotDepartment.name}</dd></div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5"><dt className="text-muted-foreground">{t("admin.deptsCode")}</dt><dd className="font-mono text-xs text-secondary">{INSTITUTION_CONFIG.pilotDepartment.code}</dd></div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5"><dt className="text-muted-foreground">{t("admin.setStorageSafety")}</dt><dd className="text-xs font-medium text-emerald-700 dark:text-emerald-300">{t("admin.setStorageValue")}</dd></div>
          </dl>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button variant="destructive" size="sm" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" /> {t("admin.setResetBtn")}
            </Button>
          </div>
        </SectionCard>

        <SectionCard title={t("admin.setReportTitle")}>
          <dl className="divide-y divide-border rounded-lg border border-border bg-background/60 text-sm">
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5"><dt className="text-muted-foreground">{t("student.overallAttendance")}</dt><dd className="font-mono font-semibold text-secondary">{overallAttendance.percentage}% ({overallAttendance.presentClasses}/{overallAttendance.totalConductedClasses})</dd></div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5"><dt className="text-muted-foreground">{t("student.avgSampleScore")}</dt><dd className="font-mono font-semibold text-foreground">{averageResultPercentage}%</dd></div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5"><dt className="text-muted-foreground">{t("admin.setUsersRow")}</dt><dd className="font-mono text-xs text-foreground">{data.adminUsers.length} / {data.studentRoster.length} / {data.facultyRoster.length}</dd></div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5"><dt className="text-muted-foreground">{t("admin.setDeptsRow")}</dt><dd className="font-mono text-xs text-foreground">{data.departments.length} / {data.subjects.length} / {data.timetable.length}</dd></div>
            <div className="flex flex-wrap justify-between gap-2 px-3.5 py-2.5"><dt className="text-muted-foreground">{t("admin.setMetaRow")}</dt><dd className="font-mono text-xs text-foreground">{data.examinations.length} / {data.libraryMetadata.length} / {data.virtualLabMetadata.length}</dd></div>
          </dl>
          <p className="mt-3 flex items-start gap-1.5 text-xs text-muted-foreground">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
            <span>{t("admin.setDisclaimer")}</span>
          </p>
        </SectionCard>
      </div>
    </div>
  );
}
