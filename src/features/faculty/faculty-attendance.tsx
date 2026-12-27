"use client";

import * as React from "react";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import type { AttendanceStatus } from "@/types";

export function FacultyAttendanceView() {
  return (
    <RouteGuard route="/faculty/attendance" routeTitle="Mark Attendance" allowedRoles={["faculty"]}>
      <FacultyAttendanceContent />
    </RouteGuard>
  );
}

function FacultyAttendanceContent() {
  const {
    data,
    facultySubjects,
    overallAttendance,
    subjectAttendance,
    recordAttendanceSession,
  } = usePortalData();

  const [subjectId, setSubjectId] = React.useState(facultySubjects[0]?.id ?? "sub-401");
  const [dateLabel, setDateLabel] = React.useState("Demo Wk 5 · Mon");
  const [sessionLabel, setSessionLabel] = React.useState("Hour 2");
  const [topic, setTopic] = React.useState("");
  const [status, setStatus] = React.useState<AttendanceStatus>("present");
  const [error, setError] = React.useState<string | null>(null);
  const [savedMsg, setSavedMsg] = React.useState<string | null>(null);

  const assignedStats = subjectAttendance.filter((s) =>
    data.assignedFacultySubjectIds.includes(s.subjectId)
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSavedMsg(null);
    if (!dateLabel.trim() || topic.trim().length < 3) {
      setError("Please provide a date label and session topic (at least 3 characters).");
      return;
    }
    recordAttendanceSession({ subjectId, dateLabel, sessionLabel, topic, status });
    setSavedMsg(
      `Recorded ${status.toUpperCase()} for ${topic.trim()} — Student & Parent percentages recalculated live.`
    );
    setTopic("");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Live Shared Attendance Update"
        title="Mark Attendance"
        description={`Current overall student attendance: ${overallAttendance.percentage}% (${overallAttendance.presentClasses} / ${overallAttendance.totalConductedClasses}).`}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title="Record Conducted Class Session" className="lg:col-span-5">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {error ? <Alert variant="destructive" title="Validation Error">{error}</Alert> : null}
            {savedMsg ? (
              <Alert variant="success" title="Attendance Logged">
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                  {savedMsg}
                </p>
              </Alert>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="fa-sub">Assigned Subject</Label>
              <Select id="fa-sub" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
                {facultySubjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.code} · {s.title}
                  </option>
                ))}
              </Select>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="fa-date">Date Label</Label>
                <Input id="fa-date" value={dateLabel} onChange={(e) => setDateLabel(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fa-slot">Session</Label>
                <Input id="fa-slot" value={sessionLabel} onChange={(e) => setSessionLabel(e.target.value)} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="fa-topic">Session Topic</Label>
              <Input
                id="fa-topic"
                placeholder="e.g., Norton Equivalent Lab Check"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="fa-status">Mark Demo Student ({data.studentProfile.registerCode})</Label>
              <Select id="fa-status" value={status} onChange={(e) => setStatus(e.target.value as AttendanceStatus)}>
                <option value="present">Present</option>
                <option value="absent">Absent</option>
              </Select>
            </div>

            <Button type="submit" variant="secondary">
              <CalendarCheck className="h-4 w-4" /> Save Attendance Entry
            </Button>
          </form>
        </SectionCard>

        <SectionCard
          title="Live Assigned Subject Percentages"
          description="Formula: (Present Classes / Total Conducted Classes) × 100"
          className="lg:col-span-7"
          action={<Badge variant="teal">Overall {overallAttendance.percentage}%</Badge>}
        >
          <MiniBarChart
            ariaLabel="Faculty attendance percentages"
            data={assignedStats.map((s) => ({
              id: s.subjectId,
              label: `${s.subjectCode} · ${s.subjectTitle}`,
              sublabel: `${s.presentClasses} / ${s.totalConductedClasses} classes`,
              value: s.percentage,
              displayValue: `${s.percentage}%`,
              tone: s.percentage >= 85 ? "teal" : "navy",
            }))}
          />
        </SectionCard>
      </div>
    </div>
  );
}
