"use client";

import { Award } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function ParentPerformanceView() {
  return (
    <RouteGuard route="/parent/performance" routeTitle="Linked Student Performance" allowedRoles={["parent"]}>
      <ParentPerformanceContent />
    </RouteGuard>
  );
}

function ParentPerformanceContent() {
  const { data, averageResultPercentage, getSubjectLabel } = usePortalData();
  const submittedAssignments = data.assignments.filter((a) => a.status !== "pending").length;

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={`Linked Student · ${data.studentProfile.registerCode}`}
        title="Performance & Results"
        description="Derived from the exact same fictional results and assignments shown in the Student Portal."
      />

      <Alert variant="warning" title="Demo Grading Placeholder">
        All marks and demo bands are fictional placeholders — official grading policies
        will be configured in Phase 2.
      </Alert>

      <section className="grid gap-4 sm:grid-cols-2">
        <StatCard
          label="Average Demo Score"
          value={`${averageResultPercentage}%`}
          caption={`Across ${data.results.length} assessments`}
          icon={<Award className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label="Assignments Completed"
          value={`${submittedAssignments} / ${data.assignments.length}`}
          caption="Updates live when student submits demo tasks"
          icon={<Award className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <SectionCard title="Assessment Scores">
        <MiniBarChart
          ariaLabel="Linked student score chart"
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

      <SectionCard title="Published Demo Results">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th className="py-2.5 pr-4 font-semibold">Subject</th>
                <th className="py-2.5 px-4 font-semibold">Assessment</th>
                <th className="py-2.5 px-4 font-semibold">Score</th>
                <th className="py-2.5 pl-4 font-semibold">Demo Band</th>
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
        </div>
      </SectionCard>
    </div>
  );
}
