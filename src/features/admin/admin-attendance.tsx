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

export function AdminAttendanceView() {
  return (
    <RouteGuard route="/admin/attendance" routeTitle="Attendance Overview" allowedRoles={["admin"]}>
      <AdminAttendanceContent />
    </RouteGuard>
  );
}

function AdminAttendanceContent() {
  const { data, overallAttendance, subjectAttendance, getSubjectLabel } = usePortalData();
  const absentCount = overallAttendance.totalConductedClasses - overallAttendance.presentClasses;

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="System-Wide Shared Records"
        title="Attendance Overview"
        description="Live read-only aggregate derived from the exact same conducted-class log updated by Faculty."
      />
      <Alert variant="info" title="Shared Calculation Formula">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-foreground">
          <Calculator className="h-3.5 w-3.5 text-secondary" />
          Attendance % = ({overallAttendance.presentClasses} / {overallAttendance.totalConductedClasses}) × 100 = {overallAttendance.percentage}%
        </span>
      </Alert>
      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Overall Attendance" value={`${overallAttendance.percentage}%`} caption="Matches Student, Parent & Faculty" icon={<CalendarCheck className="h-5 w-5" />} tone="teal" />
        <StatCard label="Present Sessions" value={String(overallAttendance.presentClasses)} caption={`${overallAttendance.totalConductedClasses} total conducted`} icon={<CheckCircle2 className="h-5 w-5" />} tone="navy" />
        <StatCard label="Absent Sessions" value={String(absentCount)} caption="Fictional demo records" icon={<XCircle className="h-5 w-5" />} tone="gold" />
      </section>
      <SectionCard title="Subject-wise Breakdown">
        <MiniBarChart
          ariaLabel="Admin subject attendance chart"
          data={subjectAttendance.map((s) => ({
            id: s.subjectId,
            label: `${s.subjectCode} · ${s.subjectTitle}`,
            sublabel: `${s.presentClasses} / ${s.totalConductedClasses} classes`,
            value: s.percentage,
            displayValue: `${s.percentage}%`,
            tone: s.percentage >= 85 ? "teal" : "navy",
          }))}
        />
      </SectionCard>
      <SectionCard title={`Recent Session Log (${data.attendanceRecords.length})`}>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {data.attendanceRecords.slice(0, 12).map((r) => (
            <div key={r.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background/60 px-3 py-2 text-xs">
              <div>
                <p className="font-semibold text-foreground">{r.topic}</p>
                <p className="text-muted-foreground">{getSubjectLabel(r.subjectId)} · {r.dateLabel} ({r.sessionLabel})</p>
              </div>
              <Badge variant={r.status === "present" ? "success" : "destructive"} className="capitalize">{r.status}</Badge>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
