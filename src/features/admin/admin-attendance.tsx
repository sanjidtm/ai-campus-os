"use client";

import { Calculator, CalendarCheck, CheckCircle2, XCircle } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

export function AdminAttendanceView() {
  return (
    <RouteGuard route="/admin/attendance" routeTitle="Attendance Overview" allowedRoles={["admin"]}>
      <AdminAttendanceContent />
    </RouteGuard>
  );
}

function AdminAttendanceContent() {
  const { t, tf } = useLocale();
  const { data, overallAttendance, subjectAttendance, getSubjectLabel } = usePortalData();
  const absentCount = overallAttendance.totalConductedClasses - overallAttendance.presentClasses;

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("admin.attEyebrow")}
        title={t("admin.attTitle")}
        description={t("admin.attDesc")}
      />
      <Alert variant="info" title={t("admin.attFormulaTitle")}>
        <span className="inline-flex flex-wrap items-center gap-1.5 font-mono text-xs font-semibold text-foreground">
          <Calculator className="h-3.5 w-3.5 shrink-0 text-secondary" />
          Attendance % = ({overallAttendance.presentClasses} / {overallAttendance.totalConductedClasses}) × 100 = {overallAttendance.percentage}%
        </span>
      </Alert>
      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t("student.overallAttendance")} value={`${overallAttendance.percentage}%`} caption={t("admin.attMatchesAll")} icon={<CalendarCheck className="h-5 w-5" />} tone="teal" />
        <StatCard label={t("admin.attPresentSessions")} value={String(overallAttendance.presentClasses)} caption={tf("student.outOfConducted", { total: overallAttendance.totalConductedClasses })} icon={<CheckCircle2 className="h-5 w-5" />} tone="navy" />
        <StatCard label={t("admin.attAbsentSessions")} value={String(absentCount)} caption={t("student.fictionalSessions")} icon={<XCircle className="h-5 w-5" />} tone="gold" />
      </section>
      <SectionCard title={t("student.attBreakdownTitle")}>
        <MiniBarChart
          ariaLabel={t("admin.attOverviewAria")}
          data={subjectAttendance.map((s) => ({
            id: s.subjectId,
            label: `${s.subjectCode} · ${s.subjectTitle}`,
            sublabel: tf("student.presentConducted", {
              present: s.presentClasses,
              total: s.totalConductedClasses,
            }),
            value: s.percentage,
            displayValue: `${s.percentage}%`,
            tone: s.percentage >= 85 ? "teal" : "navy",
          }))}
        />
      </SectionCard>
      <SectionCard title={tf("admin.attRecentLog", { count: data.attendanceRecords.length })}>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {data.attendanceRecords.slice(0, 12).map((r) => (
            <div key={r.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background/60 px-3 py-2 text-xs">
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{r.topic}</p>
                <p className="text-muted-foreground">{getSubjectLabel(r.subjectId)} · {r.dateLabel} ({r.sessionLabel})</p>
              </div>
              <Badge variant={r.status === "present" ? "success" : "destructive"}>
                {r.status === "present" ? t("status.present") : t("status.absent")}
              </Badge>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
