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

export function ParentAttendanceView() {
  return (
    <RouteGuard route="/parent/attendance" routeTitle="Linked Student Attendance" allowedRoles={["parent"]}>
      <ParentAttendanceContent />
    </RouteGuard>
  );
}

function ParentAttendanceContent() {
  const { data, overallAttendance, subjectAttendance, getSubjectLabel } = usePortalData();
  const absentCount =
    overallAttendance.totalConductedClasses - overallAttendance.presentClasses;

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={`Linked Student · ${data.studentProfile.registerCode}`}
        title="Linked Student Attendance"
        description={`Real-time derivation from the same shared conducted-class logs shown to ${data.studentProfile.displayName}.`}
      />

      <Alert variant="info" title="Formula Consistency Check">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-foreground">
          <Calculator className="h-3.5 w-3.5 text-secondary" />
          Attendance % = ({overallAttendance.presentClasses} / {overallAttendance.totalConductedClasses}) × 100 = {overallAttendance.percentage}%
        </span>
      </Alert>

      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Overall Attendance"
          value={`${overallAttendance.percentage}%`}
          caption="Matches Student Portal"
          icon={<CalendarCheck className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label="Present"
          value={String(overallAttendance.presentClasses)}
          caption="Conducted demo classes"
          icon={<CheckCircle2 className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label="Absent"
          value={String(absentCount)}
          caption="Recorded demo absences"
          icon={<XCircle className="h-5 w-5" />}
          tone="gold"
        />
      </section>

      <SectionCard title="Subject-wise Attendance">
        <MiniBarChart
          ariaLabel="Linked student subject attendance"
          data={subjectAttendance.map((item) => ({
            id: item.subjectId,
            label: `${item.subjectCode} · ${item.subjectTitle}`,
            sublabel: `${item.presentClasses} present / ${item.totalConductedClasses} conducted`,
            value: item.percentage,
            displayValue: `${item.percentage}%`,
            tone: item.percentage >= 85 ? "teal" : "navy",
          }))}
        />
      </SectionCard>

      <SectionCard title="Recent Absence Log (Demo)">
        <div className="space-y-2.5">
          {data.attendanceRecords
            .filter((item) => item.status === "absent")
            .map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background/60 px-3.5 py-2.5 text-sm"
              >
                <div>
                  <p className="font-medium text-foreground">{item.topic}</p>
                  <p className="text-xs text-muted-foreground">
                    {getSubjectLabel(item.subjectId)} · {item.dateLabel}
                  </p>
                </div>
                <Badge variant="destructive">Absent (Demo)</Badge>
              </div>
            ))}
        </div>
      </SectionCard>
    </div>
  );
}
