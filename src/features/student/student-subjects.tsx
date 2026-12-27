"use client";

import * as React from "react";
import { BookOpen, Mail, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";
import { useLocale } from "@/i18n/use-locale";

export function StudentSubjectsView() {
  return (
    <RouteGuard route="/student/subjects" routeTitle="Student Subjects" allowedRoles={["student"]}>
      <StudentSubjectsContent />
    </RouteGuard>
  );
}

function StudentSubjectsContent() {
  const { t } = useLocale();
  const { data, subjectAttendance } = usePortalData();
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<"all" | "core" | "lab" | "elective">("all");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.subjects.filter((item) => {
      const matchesCat = category === "all" || item.category === category;
      const matchesQuery =
        !q ||
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.facultyLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [category, data.subjects, query]);

  const catLabel = (cat: "all" | "core" | "lab" | "elective") => {
    if (cat === "all") return t("common.all");
    if (cat === "core") return t("student.catCore");
    if (cat === "lab") return t("student.catLab");
    return t("student.catElective");
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("student.subEyebrow")}
        title={t("student.subTitle")}
        description={t("student.subDesc")}
      />

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["all", "core", "lab", "elective"] as const).map((cat) => (
            <Button
              key={cat}
              size="sm"
              variant={category === cat ? "default" : "outline"}
              onClick={() => setCategory(cat)}
            >
              {catLabel(cat)}
            </Button>
          ))}
        </div>
        <div className="relative w-full md:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label={t("student.subSearchAria")}
            placeholder={t("student.subSearchPlaceholder")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-5 w-5" />}
          title={t("student.subEmptyTitle")}
          description={t("student.subEmptyDesc")}
          action={
            <Button variant="outline" size="sm" onClick={() => { setQuery(""); setCategory("all"); }}>
              {t("common.resetFilters")}
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((subject) => {
            const stat = subjectAttendance.find((s) => s.subjectId === subject.id);
            return (
              <Card key={subject.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-secondary">
                      {subject.code}
                    </span>
                    <Badge variant={subject.category === "lab" ? "gold" : "teal"}>
                      {catLabel(subject.category)}
                    </Badge>
                  </div>
                  <CardTitle className="mt-1">{subject.title}</CardTitle>
                  <CardDescription>{subject.summary}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex justify-between rounded-lg border border-border bg-background/60 px-3 py-2">
                    <span>{t("student.demoCredits")}</span>
                    <span className="font-semibold text-foreground">{subject.placeholderCredits}</span>
                  </div>
                  <div className="flex justify-between rounded-lg border border-border bg-background/60 px-3 py-2">
                    <span>{t("student.attTitle")}</span>
                    <span className="font-mono font-semibold text-secondary">
                      {stat ? `${stat.percentage}% (${stat.presentClasses}/${stat.totalConductedClasses})` : "0%"}
                    </span>
                  </div>
                  <p className="pt-1 font-medium text-foreground">{subject.facultyLabel}</p>
                  <p className="flex items-center gap-1 font-mono text-secondary break-all">
                    <Mail className="h-3 w-3 shrink-0" />
                    {subject.facultyEmail}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
