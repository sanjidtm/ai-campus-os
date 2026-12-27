"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Bot, CalendarCheck, ClipboardList, RotateCcw, Users } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function FacultyDashboardView() {
  return (
    <RouteGuard route="/faculty" routeTitle="Faculty Dashboard" allowedRoles={["faculty"]}>
      <FacultyDashboardContent />
    </RouteGuard>
  );
}

function FacultyDashboardContent() {
  const { data, facultySubjects, subjectAttendance, overallAttendance, resetPortalData } =
    usePortalData();

  const assignedStats = subjectAttendance.filter((s) =>
    data.assignedFacultySubjectIds.includes(s.subjectId)
  );
  const assignedAssignments = data.assignments.filter((a) =>
    data.assignedFacultySubjectIds.includes(a.subjectId)
  );
  const submittedCount = assignedAssignments.filter((a) => a.status === "submitted").length;

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Faculty Portal · Assigned Pilot Classes Only"
        title="Faculty Dashboard"
        description="Updates to attendance, assignments, materials, and marks reflect live inside Student and Parent portals."
        actions={
          <>
            <Link href="/faculty/attendance" className={buttonClasses({ variant: "secondary", size: "sm" })}>
              <CalendarCheck className="h-4 w-4" /> Mark Attendance
            </Link>
            <Button variant="outline" size="sm" onClick={resetPortalData}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset Demo Data
            </Button>
          </>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Assigned Classes"
          value={String(facultySubjects.length)}
          caption="Scoped strictly to pilot assignments"
          icon={<BookOpen className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label="Student Attendance"
          value={`${overallAttendance.percentage}%`}
          caption={`${overallAttendance.presentClasses} / ${overallAttendance.totalConductedClasses} conducted`}
          icon={<CalendarCheck className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label="Assigned Tasks"
          value={String(assignedAssignments.length)}
          caption={`${submittedCount} awaiting grading`}
          icon={<ClipboardList className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label="Demo Roster"
          value={String(data.studentRoster.length)}
          caption="Fictional student records"
          icon={<Users className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard
          title="Assigned Class Attendance"
          description="Live derivation from shared conducted-class records."
          className="lg:col-span-7"
          action={
            <Link href="/faculty/attendance" className={buttonClasses({ variant: "link", size: "sm" })}>
              Mark session <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <MiniBarChart
            ariaLabel="Assigned class attendance chart"
            data={assignedStats.map((s) => ({
              id: s.subjectId,
              label: `${s.subjectCode} · ${s.subjectTitle}`,
              sublabel: `${s.presentClasses} / ${s.totalConductedClasses} conducted`,
              value: s.percentage,
              displayValue: `${s.percentage}%`,
              tone: s.percentage >= 85 ? "teal" : "navy",
            }))}
          />
        </SectionCard>

        <SectionCard title="Quick Faculty Workflows" className="lg:col-span-5">
          <div className="space-y-2.5">
            <Link href="/faculty/assignments" className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}>
              Manage Assignments (CRUD) <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/faculty/materials" className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}>
              Manage Study Materials (CRUD) <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/faculty/marks-exams" className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}>
              Manage Marks & Exams (CRUD) <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/faculty/ai-assistant" className={buttonClasses({ variant: "secondary", className: "w-full justify-between" })}>
              <span className="inline-flex items-center gap-2">
                <Bot className="h-4 w-4" /> AI Teaching Assistant (Demo)
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
