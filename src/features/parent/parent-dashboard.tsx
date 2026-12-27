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
import { useLocale } from "@/i18n/use-locale";

export function ParentDashboardView() {
  return (
    <RouteGuard route="/parent" routeTitle="Parent Portal Dashboard" allowedRoles={["parent"]}>
      <ParentDashboardContent />
    </RouteGuard>
  );
}

function ParentDashboardContent() {
  const { t, tf } = useLocale();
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
        eyebrow={t("parent.eyebrow")}
        title={tf("parent.welcome", { name: data.parentProfile.displayName })}
        description={tf("parent.dashDesc", {
          student: data.studentProfile.displayName,
          code: data.studentProfile.registerCode,
          dept: data.studentProfile.departmentName,
        })}
        actions={
          <Button variant="outline" size="sm" onClick={resetPortalData}>
            <RotateCcw className="h-3.5 w-3.5" />
            {t("student.resetDemoData")}
          </Button>
        }
      />

      <Alert variant="info" title={t("parent.linkAlertTitle")}>
        <span className="flex items-start gap-1.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
          <span>
            {tf("parent.linkAlertBody", {
              code: data.studentProfile.registerCode,
              rel: data.parentProfile.relationshipLabel,
            })}
          </span>
        </span>
      </Alert>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("parent.kpiAtt")}
          value={`${overallAttendance.percentage}%`}
          caption={tf("student.conductedCaption", {
            present: overallAttendance.presentClasses,
            total: overallAttendance.totalConductedClasses,
          })}
          icon={<CalendarCheck className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label={t("parent.kpiAvg")}
          value={`${averageResultPercentage}%`}
          caption={tf("parent.kpiAvgCaption", { count: data.results.length })}
          icon={<Award className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label={t("parent.kpiFees")}
          value={String(dueFeesCount)}
          caption={t("parent.kpiFeesCaption")}
          icon={<Wallet className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label={t("parent.kpiNotices")}
          value={String(unreadNotices)}
          caption={tf("parent.kpiNoticesCaption", { count: data.parentMessages.length })}
          icon={<Bell className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard
          title={t("parent.attSnapTitle")}
          description={t("parent.attSnapDesc")}
          className="lg:col-span-7"
          action={
            <Link href="/parent/attendance" className={buttonClasses({ variant: "link", size: "sm" })}>
              {t("student.viewDetails")} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <MiniBarChart
            ariaLabel={t("parent.attSnapAria")}
            data={subjectAttendance.map((item) => ({
              id: item.subjectId,
              label: `${item.subjectCode} · ${item.subjectTitle}`,
              sublabel: tf("student.presentConducted", {
                present: item.presentClasses,
                total: item.totalConductedClasses,
              }),
              value: item.percentage,
              displayValue: `${item.percentage}%`,
              tone: item.percentage >= 85 ? "teal" : "navy",
            }))}
          />
        </SectionCard>

        <SectionCard
          title={t("parent.quickActions")}
          className="lg:col-span-5"
          action={<Badge variant="gold">{t("parent.verifiedBadge")}</Badge>}
        >
          <div className="space-y-3">
            <Link
              href="/parent/performance"
              className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}
            >
              <span className="truncate">{t("parent.goPerformance")}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              href="/parent/fees"
              className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}
            >
              <span className="truncate">{t("parent.goFees")}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              href="/parent/notices"
              className={buttonClasses({ variant: "outline", className: "w-full justify-between" })}
            >
              <span className="truncate">{tf("parent.goNotices", { count: unreadNotices })}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              href="/parent/messages"
              className={buttonClasses({ variant: "secondary", className: "w-full justify-between" })}
            >
              <span className="inline-flex min-w-0 items-center gap-2">
                <MessageSquare className="h-4 w-4 shrink-0" />
                <span className="truncate">{t("parent.goMessages")}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
