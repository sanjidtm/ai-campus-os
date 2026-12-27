"use client";

import * as React from "react";
import { BookOpenCheck, CalendarDays, Clock, MapPin, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function StudentExaminationsView() {
  return (
    <RouteGuard route="/student/examinations" routeTitle="Examinations" allowedRoles={["student"]}>
      <StudentExaminationsContent />
    </RouteGuard>
  );
}

function StudentExaminationsContent() {
  const { data, getSubjectLabel } = usePortalData();
  const [typeFilter, setTypeFilter] = React.useState<"all" | "internal" | "lab" | "end_sem">("all");
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.examinations.filter((item) => {
      const matchesType = typeFilter === "all" || item.type === typeFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        getSubjectLabel(item.subjectId).toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [data.examinations, getSubjectLabel, query, typeFilter]);

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Placeholder Schedule Only"
        title="Examinations"
        description="Fictional internal assessment and practical schedule entries — not official university exam dates."
      />

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: "All" },
              { id: "internal", label: "Internal" },
              { id: "lab", label: "Lab" },
              { id: "end_sem", label: "End-Sem" },
            ] as const
          ).map((option) => (
            <Button
              key={option.id}
              size="sm"
              variant={typeFilter === option.id ? "default" : "outline"}
              onClick={() => setTypeFilter(option.id)}
            >
              {option.label}
            </Button>
          ))}
        </div>
        <div className="relative w-full md:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Search examinations"
            placeholder="Search exam or subject..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpenCheck className="h-5 w-5" />}
          title="No matching exam entries"
          description="Try another filter or clear your search query."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={item.status === "completed_demo" ? "success" : "gold"}>
                    {item.status === "completed_demo" ? "Completed (Demo)" : "Upcoming (Demo)"}
                  </Badge>
                  <Badge variant="outline" className="uppercase text-[10px]">
                    {item.type.replace("_", " ")}
                  </Badge>
                </div>
                <CardTitle className="mt-1">{item.title}</CardTitle>
                <CardDescription className="font-mono text-xs text-secondary">
                  {getSubjectLabel(item.subjectId)}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-1.5 text-xs text-muted-foreground">
                <p className="flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" /> {item.dateLabel}
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {item.timeLabel}
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" /> {item.venueLabel}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
