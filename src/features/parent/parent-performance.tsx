"use client";

import { Award } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { ResponsiveTableRegion } from "@/components/shared/responsive-table";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

export function ParentPerformanceView() {
  return (
    <RouteGuard route="/parent/performance" routeTitle="Linked Student Performance" allowedRoles={["parent"]}>
      <ParentPerformanceContent />
    </RouteGuard>
  );
}

function ParentPerformanceContent() {
  const { t, tf } = useLocale();
  const { data, averageResultPercentage, getSubjectLabel } = usePortalData();
  const submittedAssignments = data.assignments.filter((a) => a.status !== "pending").length;

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={tf("parent.attEyebrow", { code: data.studentProfile.registerCode })}
        title={t("parent.perfTitle")}
        description={t("parent.perfDesc")}
      />

      <Alert variant="warning" title={t("parent.perfAlertTitle")}>
        {t("parent.perfAlertBody")}
      </Alert>

      <section className="grid gap-4 sm:grid-cols-2">
        <StatCard
          label={t("parent.kpiAvg")}
          value={`${averageResultPercentage}%`}
          caption={tf("parent.kpiAvgCaption", { count: data.results.length })}
          icon={<Award className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label={t("parent.perfCompleted")}
          value={`${submittedAssignments} / ${data.assignments.length}`}
          caption={t("parent.perfCompletedCaption")}
          icon={<Award className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <SectionCard title={t("parent.perfChartTitle")}>
        <MiniBarChart
          ariaLabel={t("parent.perfChartAria")}
          data={data.results.map((item) => ({
            id: item.id,
            label: getSubjectLabel(item.subjectId),
            sublabel: item.examTitle,
            value: item.score,
            maxValue: item.maxScore,
            displayValue: `${item.score} / ${item.maxScore}`,
            tone: "teal",
          }))}
        />
      </SectionCard>

      <SectionCard title={t("parent.perfPublishedTitle")}>
        <ResponsiveTableRegion label={tf("common.tableScrollRegionAria", { label: t("parent.perfPublishedTitle") })}>
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th className="py-2.5 pr-4 font-semibold">{t("common.subject")}</th>
                <th className="py-2.5 px-4 font-semibold">{t("student.colAssessment")}</th>
                <th className="py-2.5 px-4 font-semibold">{t("student.colScore")}</th>
                <th className="py-2.5 pl-4 font-semibold">{t("student.colDemoBand")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {data.results.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 pr-4 font-mono text-xs text-secondary">
                    {getSubjectLabel(item.subjectId)}
                  </td>
                  <td className="py-3 px-4 text-foreground">{item.examTitle}</td>
                  <td className="py-3 px-4 font-mono font-semibold text-foreground">
                    {item.score} / {item.maxScore}
                  </td>
                  <td className="py-3 pl-4">
                    <Badge variant="gold">{item.demoBand}</Badge>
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
