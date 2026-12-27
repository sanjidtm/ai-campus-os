"use client";

import * as React from "react";
import { Award, Search } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { MiniBarChart } from "@/components/shared/mini-bar-chart";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function StudentResultsView() {
  return (
    <RouteGuard route="/student/results" routeTitle="Student Results" allowedRoles={["student"]}>
      <StudentResultsContent />
    </RouteGuard>
  );
}

function StudentResultsContent() {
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
        eyebrow="Demo Grading Only"
        title="Results"
        description="Fictional diagnostic assessment scores derived from the shared dataset — identical to Parent Portal performance."
      />

      <Alert variant="warning" title="No Official Grading Formula Asserted">
        Bands labelled <strong>Demo Band</strong> are placeholders only. Official GPA/CGPA
        weightages and grading rules must be supplied by the institution before Phase 2.
      </Alert>

      <section className="grid gap-4 sm:grid-cols-2">
        <StatCard
          label="Average Demo Score"
          value={`${averageResultPercentage}%`}
          caption={`Calculated across ${data.results.length} entries`}
          icon={<Award className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label="Published Demo Entries"
          value={String(data.results.length)}
          caption="Fictional assessment records"
          icon={<Award className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <SectionCard title="Score Distribution (Sample)">
        <MiniBarChart
          ariaLabel="Demo result scores"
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
        title="Assessment Table"
        action={
          <div className="relative w-48 sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              aria-label="Search results"
              placeholder="Search subject..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="pl-9 h-9 text-xs"
            />
          </div>
        }
      >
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
        </div>
      </SectionCard>
    </div>
  );
}
