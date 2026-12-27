"use client";

import * as React from "react";
import { Award, Search } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { ResponsiveTableRegion } from "@/components/shared/responsive-table";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

export function StudentResultsView() {
  return (
    <RouteGuard route="/student/results" routeTitle="Student Results" allowedRoles={["student"]}>
      <StudentResultsContent />
    </RouteGuard>
  );
}

function StudentResultsContent() {
  const { t, tf } = useLocale();
  const { data, averageResultPercentage, getSubjectLabel } = usePortalData();
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.results.filter((item) => {
      const subLabel = getSubjectLabel(item.subjectId).toLowerCase();
      return !q || subLabel.includes(q) || item.examTitle.toLowerCase().includes(q);
    });
  }, [data.results, getSubjectLabel, query]);

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("student.resEyebrow")}
        title={t("student.resTitle")}
        description={t("student.resDesc")}
      />

      <Alert variant="warning" title={t("student.resAlertTitle")}>
        {t("student.resAlertBody")}
      </Alert>

      <section className="grid gap-4 sm:grid-cols-2">
        <StatCard
          label={t("student.avgSampleScore")}
          value={`${averageResultPercentage}%`}
          caption={tf("student.resCalculatedCaption", { count: data.results.length })}
          icon={<Award className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label={t("student.resPublished")}
          value={String(data.results.length)}
          caption={t("student.resPublishedCaption")}
          icon={<Award className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <SectionCard title={t("student.resChartTitle")}>
        <MiniBarChart
          ariaLabel={t("student.resChartAria")}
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

      <SectionCard
        title={t("student.resTableTitle")}
        action={
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              aria-label={t("student.resSearchAria")}
              placeholder={t("student.resSearchPlaceholder")}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="pl-9 h-9 text-xs"
            />
          </div>
        }
      >
        <ResponsiveTableRegion label={tf("common.tableScrollRegionAria", { label: t("student.resTableTitle") })}>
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
              {filtered.map((item) => (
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
