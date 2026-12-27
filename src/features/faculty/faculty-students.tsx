"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { ResponsiveTableRegion } from "@/components/shared/responsive-table";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

export function FacultyStudentsView() {
  return (
    <RouteGuard route="/faculty/students" routeTitle="Assigned Class Students" allowedRoles={["faculty"]}>
      <FacultyStudentsContent />
    </RouteGuard>
  );
}

function FacultyStudentsContent() {
  const { t, tf } = useLocale();
  const { data, overallAttendance } = usePortalData();
  const [query, setQuery] = React.useState("");

  const filtered = data.studentRoster.filter((student) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      student.displayName.toLowerCase().includes(q) ||
      student.registerCode.toLowerCase().includes(q) ||
      student.email.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("faculty.stuEyebrow")}
        title={t("faculty.stuTitle")}
        description={t("faculty.stuDesc")}
      />
      <SectionCard
        title={tf("faculty.stuRosterTitle", { count: filtered.length })}
        action={
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              aria-label={t("faculty.stuSearchPlaceholder")}
              placeholder={t("faculty.stuSearchPlaceholder")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9 h-9 text-xs"
            />
          </div>
        }
      >
        <ResponsiveTableRegion label={tf("common.tableScrollRegionAria", { label: t("faculty.stuTitle") })}>
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th className="py-2.5 pr-4 font-semibold">{t("faculty.stuColReg")}</th>
                <th className="py-2.5 px-4 font-semibold">{t("faculty.stuColName")}</th>
                <th className="py-2.5 px-4 font-semibold">{t("common.semester")}</th>
                <th className="py-2.5 px-4 font-semibold">{t("student.attTitle")}</th>
                <th className="py-2.5 pl-4 font-semibold">{t("common.status")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((student) => (
                <tr key={student.id}>
                  <td className="py-3 pr-4 font-mono text-xs font-semibold text-secondary">{student.registerCode}</td>
                  <td className="py-3 px-4">
                    <p className="font-medium text-foreground">{student.displayName}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">{student.email}</p>
                  </td>
                  <td className="py-3 px-4 text-xs text-foreground">{student.semesterLabel}</td>
                  <td className="py-3 px-4 font-mono text-xs text-foreground">
                    {student.isPrimaryDemoStudent
                      ? `${overallAttendance.percentage}% (${overallAttendance.presentClasses}/${overallAttendance.totalConductedClasses})`
                      : t("faculty.stuRowDemo")}
                  </td>
                  <td className="py-3 pl-4">
                    <Badge variant={student.status === "active_demo" ? "success" : "outline"}>
                      {student.status === "active_demo" ? t("faculty.stuActiveDemo") : t("status.inactive")}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ResponsiveTableRegion>
      </SectionCard>
    </div>
  );
}
