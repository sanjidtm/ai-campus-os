"use client";

import * as React from "react";
import { CheckCircle2, ClipboardList, Search, Send } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function StudentAssignmentsView() {
  return (
    <RouteGuard route="/student/assignments" routeTitle="Student Assignments" allowedRoles={["student"]}>
      <StudentAssignmentsContent />
    </RouteGuard>
  );
}

function StudentAssignmentsContent() {
  const { data, getSubjectLabel, submitDemoAssignment } = usePortalData();
  const [statusFilter, setStatusFilter] = React.useState<"all" | "pending" | "submitted" | "graded">("all");
  const [query, setQuery] = React.useState("");
  const [notes, setNotes] = React.useState<Record<string, string>>({});
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.assignments.filter((item) => {
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [data.assignments, query, statusFilter]);

  const handleSubmitDemo = (assignmentId: string, title: string) => {
    const note = notes[assignmentId] ?? "";
    submitDemoAssignment(assignmentId, note);
    setFeedback(`Demo submission saved locally for "${title}".`);
    setNotes((prev) => ({ ...prev, [assignmentId]: "" }));
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Interactive Demo Actions"
        title="Assignments"
        description="Filter tasks and submit a demo completion note. Updates persist in localStorage and reset with Reset Demo Data."
      />

      {feedback ? (
        <Alert variant="success" title="Demo Status Updated">
          <p className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
            {feedback}
          </p>
        </Alert>
      ) : null}

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["all", "pending", "submitted", "graded"] as const).map((status) => (
            <Button
              key={status}
              size="sm"
              variant={statusFilter === status ? "default" : "outline"}
              className="capitalize"
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </Button>
          ))}
        </div>
        <div className="relative w-full md:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Search assignments"
            placeholder="Search assignment title..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<ClipboardList className="h-5 w-5" />}
          title="No matching assignments"
          description="Try another status filter or clear search."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-secondary">
                    {getSubjectLabel(item.subjectId)}
                  </span>
                  <Badge
                    variant={
                      item.status === "graded"
                        ? "success"
                        : item.status === "submitted"
                          ? "teal"
                          : "gold"
                    }
                    className="capitalize"
                  >
                    {item.status}
                  </Badge>
                </div>
                <CardTitle className="mt-1">{item.title}</CardTitle>
                <CardDescription>
                  {item.dueLabel} · Max {item.maxPoints} pts
                  {typeof item.awardedPoints === "number"
                    ? ` · Demo Score: ${item.awardedPoints}/${item.maxPoints}`
                    : ""}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{item.description}</p>

                {item.submissionNote ? (
                  <div className="rounded-lg border border-secondary/25 bg-secondary/10 px-3 py-2 text-xs text-foreground">
                    <strong>Demo Note:</strong> {item.submissionNote}
                  </div>
                ) : null}

                {item.status === "pending" ? (
                  <div className="space-y-2 border-t border-border pt-3">
                    <Label htmlFor={`note-${item.id}`} className="text-xs">
                      Optional Demo Submission Note
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id={`note-${item.id}`}
                        placeholder="e.g., Completed draft worksheet"
                        value={notes[item.id] ?? ""}
                        onChange={(event) =>
                          setNotes((prev) => ({
                            ...prev,
                            [item.id]: event.target.value,
                          }))
                        }
                      />
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleSubmitDemo(item.id, item.title)}
                      >
                        <Send className="h-3.5 w-3.5" />
                        Submit
                      </Button>
                    </div>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
