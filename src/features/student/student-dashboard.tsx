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

export function StudentDashboardView() {
  return (
    <RouteGuard route="/student" routeTitle="Student Portal Dashboard" allowedRoles={["student"]}>
      <StudentDashboardContent />
    </RouteGuard>
  );
}

function StudentDashboardContent() {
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
        title={`Welcome, ${data.studentProfile.displayName}`}
        description={`Register code ${data.studentProfile.registerCode} · ${data.studentProfile.departmentName}. All metrics below derive live from shared fictional demo records.`}
        actions={
          <>
            <Link href="/student/ai-assistant" className={buttonClasses({ variant: "secondary", size: "sm" })}>
              <Bot className="h-4 w-4" />
              AI Assistant (Demo)
            </Link>
            <Button variant="outline" size="sm" onClick={resetPortalData}>
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo Data
            </Button>
          </>
        }
      />

      <section aria-label="Student KPI metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Overall Attendance"
          value={`${overallAttendance.percentage}%`}
          caption={`${overallAttendance.presentClasses} / ${overallAttendance.totalConductedClasses} classes conducted`}
          icon={<CalendarCheck className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label="Pending Assignments"
          value={String(pendingAssignments.length)}
          caption={`Of ${data.assignments.length} total demo tasks`}
          icon={<ClipboardList className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label="Avg Sample Score"
          value={`${averageResultPercentage}%`}
          caption={`${data.results.length} demo result entries`}
          icon={<Award className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label="Unread Alerts"
          value={String(unreadNotifications.length)}
          caption={`${upcomingExams.length} upcoming demo exams`}
          icon={<Bell className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard
          title="Subject-wise Attendance Overview"
          description="Calculated from shared conducted-class logs: (Present / Conducted) × 100."
          className="lg:col-span-7"
          action={
            <Link href="/student/attendance" className={buttonClasses({ variant: "link", size: "sm" })}>
              View details <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <MiniBarChart
            ariaLabel="Subject-wise demo attendance percentage"
            data={subjectAttendance.map((item) => ({
              id: item.subjectId,
              label: `${item.subjectCode} · ${item.subjectTitle}`,
              sublabel: `${item.presentClasses} present / ${item.totalConductedClasses} conducted`,
              value: item.percentage,
              displayValue: `${item.percentage}%`,
              tone: item.percentage >= 85 ? "teal" : item.percentage >= 75 ? "navy" : "gold",
            }))}
          />
        </SectionCard>

        <SectionCard
          title="Quick Action Items"
          description="Pending assignments and unread notices from the shared dataset."
          className="lg:col-span-5"
        >
          <div className="space-y-3">
            {pendingAssignments.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-border bg-background/60 p-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.dueLabel}</p>
                </div>
                <Badge variant="gold">Pending</Badge>
              </div>
            ))}
            <div className="flex flex-wrap gap-2 pt-1">
              <Link href="/student/assignments" className={buttonClasses({ variant: "default", size: "sm" })}>
                Assignments
              </Link>
              <Link href="/student/timetable" className={buttonClasses({ variant: "outline", size: "sm" })}>
                Timetable
              </Link>
              <Link href="/student/notifications" className={buttonClasses({ variant: "outline", size: "sm" })}>
                Notifications ({unreadNotifications.length})
              </Link>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
