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
import { useLocale } from "@/i18n/use-locale";

export function AdminDashboardView() {
  return (
    <RouteGuard route="/admin" routeTitle="Central Admin Dashboard" allowedRoles={["admin"]}>
      <AdminDashboardContent />
    </RouteGuard>
  );
}

function AdminDashboardContent() {
  const { t, tf } = useLocale();
  const { data, overallAttendance, subjectAttendance, resetPortalData } = usePortalData();

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("admin.eyebrow")}
        title={t("admin.dashTitle")}
        description={t("admin.dashDesc")}
        actions={
          <Button variant="outline" size="sm" onClick={resetPortalData}>
            <RotateCcw className="h-3.5 w-3.5" /> {t("student.resetDemoData")}
          </Button>
        }
      />
      <Alert variant="warning" title={t("admin.alertTitle")}>
        {t("admin.alertBody")}
      </Alert>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("admin.kpiUsers")}
          value={String(data.adminUsers.length)}
          caption={tf("admin.kpiUsersCaption", {
            students: data.studentRoster.length,
            faculty: data.facultyRoster.length,
          })}
          icon={<ShieldCheck className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label={t("admin.kpiDepts")}
          value={String(data.departments.length)}
          caption={tf("admin.kpiDeptsCaption", { subjects: data.subjects.length })}
          icon={<Building2 className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label={t("student.overallAttendance")}
          value={`${overallAttendance.percentage}%`}
          caption={tf("student.conductedCaption", {
            present: overallAttendance.presentClasses,
            total: overallAttendance.totalConductedClasses,
          })}
          icon={<CalendarCheck className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label={t("admin.kpiExams")}
          value={String(data.examinations.length)}
          caption={tf("admin.kpiExamsCaption", {
            lib: data.libraryMetadata.length,
            lab: data.virtualLabMetadata.length,
          })}
          icon={<BookOpen className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard
          title={t("admin.attOverviewTitle")}
          className="lg:col-span-7"
          action={
            <Link href="/admin/attendance" className={buttonClasses({ variant: "link", size: "sm" })}>
              {t("admin.fullView")} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <MiniBarChart
            ariaLabel={t("admin.attOverviewAria")}
            data={subjectAttendance.map((s) => ({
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

        <SectionCard
          title={t("admin.quickTitle")}
          className="lg:col-span-5"
          action={<Users className="h-4 w-4 shrink-0 text-secondary" />}
        >
          <div className="grid gap-2">
            <Link href="/admin/users" className={buttonClasses({ variant: "outline", size: "sm", className: "justify-between" })}>
              <span className="truncate">{t("admin.quickUsers")}</span> <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
            <Link href="/admin/departments" className={buttonClasses({ variant: "outline", size: "sm", className: "justify-between" })}>
              <span className="truncate">{t("admin.quickDepts")}</span> <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
            <Link href="/admin/courses-subjects" className={buttonClasses({ variant: "outline", size: "sm", className: "justify-between" })}>
              <span className="truncate">{t("admin.quickCourses")}</span> <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
            <Link href="/admin/timetable" className={buttonClasses({ variant: "outline", size: "sm", className: "justify-between" })}>
              <span className="truncate">{t("admin.quickTimetable")}</span> <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
            <Link href="/admin/library" className={buttonClasses({ variant: "outline", size: "sm", className: "justify-between" })}>
              <span className="truncate">{t("admin.quickLibrary")}</span> <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
            <Link href="/admin/settings-reports" className={buttonClasses({ variant: "secondary", size: "sm", className: "justify-between" })}>
              <span className="truncate">{t("admin.quickSettings")}</span> <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
