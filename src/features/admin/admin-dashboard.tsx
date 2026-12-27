"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Building2, CalendarCheck, RotateCcw, ShieldCheck, Users } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function AdminDashboardView() {
  return (
    <RouteGuard route="/admin" routeTitle="Central Admin Dashboard" allowedRoles={["admin"]}>
      <AdminDashboardContent />
    </RouteGuard>
  );
}

function AdminDashboardContent() {
  const { data, overallAttendance, subjectAttendance, resetPortalData } = usePortalData();

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow="Central Admin · Demo Only"
        title="Admin Dashboard"
        description="System-wide metrics derived live from the shared fictional demo store across all portals."
        actions={
          <Button variant="outline" size="sm" onClick={resetPortalData}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset Demo Data
          </Button>
        }
      />
      <Alert variant="warning" title="Client-Side Demo Administration Only">
        All CRUD actions update browser state in localStorage — not production authorization or a real database.
      </Alert>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Demo Users" value={String(data.adminUsers.length)} caption={`${data.studentRoster.length} students · ${data.facultyRoster.length} faculty`} icon={<ShieldCheck className="h-5 w-5" />} tone="navy" />
        <StatCard label="Departments" value={String(data.departments.length)} caption={`${data.subjects.length} configurable subjects`} icon={<Building2 className="h-5 w-5" />} tone="teal" />
        <StatCard label="Overall Attendance" value={`${overallAttendance.percentage}%`} caption={`${overallAttendance.presentClasses} / ${overallAttendance.totalConductedClasses} classes`} icon={<CalendarCheck className="h-5 w-5" />} tone="gold" />
        <StatCard label="Exams & Metadata" value={String(data.examinations.length)} caption={`${data.libraryMetadata.length} library · ${data.virtualLabMetadata.length} lab meta`} icon={<BookOpen className="h-5 w-5" />} tone="navy" />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard title="Pilot Attendance Overview" className="lg:col-span-7" action={<Link href="/admin/attendance" className={buttonClasses({ variant: "link", size: "sm" })}>Full view <ArrowRight className="h-3.5 w-3.5" /></Link>}>
          <MiniBarChart
            ariaLabel="Admin system-wide subject attendance"
            data={subjectAttendance.map((s) => ({
              id: s.subjectId,
              label: `${s.subjectCode} · ${s.subjectTitle}`,
              sublabel: `${s.presentClasses} / ${s.totalConductedClasses} conducted`,
              value: s.percentage,
              displayValue: `${s.percentage}%`,
              tone: s.percentage >= 85 ? "teal" : "navy",
            }))}
          />
        </SectionCard>

        <SectionCard title="Quick Management Modules" className="lg:col-span-5" action={<Users className="h-4 w-4 text-secondary" />}>
          <div className="grid gap-2">
            <Link href="/admin/users" className={buttonClasses({ variant: "outline", size: "sm", className: "justify-between" })}>Users (CRUD) <ArrowRight className="h-3.5 w-3.5" /></Link>
            <Link href="/admin/departments" className={buttonClasses({ variant: "outline", size: "sm", className: "justify-between" })}>Departments (CRUD) <ArrowRight className="h-3.5 w-3.5" /></Link>
            <Link href="/admin/courses-subjects" className={buttonClasses({ variant: "outline", size: "sm", className: "justify-between" })}>Courses & Subjects (CRUD) <ArrowRight className="h-3.5 w-3.5" /></Link>
            <Link href="/admin/timetable" className={buttonClasses({ variant: "outline", size: "sm", className: "justify-between" })}>Timetable Management <ArrowRight className="h-3.5 w-3.5" /></Link>
            <Link href="/admin/library" className={buttonClasses({ variant: "outline", size: "sm", className: "justify-between" })}>Library Metadata Demo <ArrowRight className="h-3.5 w-3.5" /></Link>
            <Link href="/admin/settings-reports" className={buttonClasses({ variant: "secondary", size: "sm", className: "justify-between" })}>Settings & Reports <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
