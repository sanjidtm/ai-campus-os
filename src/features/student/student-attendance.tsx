"use client";

import * as React from "react";
import { Calculator, CalendarCheck, CheckCircle2, XCircle } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function StudentAttendanceView() {
  return (
    <RouteGuard route="/student/attendance" routeTitle="Student Attendance" allowedRoles={["student"]}>
      <StudentAttendanceContent />
    </RouteGuard>
  );
}

function StudentAttendanceContent() {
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
        eyebrow="Shared Attendance Dataset"
        title="Attendance"
        description="Calculated live from conducted class logs — identical numbers appear in the linked Parent Portal."
      />

      <Alert variant="info" title="Formula Used Across Portals">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-foreground">
          <Calculator className="h-3.5 w-3.5 text-secondary" />
          Attendance % = (Present Classes / Total Conducted Classes) × 100
        </span>
        <span className="ml-2 text-xs">
          ({overallAttendance.presentClasses} / {overallAttendance.totalConductedClasses} × 100 ={" "}
          <strong>{overallAttendance.percentage}%</strong>).
        </span>
      </Alert>

      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Overall Percentage"
          value={`${overallAttendance.percentage}%`}
          caption="Zero-division protected"
          icon={<CalendarCheck className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label="Present Classes"
          value={String(overallAttendance.presentClasses)}
          caption={`Out of ${overallAttendance.totalConductedClasses} conducted`}
          icon={<CheckCircle2 className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label="Absent Classes"
          value={String(absentCount)}
          caption="Fictional demo sessions"
          icon={<XCircle className="h-5 w-5" />}
          tone="gold"
        />
      </section>

      <SectionCard
        title="Subject-wise Breakdown"
        description="All figures derived directly from shared attendance logs."
      >
        <MiniBarChart
          ariaLabel="Subject-wise attendance chart"
          data={subjectAttendance.map((item) => ({
            id: item.subjectId,
            label: `${item.subjectCode} · ${item.subjectTitle}`,
            sublabel: `${item.presentClasses} / ${item.totalConductedClasses} classes`,
            value: item.percentage,
            displayValue: `${item.percentage}%`,
            tone: item.percentage >= 85 ? "teal" : "navy",
          }))}
        />
      </SectionCard>

      <SectionCard
        title="Conducted Class Log"
        description="Filter individual fictional class records by subject."
        action={
          <Select
            aria-label="Filter attendance log by subject"
            value={subjectFilter}
            onChange={(event) => setSubjectFilter(event.target.value)}
            className="h-9 text-xs"
          >
            <option value="all">All Subjects</option>
            {data.subjects.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.code}
              </option>
            ))}
          </Select>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th className="py-2.5 pr-4 font-semibold">Date / Session</th>
                <th className="py-2.5 px-4 font-semibold">Subject</th>
                <th className="py-2.5 px-4 font-semibold">Topic</th>
                <th className="py-2.5 pl-4 font-semibold">Status</th>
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
                      {record.status === "present" ? "Present" : "Absent"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
