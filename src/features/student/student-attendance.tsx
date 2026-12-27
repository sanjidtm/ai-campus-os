"use client";

import * as React from "react";
import { Calculator, CalendarCheck, CheckCircle2, XCircle } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { ResponsiveTableRegion } from "@/components/shared/responsive-table";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

export function StudentAttendanceView() {
  return (
    <RouteGuard route="/student/attendance" routeTitle="Student Attendance" allowedRoles={["student"]}>
      <StudentAttendanceContent />
    </RouteGuard>
  );
}

function StudentAttendanceContent() {
  const { t, tf } = useLocale();
  const { data, overallAttendance, subjectAttendance, getSubjectLabel } = usePortalData();
  const [subjectFilter, setSubjectFilter] = React.useState("all");

  const filteredRecords = React.useMemo(
    () =>
      data.attendanceRecords.filter((item) =>
        subjectFilter === "all" ? true : item.subjectId === subjectFilter
      ),
    [data.attendanceRecords, subjectFilter]
  );

  const absentCount =
    overallAttendance.totalConductedClasses - overallAttendance.presentClasses;

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("student.attEyebrow")}
        title={t("student.attTitle")}
        description={t("student.attDesc")}
      />

      <Alert variant="info" title={t("student.formulaAlertTitle")}>
        <span className="inline-flex flex-wrap items-center gap-1.5 font-mono text-xs font-semibold text-foreground">
          <Calculator className="h-3.5 w-3.5 shrink-0 text-secondary" />
          Attendance % = (Present Classes / Total Conducted Classes) × 100
        </span>
        <span className="ml-2 text-xs font-mono">
          ({overallAttendance.presentClasses} / {overallAttendance.totalConductedClasses} × 100 ={" "}
          <strong>{overallAttendance.percentage}%</strong>)
        </span>
      </Alert>

      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label={t("student.overallPct")}
          value={`${overallAttendance.percentage}%`}
          caption={t("student.zeroDivProtected")}
          icon={<CalendarCheck className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label={t("student.presentClasses")}
          value={String(overallAttendance.presentClasses)}
          caption={tf("student.outOfConducted", { total: overallAttendance.totalConductedClasses })}
          icon={<CheckCircle2 className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label={t("student.absentClasses")}
          value={String(absentCount)}
          caption={t("student.fictionalSessions")}
          icon={<XCircle className="h-5 w-5" />}
          tone="gold"
        />
      </section>

      <SectionCard
        title={t("student.attBreakdownTitle")}
        description={t("student.attBreakdownDesc")}
      >
        <MiniBarChart
          ariaLabel={t("student.subjectAttChartAria")}
          data={subjectAttendance.map((item) => ({
            id: item.subjectId,
            label: `${item.subjectCode} · ${item.subjectTitle}`,
            sublabel: tf("student.presentConducted", {
              present: item.presentClasses,
              total: item.totalConductedClasses,
            }),
            value: item.percentage,
            displayValue: `${item.percentage}%`,
            tone: item.percentage >= 85 ? "teal" : "navy",
          }))}
        />
      </SectionCard>

      <SectionCard
        title={t("student.attLogTitle")}
        description={t("student.attLogDesc")}
        action={
          <Select
            aria-label={t("student.filterSubAria")}
            value={subjectFilter}
            onChange={(event) => setSubjectFilter(event.target.value)}
            className="h-9 text-xs"
          >
            <option value="all">{t("student.allSubjects")}</option>
            {data.subjects.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.code}
              </option>
            ))}
          </Select>
        }
      >
        <ResponsiveTableRegion label={tf("common.tableScrollRegionAria", { label: t("student.attLogTitle") })}>
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th className="py-2.5 pr-4 font-semibold">{t("student.colDateSession")}</th>
                <th className="py-2.5 px-4 font-semibold">{t("common.subject")}</th>
                <th className="py-2.5 px-4 font-semibold">{t("student.colTopic")}</th>
                <th className="py-2.5 pl-4 font-semibold">{t("common.status")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredRecords.map((record) => (
                <tr key={record.id}>
                  <td className="py-3 pr-4 text-xs">
                    <p className="font-medium text-foreground">{record.dateLabel}</p>
                    <p className="text-muted-foreground">{record.sessionLabel}</p>
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-secondary">
                    {getSubjectLabel(record.subjectId)}
                  </td>
                  <td className="py-3 px-4 text-sm text-foreground">{record.topic}</td>
                  <td className="py-3 pl-4">
                    <Badge variant={record.status === "present" ? "success" : "destructive"}>
                      {record.status === "present" ? t("status.present") : t("status.absent")}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ResponsiveTableRegion>
      </SectionCard>
    </div>
  );
}
