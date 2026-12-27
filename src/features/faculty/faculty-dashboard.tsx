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
import { useLocale } from "@/i18n/use-locale";

export function FacultyDashboardView() {
  return (
    <RouteGuard route="/faculty" routeTitle="Faculty Dashboard" allowedRoles={["faculty"]}>
      <FacultyDashboardContent />
    </RouteGuard>
  );
}

function FacultyDashboardContent() {
  const { t, tf } = useLocale();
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
        eyebrow={t("faculty.eyebrow")}
        title={t("faculty.dashTitle")}
        description={t("faculty.dashDesc")}
        actions={
          <>
            <Link href="/faculty/attendance" className={buttonClasses({ variant: "secondary", size: "sm" })}>
              <CalendarCheck className="h-4 w-4" /> {t("faculty.markAttBtn")}
            </Link>
            <Button variant="outline" size="sm" onClick={resetPortalData}>
              <RotateCcw className="h-3.5 w-3.5" /> {t("student.resetDemoData")}
            </Button>
          </>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("faculty.kpiAssigned")}
          value={String(facultySubjects.length)}
          caption={t("faculty.kpiAssignedCaption")}
          icon={<BookOpen className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label={t("faculty.kpiStudentAtt")}
          value={`${overallAttendance.percentage}%`}
          caption={tf("student.conductedCaption", {
            present: overallAttendance.presentClasses,
            total: overallAttendance.totalConductedClasses,
          })}
          icon={<CalendarCheck className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label={t("faculty.kpiTasks")}
          value={String(assignedAssignments.length)}
          caption={tf("faculty.kpiTasksCaption", { count: submittedCount })}
          icon={<ClipboardList className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label={t("faculty.kpiRoster")}
          value={String(data.studentRoster.length)}
          caption={t("faculty.kpiRosterCaption")}
          icon={<Users className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard
          title={t("faculty.attCardTitle")}
          description={t("faculty.attCardDesc")}
          className="lg:col-span-7"
          action={
            <Link href="/faculty/attendance" className={buttonClasses({ variant: "link", size: "sm" })}>
              {t("faculty.markSession")} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <MiniBarChart
            ariaLabel={t("faculty.attCardAria")}
            data={assignedStats.map((s) => ({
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

        <SectionCard title={t("faculty.quickTitle")} className="lg:col-span-5">
          <div className="space-y-2.5">
            <Link href="/faculty/assignments" className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}>
              <span className="truncate">{t("faculty.goAssignments")}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link href="/faculty/materials" className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}>
              <span className="truncate">{t("faculty.goMaterials")}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link href="/faculty/marks-exams" className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}>
              <span className="truncate">{t("faculty.goMarks")}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link href="/faculty/ai-assistant" className={buttonClasses({ variant: "secondary", className: "w-full justify-between" })}>
              <span className="inline-flex min-w-0 items-center gap-2">
                <Bot className="h-4 w-4 shrink-0" />
                <span className="truncate">{t("faculty.goAi")}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
