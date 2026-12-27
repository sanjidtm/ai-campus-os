"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bell,
  CalendarCheck,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function ParentDashboardView() {
  return (
    <RouteGuard route="/parent" routeTitle="Parent Portal Dashboard" allowedRoles={["parent"]}>
      <ParentDashboardContent />
    </RouteGuard>
  );
}

function ParentDashboardContent() {
  const {
    data,
    overallAttendance,
    subjectAttendance,
    averageResultPercentage,
    resetPortalData,
  } = usePortalData();

  const dueFeesCount = data.fees.filter((item) => item.status === "due_demo").length;
  const unreadNotices = data.notifications.filter(
    (item) => (item.audience === "parent" || item.audience === "both") && !item.isRead
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Parent Portal · Linked Fictional Student Only"
        title={`Welcome, ${data.parentProfile.displayName}`}
        description={`Viewing verified fictional link: ${data.studentProfile.displayName} (${data.studentProfile.registerCode}) · ${data.studentProfile.departmentName}.`}
        actions={
          <Button variant="outline" size="sm" onClick={resetPortalData}>
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </Button>
        }
      />

      <Alert variant="info" title="Scoped Fictional Parent Link">
        <span className="flex items-start gap-1.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
          <span>
            Linked strictly to <strong>{data.studentProfile.registerCode}</strong> (
            {data.parentProfile.relationshipLabel}). No other student records are exposed.
          </span>
        </span>
      </Alert>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Linked Attendance"
          value={`${overallAttendance.percentage}%`}
          caption={`${overallAttendance.presentClasses} / ${overallAttendance.totalConductedClasses} classes`}
          icon={<CalendarCheck className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label="Avg Demo Score"
          value={`${averageResultPercentage}%`}
          caption={`Across ${data.results.length} assessments`}
          icon={<Award className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label="Fees Demo Due Items"
          value={String(dueFeesCount)}
          caption="Status view only (no payments)"
          icon={<Wallet className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label="Unread Notices"
          value={String(unreadNotices)}
          caption={`${data.parentMessages.length} logged demo message(s)`}
          icon={<Bell className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard
          title="Linked Student Attendance Snapshot"
          description="Matches the Student Portal live via the shared attendance log."
          className="lg:col-span-7"
          action={
            <Link href="/parent/attendance" className={buttonClasses({ variant: "link", size: "sm" })}>
              Details <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <MiniBarChart
            ariaLabel="Linked student attendance chart"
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

        <SectionCard
          title="Parent Quick Actions"
          className="lg:col-span-5"
          action={<Badge variant="gold">Demo Verified Link</Badge>}
        >
          <div className="space-y-3">
            <Link
              href="/parent/performance"
              className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}
            >
              View Performance & Results
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/parent/fees"
              className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}
            >
              Check Fees Demo Status
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/parent/notices"
              className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}
            >
              Open Notices ({unreadNotices} unread)
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/parent/messages"
              className={buttonClasses({ variant: "secondary", className: "w-full justify-between" })}
            >
              <span className="inline-flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Faculty Communication Demo
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
