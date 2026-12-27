"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bell,
  Bot,
  CalendarCheck,
  ClipboardList,
  RotateCcw,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

export function StudentDashboardView() {
  return (
    <RouteGuard route="/student" routeTitle="Student Portal Dashboard" allowedRoles={["student"]}>
      <StudentDashboardContent />
    </RouteGuard>
  );
}

function StudentDashboardContent() {
  const { t, tf } = useLocale();
  const {
    data,
    overallAttendance,
    subjectAttendance,
    averageResultPercentage,
    resetPortalData,
  } = usePortalData();

  const pendingAssignments = data.assignments.filter((item) => item.status === "pending");
  const unreadNotifications = data.notifications.filter(
    (item) => (item.audience === "student" || item.audience === "both") && !item.isRead
  );
  const upcomingExams = data.examinations.filter((item) => item.status === "upcoming_demo");

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={`${data.studentProfile.departmentCode} · ${data.studentProfile.semesterLabel}`}
        title={tf("student.welcome", { name: data.studentProfile.displayName })}
        description={tf("student.dashboardDesc", {
          code: data.studentProfile.registerCode,
          dept: data.studentProfile.departmentName,
        })}
        actions={
          <>
            <Link href="/student/ai-assistant" className={buttonClasses({ variant: "secondary", size: "sm" })}>
              <Bot className="h-4 w-4" />
              {t("studentNav.aiAssistant")}
            </Link>
            <Button variant="outline" size="sm" onClick={resetPortalData}>
              <RotateCcw className="h-3.5 w-3.5" />
              {t("student.resetDemoData")}
            </Button>
          </>
        }
      />

      <section aria-label={t("student.kpiAria")} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("student.overallAttendance")}
          value={`${overallAttendance.percentage}%`}
          caption={tf("student.conductedCaption", {
            present: overallAttendance.presentClasses,
            total: overallAttendance.totalConductedClasses,
          })}
          icon={<CalendarCheck className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label={t("student.pendingAssignments")}
          value={String(pendingAssignments.length)}
          caption={tf("student.totalTasksCaption", { total: data.assignments.length })}
          icon={<ClipboardList className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label={t("student.avgSampleScore")}
          value={`${averageResultPercentage}%`}
          caption={tf("student.resultEntriesCaption", { count: data.results.length })}
          icon={<Award className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label={t("student.unreadAlerts")}
          value={String(unreadNotifications.length)}
          caption={tf("student.upcomingExamsCaption", { count: upcomingExams.length })}
          icon={<Bell className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard
          title={t("student.subjectAttTitle")}
          description={t("student.subjectAttDesc")}
          className="lg:col-span-7"
          action={
            <Link href="/student/attendance" className={buttonClasses({ variant: "link", size: "sm" })}>
              {t("student.viewDetails")} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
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
              tone: item.percentage >= 85 ? "teal" : item.percentage >= 75 ? "navy" : "gold",
            }))}
          />
        </SectionCard>

        <SectionCard
          title={t("student.quickActionsTitle")}
          description={t("student.quickActionsDesc")}
          className="lg:col-span-5"
        >
          <div className="space-y-3">
            {pendingAssignments.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-start justify-between gap-2 rounded-lg border border-border bg-background/60 p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground break-words">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.dueLabel}</p>
                </div>
                <Badge variant="gold" className="shrink-0">{t("status.pending")}</Badge>
              </div>
            ))}
            <div className="flex flex-wrap gap-2 pt-1">
              <Link href="/student/assignments" className={buttonClasses({ variant: "default", size: "sm" })}>
                {t("studentNav.assignments")}
              </Link>
              <Link href="/student/timetable" className={buttonClasses({ variant: "outline", size: "sm" })}>
                {t("studentNav.timetable")}
              </Link>
              <Link href="/student/notifications" className={buttonClasses({ variant: "outline", size: "sm" })}>
                {tf("student.notificationsCount", { count: unreadNotifications.length })}
              </Link>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
